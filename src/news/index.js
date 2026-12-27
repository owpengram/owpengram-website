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
//   cover    { image, video?, alt, card?, cardAlt? } -- paths under public/;
//            card/cardAlt replace the image on news cards only
//   body     blocks, rendered by StoryBody.vue:
//            { type: 'lead' | 'p' | 'h2' | 'small', text }
//            { type: 'features', items: [{ title, text, paid? }] }
//              paid: a short tag after the title for what costs something
//              ('Paid', 'Stars', 'Premium')
//            { type: 'platforms', items: [{ icon, label, text }] }
//            { type: 'note', text }
//            { type: 'downloads' }
//            { type: 'links', items: [{ label, href }] }

const modules = import.meta.glob('./stories/*.js', { eager: true })

export const STORIES = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

/**
 * The release a story is about, from its slug: 'o11-1' is O11.1, 'o11' is
 * O11. Undefined for a story that is not about one release.
 */
export function storyVersion(story) {
  const m = /^o(\d+)(?:-(\d+))?$/.exec(story?.slug || '')
  return m ? `O${m[1]}${m[2] ? `.${m[2]}` : ''}` : undefined
}

/**
 * The news story for a release tag ('O11.1'), or the newest release story
 * when there is none for that tag yet. One story, so the site shows one date
 * and one "what's new" link for a release, never two.
 */
export function releaseStory(tag) {
  return (
    STORIES.find((s) => storyVersion(s) === tag) ||
    STORIES.find((s) => s.tag === 'Release' && storyVersion(s))
  )
}

export function findStory(slug) {
  return STORIES.find((s) => s.slug === slug)
}

export function formatStoryDate(iso) {
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}
