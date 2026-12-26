# OwpenGram — project website

Lightweight marketing / landing site for the OwpenGram project.
Built with **Vue 3 + Vite**. No backend, fully static — deploy the `dist/`
output anywhere (the domain is `owpengram.org`).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Deploy

`owpengram.org` and `www.owpengram.org` are served by Cloudflare as a Worker with
static assets only (`wrangler.jsonc`), independent of the OwpenGram server.

```bash
npx wrangler login   # once
npm run deploy       # builds dist/ and uploads it
```

## Structure

- `index.html` — document head, meta/OG tags, favicon.
- `src/main.js` — app bootstrap + tiny scroll-reveal directive.
- `src/router.js` — routes (`/`, `/download`, `/get-started`, `/premium`, `/server`, `/privacy`,
  `/news`, `/news/:slug`), scrolling and per-page titles.
- `src/pageMeta.js` — title and description per page; the build also writes
  `dist/<page>.html` with them so link previews show the right card.
- `src/config.js` — the hand-set switches: the Cloudflare Web Analytics token
  (empty = no analytics), the public-stats URL and its field mapping.
- `src/servers.json` — the public servers listed on `/server`.
- `src/news/stories/*.js` — one file per news story; see `src/news/index.js`.
- `src/pages/*` — the pages; `src/components/*` — their sections.
- `src/style.css` — design tokens (brand colors from the logo) + base styles.
- `src/data.js` — single source of truth for links, features, personas, roadmap.
- `src/App.vue` — nav, the routed page, footer.
- `public/logo.png`, `public/logo-1024.png` — brand logo / favicon.

## Editing content

- **Links** (GitHub org/repos) and the **domain** live in `src/data.js`.
- **Product shots** are WebP frames from the O11 screen recordings in
  `public/shots/`, drawn in CSS frames (`PhoneFrame.vue`, `WindowFrame.vue`).
  A frame can also play a short silent loop from `public/loops/` (H.264,
  faststart, no audio, well under 2 MB); the still stays its poster and is all
  that shows with reduced motion.
- **Analytics**: paste the Cloudflare Web Analytics token into
  `ANALYTICS.token` in `src/config.js`. The beacon loads only after a visitor
  clicks Accept in the consent banner.
- **Live numbers** under the hero come from the public server's
  `/owpengram/public-stats`; to try them locally run `npm run dev` and open
  `/?mock-stats`.
- **A news story**: copy a file in `src/news/stories/`, edit it, put its cover
  (and video) in `public/news/`, add the URL to `public/sitemap.xml`. Keep
  videos well under Cloudflare's 25 MiB per-file limit.

## License

The site source is licensed under the [Apache License 2.0](LICENSE).
The bundled Plus Jakarta Sans font is under the SIL Open Font License
(see `public/fonts/OFL.txt`).
