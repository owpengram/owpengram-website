// Horizontal-overflow check for every page of the site at phone widths.
//
//   npm run build && npx vite preview        (in one terminal)
//   npm run check:overflow                   (in another)
//   node scripts/check-overflow.mjs http://localhost:4173 --widths 320,375,390
//
// It only reads the site; it never deploys or changes anything.
//
// For each route it opens the page in headless Chrome at each width, scrolls
// all the way down in steps (so every v-reveal fires and every lazy section
// renders), waits for the reveal transitions to finish, and then checks that
// the document is not wider than the viewport. On failure it names the
// elements that stick out past the right edge. Exit code 1 if any page
// overflows.
//
// No dependencies: it starts the locally installed Chrome (or Edge) with a
// DevTools port and talks to it over the built-in WebSocket of Node 22+.
// Set CHROME=<path> to pick a browser explicitly.

import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const args = process.argv.slice(2)
const base = (args.find((a) => /^https?:/.test(a)) || 'http://localhost:4173').replace(/\/$/, '')
const wIdx = args.indexOf('--widths')
const widths = (wIdx >= 0 ? args[wIdx + 1] : '320,375,390').split(',').map(Number)

async function routes() {
  const { PAGE_META } = await import(pathToFileURL(join(root, 'src/pageMeta.js')).href)
  const list = Object.keys(PAGE_META)
  const dir = join(root, 'src/news/stories')
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.js'))) {
    const s = (await import(pathToFileURL(join(dir, f)).href)).default
    list.push(`/news/${s.slug}`)
  }
  list.push('/this-page-does-not-exist')
  return list
}

function findChrome() {
  const candidates = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  const hit = candidates.find((p) => existsSync(p))
  if (!hit) throw new Error('No Chrome/Edge found; set CHROME=<path>')
  return hit
}

function launch() {
  const profile = mkdtempSync(join(tmpdir(), 'owpg-overflow-'))
  const proc = spawn(
    findChrome(),
    [
      '--headless=new',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  )
  return new Promise((resolve, reject) => {
    let buf = ''
    proc.stderr.on('data', (d) => {
      buf += d
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
      if (m) resolve({ proc, ws: m[1], profile })
    })
    proc.on('exit', (code) => reject(new Error(`Chrome exited (${code}): ${buf}`)))
  })
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl)
  let id = 0
  const pending = new Map()
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
    }
  }
  const ready = new Promise((r) => (ws.onopen = r))
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const msgId = ++id
      pending.set(msgId, { resolve, reject })
      ws.send(JSON.stringify({ id: msgId, method, params, sessionId }))
    })
  return { ready, send, close: () => ws.close() }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Runs in the page: scroll to the bottom in viewport steps, then back to the
// top, and report what sticks out.
const PROBE = `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const step = Math.max(200, innerHeight * 0.7);
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    scrollTo(0, y);
    await sleep(120);
  }
  scrollTo(0, document.documentElement.scrollHeight);
  await sleep(900);
  scrollTo(0, 0);
  await sleep(200);
  const de = document.documentElement;
  const vw = de.clientWidth;
  const offenders = [];
  // Does an ancestor that clips horizontally (a scroller, overflow:hidden)
  // and itself fits the viewport hold this element in? An absolutely
  // positioned element is only clipped by ancestors from its containing block
  // up: a static scroller does not clip it, which is exactly how a
  // visually-hidden span can escape a table scroller and widen the page.
  const makesBlock = (s) =>
    s.position !== 'static' || s.transform !== 'none' || s.filter !== 'none' ||
    /paint|layout|strict|content/.test(s.contain);
  const clipped = (el) => {
    let pos = getComputedStyle(el).position;
    if (pos === 'fixed') return true; // fixed boxes never widen the document
    let p = el.parentElement;
    while (p && p !== document.body) {
      const s = getComputedStyle(p);
      const holds = pos !== 'absolute' || makesBlock(s);
      if (holds) {
        // Inside a fixed bar: it is stretched by the overflow, not its cause.
        if (s.position === 'fixed') return true;
        if (/(auto|scroll|hidden|clip)/.test(s.overflowX) &&
            p.getBoundingClientRect().right <= vw + 0.5) return true;
        pos = s.position;
      }
      p = p.parentElement;
    }
    return false;
  };
  if (de.scrollWidth > vw) {
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.right > vw + 0.5) {
        if (clipped(el)) continue;
        const name = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
          (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
        offenders.push(name + ' right=' + Math.round(r.right) + ' text=' + JSON.stringify((el.textContent || '').trim().slice(0, 40)));
      }
    }
  }
  return { vw, sw: de.scrollWidth, offenders: offenders.slice(0, 12) };
})()`

const { proc, ws, profile } = await launch()
const browser = cdp(ws)
await browser.ready
const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' })
const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true })
const send = (m, p) => browser.send(m, p, sessionId)
await send('Page.enable')
await send('Runtime.enable')

let failures = 0
try {
  for (const width of widths) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    })
    for (const path of await routes()) {
      await send('Page.navigate', { url: base + path })
      await sleep(1500)
      const { result, exceptionDetails } = await send('Runtime.evaluate', {
        expression: PROBE,
        awaitPromise: true,
        returnByValue: true,
      })
      if (exceptionDetails) throw new Error(`${path}: ${exceptionDetails.text}`)
      const r = result.value
      const ok = r.sw <= r.vw
      if (!ok) failures++
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${width}px ${path}  scrollWidth=${r.sw} viewport=${r.vw}`)
      for (const o of r.offenders) console.log('       ' + o)
    }
  }
} finally {
  browser.close()
  proc.kill()
  await sleep(300)
  try {
    rmSync(profile, { recursive: true, force: true })
  } catch {}
}

if (failures) {
  console.error(`\n${failures} page/width combination(s) overflow horizontally.`)
  process.exit(1)
}
console.log('\nNo horizontal overflow.')
