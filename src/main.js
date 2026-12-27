import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import './style.css'
import ripple from './directives/ripple.js'
import { FAQ } from './data.js'

const app = createApp(App)
app.use(router)

// A deploy replaces the hashed page files, so a tab opened before it can no
// longer load the next page. Load that page fresh once, which picks up the new
// build; never more than once in ten seconds, so a real outage cannot turn
// into a reload loop.
const RELOAD_KEY = 'owpengram-stale-reload'
let reloaded = false
function reloadOnce(path) {
  if (reloaded) return false
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0)
    if (Date.now() - last < 10_000) return false
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    /* storage blocked: the flag above still allows only one */
  }
  reloaded = true
  window.location.assign(path || window.location.href)
  return true
}
window.addEventListener('vite:preloadError', (e) => {
  if (reloadOnce()) e.preventDefault()
})
const STALE_CHUNK = /dynamically imported module|Importing a module script failed|Unable to preload CSS|Failed to fetch/i
router.onError((err, to) => {
  if (STALE_CHUNK.test(String(err?.message || err))) reloadOnce(to?.fullPath)
})

// Fires a little before the element reaches the viewport, so nothing sits
// half-transparent on screen waiting for its turn.
const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0, rootMargin: '0px 0px 8% 0px' }
      )
    : null

// A jump to an anchor (/#faq, or a link from another page) lands mid-page:
// everything is shown at once there, or the sections above and around the
// target would sit as blank bands until each one scrolled into view.
function revealAll() {
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    el.classList.add('is-visible')
    observer?.unobserve(el)
  })
}
router.afterEach((to) => {
  if (to.hash) setTimeout(revealAll, 0)
})

app.directive('reveal', {
  mounted(el, binding) {
    if (!observer || window.location.hash) {
      el.classList.add('is-visible')
      return
    }
    el.classList.add('reveal')
    // Stagger, but never by more than a beat.
    if (binding.value) el.style.transitionDelay = `${Math.min(binding.value, 160)}ms`
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
})

// FAQPage structured data, generated from the same array the section renders
// so the two can never disagree. The static half (Organization, WebSite,
// SoftwareApplication) lives in index.html.
const faqSchema = document.createElement('script')
faqSchema.type = 'application/ld+json'
faqSchema.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
})
document.head.appendChild(faqSchema)

app.mount('#app')
