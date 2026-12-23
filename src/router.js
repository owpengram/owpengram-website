import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import { STORIES, findStory } from './news/index.js'
import { applyMeta } from './meta.js'

// History-mode routing. The site is static files on a Cloudflare Worker with
// `not_found_handling: single-page-application`, and `vite preview` does the
// same, so /news/o11 serves index.html on a hard reload and the router takes
// it from there.
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'OwpenGram: your messenger, your server, your rules',
      description:
        'OwpenGram is a free, open-source messenger for Windows, macOS, Linux, Android, iPhone and the web. Use our public server or run your own. Not affiliated with Telegram.',
    },
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('./pages/NewsIndexPage.vue'),
    meta: {
      title: 'News | OwpenGram',
      description: 'Releases and news from the OwpenGram project.',
    },
  },
  {
    path: '/news/:slug',
    name: 'story',
    component: () => import('./pages/NewsStoryPage.vue'),
    meta: { story: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('./pages/NotFoundPage.vue'),
    meta: {
      title: 'Page not found | OwpenGram',
      description: 'This page does not exist.',
      noindex: true,
    },
  },
]

// The fixed nav bar is 72px tall; anchors land just under it.
const NAV_OFFSET = 80

function waitFor(selector, timeout = 1500) {
  return new Promise((resolve) => {
    const start = performance.now()
    const tick = () => {
      const el = document.querySelector(selector)
      if (el || performance.now() - start > timeout) return resolve(el)
      requestAnimationFrame(tick)
    }
    tick()
  })
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // Coming from another page the section is not in the DOM yet.
      const el = await waitFor(to.hash)
      if (el) {
        return {
          el: to.hash,
          top: NAV_OFFSET,
          behavior: to.path === from.path ? 'smooth' : 'auto',
        }
      }
    }
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta.story) {
    const story = findStory(to.params.slug)
    if (story) {
      applyMeta({
        title: `${story.title} | OwpenGram News`,
        description: story.summary,
        path: to.path,
        image: story.cover?.image,
        type: 'article',
      })
      return
    }
    applyMeta({ title: 'Story not found | OwpenGram', description: 'This story does not exist.', path: to.path, noindex: true })
    return
  }
  applyMeta({ ...to.meta, path: to.path })
})

export { STORIES }
export default router
