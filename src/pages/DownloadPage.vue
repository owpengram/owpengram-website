<script setup>
import { computed } from 'vue'
import { DOWNLOAD_PLATFORMS, SERVER_ARCHIVES, LINKS } from '../data.js'
import { useGithubRelease, resolveAsset } from '../composables/useGithubRelease.js'
import { usePlatform } from '../composables/usePlatform.js'
import IconSvg from '../components/IconSvg.vue'
import FileRow from '../components/FileRow.vue'
import SmartDownload from '../components/SmartDownload.vue'

// Each card shows the version of its own repository's latest release: the
// desktop app, the APK, the IPA and the server are released separately.
const { assets, release, serverTag } = useGithubRelease()
const detected = usePlatform()

// 'linux-deb' and 'linux-rpm' both mean the Linux card.
const mine = computed(() => (detected.value || '').replace(/-.*/, ''))

// One filled button per card: the file to pick on that system (the first
// one, or the .rpm on a Linux that uses rpm); every other file gets the quiet
// button. The visitor's own system comes first.
const platforms = computed(() =>
  DOWNLOAD_PLATFORMS.map((p) => {
    const pick = detected.value === 'linux-rpm' && p.id === 'linux' ? p.files.findIndex((f) => f.linux === 'rpm') : 0
    return {
      ...p,
      resolved: p.files.map((f, i) => ({ ...f, primary: i === pick, res: resolveAsset(assets.value, f.repo ?? p.repo, f) })),
    }
  }).sort((a, b) => (b.id === mine.value) - (a.id === mine.value)),
)

const SERVER_REPO = 'owpengram-server'
const archives = computed(() =>
  SERVER_ARCHIVES.map((a) => ({
    ...a,
    res: resolveAsset(assets.value, SERVER_REPO, { asset: `owpengram-server-${serverTag.value}-${a.file}` }),
  })),
)

const jumps = [
  ...DOWNLOAD_PLATFORMS.map((p) => ({ id: p.id, icon: p.icon, title: p.title })),
  { id: 'web', icon: 'globe', title: 'Web' },
  { id: 'server', icon: 'server', title: 'Server' },
]
</script>

<template>
  <div class="download-page">
    <header class="head container">
      <h1 class="h1-page">Get OwpenGram. It’s free</h1>
      <p class="lead">
        Every file is built from the open source code in its repository, and each one
        lists its SHA-256 so you can check what you got.
      </p>
      <SmartDownload align="start" />
      <RouterLink to="/get-started" class="guide-link">
        <IconSvg name="phone" />
        <span>New to OwpenGram? <strong>Get started</strong>: install the app, pick a server and sign in, step by step</span>
      </RouterLink>
      <nav class="jumps" aria-label="Platforms">
        <a v-for="j in jumps" :key="j.id" :href="`#${j.id}`" :class="{ mine: j.id === mine }">
          <IconSvg :name="j.icon" /> {{ j.title }}
        </a>
      </nav>
    </header>

    <div class="container list">
      <section
        v-for="p in platforms"
        :id="p.id"
        :key="p.id"
        class="card plat"
        :class="{ mine: p.id === mine }"
      >
        <div class="plat-main">
          <header class="plat-head">
            <span class="badge"><IconSvg :name="p.icon" /></span>
            <div>
              <h2>{{ p.title }} <span v-if="p.id === mine" class="yours">Your system</span></h2>
              <p class="req">{{ p.requirements }}</p>
              <p v-if="release(p.repo)" class="ver">
                Version {{ release(p.repo).tag }}<template v-if="release(p.repo).released">, {{ release(p.repo).released }}</template>
                <span class="sep" aria-hidden="true">·</span>
                <RouterLink v-if="release(p.repo).story" :to="release(p.repo).story">What’s new in {{ release(p.repo).tag }}</RouterLink>
                <a v-else :href="release(p.repo).url" target="_blank" rel="noopener">Release notes</a>
              </p>
            </div>
          </header>
          <FileRow
            v-for="f in p.resolved"
            :key="f.asset"
            :label="f.label"
            :text="f.text"
            :icon="f.icon"
            :file="f.res"
            :primary="f.primary"
          />
        </div>

        <aside class="steps">
          <h3>How to install</h3>
          <ol>
            <li v-for="(s, i) in p.steps" :key="i">
              <template v-if="typeof s === 'string'">{{ s }}</template>
              <template v-else>
                {{ s.text }}
                <code class="cmd">{{ s.code }}</code>
              </template>
            </li>
          </ol>
          <div v-if="p.link || p.guide" class="step-links">
            <RouterLink v-if="p.guide" to="/get-started" class="link-arrow">Get started</RouterLink>
            <a v-if="p.link" :href="p.link.href" target="_blank" rel="noopener" class="link-arrow">{{ p.link.label }}</a>
          </div>
        </aside>
      </section>

      <section id="web" class="card plat">
        <div class="plat-main">
          <header class="plat-head">
            <span class="badge"><IconSvg name="globe" /></span>
            <div>
              <h2>Web</h2>
              <p class="req">Any modern browser. Nothing to install.</p>
            </div>
          </header>
          <p class="web-text">
            Every OwpenGram server carries its own copy of the web app and serves it at its
            own address. Ours is open to everyone.
          </p>
          <div class="web-actions">
            <a :href="LINKS.webApp" target="_blank" rel="noopener" class="btn btn-primary">
              <IconSvg name="globe" /> Open web.owpengram.org
            </a>
            <a :href="LINKS.web" target="_blank" rel="noopener" class="btn btn-ghost">
              <IconSvg name="github" /> Source on GitHub
            </a>
          </div>
        </div>
        <aside class="steps">
          <h3>Good to know</h3>
          <ol>
            <li>The web app talks to one server: the one it was opened from.</li>
            <li>For several servers in one place, use the desktop or mobile app.</li>
          </ol>
        </aside>
      </section>

      <section id="server" class="card plat">
        <div class="plat-main">
          <header class="plat-head">
            <span class="badge"><IconSvg name="server" /></span>
            <div>
              <h2>Server</h2>
              <p class="req">64-bit Linux, Windows or macOS, on x86-64 or ARM. No Docker, PostgreSQL is built in.</p>
              <p v-if="release(SERVER_REPO)" class="ver">
                Version {{ release(SERVER_REPO).tag }}<template v-if="release(SERVER_REPO).released">, {{ release(SERVER_REPO).released }}</template>
                <span class="sep" aria-hidden="true">·</span>
                <RouterLink v-if="release(SERVER_REPO).story" :to="release(SERVER_REPO).story">What’s new in {{ release(SERVER_REPO).tag }}</RouterLink>
                <a v-else :href="release(SERVER_REPO).url" target="_blank" rel="noopener">Release notes</a>
              </p>
            </div>
          </header>
          <FileRow
            v-for="(a, i) in archives"
            :key="a.file"
            :label="a.label"
            :icon="a.icon"
            :file="a.res"
            :primary="i === 0"
          />
        </div>
        <aside class="steps">
          <h3>How to start</h3>
          <ol>
            <li>Unpack the archive for your system.</li>
            <li>Run <code class="cmd inline">./start.sh</code> (or <code class="cmd inline">start.bat</code> on Windows).</li>
            <li>Open the address it prints and finish the setup in your browser.</li>
          </ol>
          <RouterLink to="/server" class="link-arrow">Everything about running a server</RouterLink>
        </aside>
      </section>

      <section class="verify">
        <h2>Check a download</h2>
        <p>
          Compare the file’s SHA-256 with the one under <strong>Checksum</strong> next to it. The
          value comes from GitHub, which records it when the file is uploaded to the release.
        </p>
        <div class="verify-grid">
          <div><span>Windows (PowerShell)</span><code class="cmd">Get-FileHash .\OwpenGram-setup-x64.exe</code></div>
          <div><span>macOS</span><code class="cmd">shasum -a 256 OwpenGram-macos.dmg</code></div>
          <div><span>Linux</span><code class="cmd">sha256sum OwpenGram.deb</code></div>
        </div>
        <p class="older">
          Older versions and release notes:
          <a :href="LINKS.desktopRelease.replace('/latest', '')" target="_blank" rel="noopener">desktop</a>,
          <a :href="LINKS.androidRelease.replace('/latest', '')" target="_blank" rel="noopener">Android</a>,
          <a :href="`${LINKS.ios}/releases`" target="_blank" rel="noopener">iOS</a>,
          <a :href="`${LINKS.server}/releases`" target="_blank" rel="noopener">server</a>.
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.download-page {
  padding: 140px 0 120px;
}

.head {
  max-width: 1080px;
  margin-bottom: 56px;
}

.lead {
  max-width: 640px;
  margin: 0 0 32px;
  font-size: 1.1rem;
  line-height: 1.65;
}


.guide-link {
  display: flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  max-width: 100%;
  margin: 26px 0 0;
  padding: 10px 18px;
  border: 1px solid color-mix(in srgb, var(--accent) 35%, var(--line));
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--body);
  font-size: 0.92rem;
  text-align: left;
  transition: border-color 0.15s ease;
}

@media (hover: hover) {
  .guide-link:hover { border-color: color-mix(in srgb, var(--accent) 65%, var(--line)); }
}
.guide-link strong { color: var(--ink); }
.guide-link :deep(svg) { width: 18px; height: 18px; flex: none; color: var(--accent-icon); }

.step-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;
}

.jumps {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 8px;
  margin-top: 36px;
}

.jumps a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--ink);
  font-size: 0.88rem;
  font-weight: 600;
  transition: border-color 0.15s ease, background 0.15s ease;
}

@media (hover: hover) {
  .jumps a:hover { border-color: var(--line-strong); background: rgba(255, 255, 255, 0.04); }
}
.jumps a.mine { border-color: color-mix(in srgb, var(--accent) 60%, transparent); }
.jumps :deep(svg) { width: 15px; height: 15px; color: var(--accent-icon); }

.list {
  display: grid;
  gap: 20px;
  max-width: 1080px;
}

.plat {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 40px;
  padding: 32px;
  scroll-margin-top: 92px;
  min-width: 0;
}

.plat.mine {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
}

.plat-main { min-width: 0; }

.plat-head {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 4px;
}

.badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-icon);
}

.badge :deep(svg) { width: 22px; height: 22px; }

.plat-head h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 0 0 4px;
  font-size: 1.5rem;
}

.yours {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent-strong);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.req {
  margin: 0 0 4px;
  font-size: 0.92rem;
  color: var(--muted);
}

.ver {
  margin: 0 0 8px;
  font-size: 0.86rem;
  color: var(--muted);
}

.ver .sep { margin: 0 6px; color: var(--line-strong); }

.ver a {
  color: var(--body);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}

/* Part of the card, not a card of its own: a column beside the files on
   wide screens, under a hairline when the card is one column. */
.steps {
  min-width: 0;
  padding-top: 4px;
  align-self: start;
}

.steps h3 {
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 12px;
}

.steps ol {
  margin: 0 0 14px;
  padding-left: 20px;
  display: grid;
  /* minmax(0, ...): a long command scrolls inside its own box instead of
     widening the list (and the page, at 320 px). */
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.55;
}

.steps li::marker { color: var(--accent-icon); font-weight: 700; }

.cmd {
  display: block;
  margin-top: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: #07080b;
  color: var(--ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.8rem;
  overflow-x: auto;
  white-space: pre;
}

.cmd.inline {
  display: inline;
  padding: 2px 6px;
  margin: 0;
}

.web-text { margin: 12px 0 18px; }

.web-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.verify {
  margin-top: 36px;
}

.verify h2 { font-size: 1.6rem; }

.verify > p { max-width: 640px; margin: 0 0 20px; }

.verify strong { color: var(--ink); }

.verify-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  text-align: left;
}

.verify-grid > div { min-width: 0; }

.verify-grid span {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.older { margin-top: 24px; font-size: 0.92rem; }

@media (max-width: 900px) {
  .plat { grid-template-columns: 1fr; gap: 24px; }
  .steps { padding-top: 22px; border-top: 1px solid var(--line); }
  .verify-grid { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .download-page { padding: 112px 0 80px; }
  .guide-link { border-radius: var(--radius-sm); }
  .plat { padding: 22px 20px; }
  .plat-head h2 { font-size: 1.3rem; }
}
</style>
