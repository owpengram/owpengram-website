// Font comparison for the owner, on a LOCAL preview only (vite dev or vite
// preview on localhost / 127.0.0.1). On owpengram.org this does nothing: the
// hostname check fails, no stylesheet is added, nothing is requested, and the
// site stays on Plus Jakarta Sans.
//
//   http://127.0.0.1:4173/?font=1   Onest
//   http://127.0.0.1:4173/?font=2   Schibsted Grotesk
//   http://127.0.0.1:4173/?font=3   Atkinson Hyperlegible Next
//   http://127.0.0.1:4173/?font=0   back to Plus Jakarta Sans
//
// The choice is kept for the tab (sessionStorage), so it survives clicking
// around the site. For the comparison only the faces load from Google Fonts;
// whichever one is chosen gets self-hosted like the current one.

const FACES = {
  1: 'Onest',
  2: 'Schibsted Grotesk',
  3: 'Atkinson Hyperlegible Next',
}

const KEY = 'owpg-font-preview'
const LOCAL = ['localhost', '127.0.0.1', '[::1]']

export function applyFontPreview() {
  if (typeof location === 'undefined' || !LOCAL.includes(location.hostname)) return

  const asked = new URLSearchParams(location.search).get('font')
  if (asked !== null) {
    if (FACES[asked]) sessionStorage.setItem(KEY, asked)
    else sessionStorage.removeItem(KEY)
  }
  const face = FACES[sessionStorage.getItem(KEY)]
  if (!face) return

  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${face.replace(/ /g, '+')}:wght@400..800&display=swap`
  document.head.appendChild(link)

  const style = document.createElement('style')
  style.textContent =
    `body { font-family: '${face}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important; }` +
    '.font-preview-badge { position: fixed; left: 12px; bottom: 12px; z-index: 2000; padding: 6px 10px;' +
    ' border-radius: 8px; background: #101319; border: 1px solid rgba(255,255,255,0.14); color: #f5f7fa;' +
    ' font: 600 12px/1.3 system-ui, sans-serif; pointer-events: none; }'
  document.head.appendChild(style)

  const badge = document.createElement('div')
  badge.className = 'font-preview-badge'
  badge.textContent = `Font preview: ${face} (?font=0 resets)`
  document.body.appendChild(badge)
}
