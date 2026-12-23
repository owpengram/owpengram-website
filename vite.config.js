import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const ORIGIN = 'https://owpengram.org'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Link previews (Telegram, X, chat apps) do not run scripts, so a shared
 * /download or /news/<slug> link would show the home page's card. After the
 * build, write dist/<page>.html for every page in src/pageMeta.js and
 * dist/news/<slug>.html per story: the same app shell with that page's title,
 * description, canonical URL and cover in the head. Cloudflare's static assets
 * serve /news/o11 from news/o11.html; anything else still falls back to
 * index.html, and the router renders the page either way.
 */
function newsHeads() {
  let outDir = 'dist'
  return {
    name: 'owpengram-news-heads',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      const dist = join(root, outDir)
      const shell = readFileSync(join(dist, 'index.html'), 'utf8')
      const storiesDir = join(root, 'src/news/stories')
      const stories = []
      for (const file of readdirSync(storiesDir).filter((f) => f.endsWith('.js'))) {
        const mod = await import(pathToFileURL(join(storiesDir, file)).href)
        stories.push(mod.default)
      }

      const page = ({ title, description, path, image, type }) => {
        const url = ORIGIN + path
        const img = ORIGIN + (image || '/og-card.png')
        let html = shell
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${type}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${img}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${img}$2`)
        // The home card's size and alt text do not describe a story cover.
        if (image) {
          html = html
            .replace(/\s*<meta property="og:image:width"[^>]*>/, '')
            .replace(/\s*<meta property="og:image:height"[^>]*>/, '')
            .replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
        }
        return html
      }

      // Top-level pages: dist/news.html, dist/download.html, ...
      const { PAGE_META } = await import(pathToFileURL(join(root, 'src/pageMeta.js')).href)
      for (const [path, meta] of Object.entries(PAGE_META)) {
        if (path === '/') continue
        writeFileSync(join(dist, `${path.slice(1)}.html`), page({ ...meta, path, type: 'website' }))
      }
      mkdirSync(join(dist, 'news'), { recursive: true })
      for (const s of stories) {
        writeFileSync(
          join(dist, 'news', `${s.slug}.html`),
          page({
            title: `${s.title} | OwpenGram News`,
            description: s.summary,
            path: `/news/${s.slug}`,
            image: s.cover?.image,
            type: 'article',
          })
        )
      }
    },
  }
}

// Static site, history-mode router: assets must load from the site root, not
// relative to the page, or /news/o11 would ask for /news/assets/...
export default defineConfig({
  plugins: [vue(), newsHeads()],
  base: '/',
  // The public site is served from behind a reverse proxy under this host name; Vite
  // refuses requests for unknown Host headers unless they are listed (dev and preview).
  server: { allowedHosts: ['owpengram.org', 'www.owpengram.org'] },
  preview: { allowedHosts: ['owpengram.org', 'www.owpengram.org'] },
})
