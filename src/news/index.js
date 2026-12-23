// Every story is one file in ./stories that default-exports a plain object.
// To publish a new one: copy a story file, change it, put its cover in
// public/news/, and add its URL to public/sitemap.xml. Nothing else to wire.
//
// Story files must stay plain data (no imports): vite.config.js also reads
// them in Node at build time to write each story's own HTML head for link
// previews.
//
// Shape:
//   slug     URL part: /news/<slug>
//   title    headline
//   date     'YYYY-MM-DD' (newest first everywhere)
//   tag      small label above the title, e.g. 'Release'
//   summary  one or two sentences: card text, meta description, link preview
//   cover    { image, video?, alt } -- paths under public/
//   body     blocks, rendered by StoryBody.vue:
//            { type: 'lead' | 'p' | 'h2' | 'small', text }
//            { type: 'features', items: [{ title, text }] }
//            { type: 'platforms', items: [{ icon, label, text }] }
//            { type: 'note', text }
//            { type: 'downloads' }
//            { type: 'links', items: [{ label, href }] }

const modules = import.meta.glob('./stories/*.js', { eager: true })

export const STORIES = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

export function findStory(slug) {
  return STORIES.find((s) => s.slug === slug)
}

export function formatStoryDate(iso) {
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
