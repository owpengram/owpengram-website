// Per-page <title>, description, canonical and Open Graph tags. index.html
// carries the home page's values for the first byte and for crawlers that do
// not run scripts; this keeps them right after every client-side navigation.

const ORIGIN = 'https://owpengram.org'
const DEFAULT_IMAGE = '/og-card.png'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applyMeta({ title, description, path = '/', image, type = 'website', noindex = false }) {
  if (title) document.title = title
  const url = ORIGIN + path
  const img = ORIGIN + (image || DEFAULT_IMAGE)
  if (description) {
    setMeta('name', 'description', description)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:description', description)
  }
  if (title) {
    setMeta('property', 'og:title', title)
    setMeta('name', 'twitter:title', title)
  }
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:type', type)
  setMeta('property', 'og:image', img)
  setMeta('name', 'twitter:image', img)
  setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
  setCanonical(url)
}
