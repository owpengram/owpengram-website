<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LINKS } from '../data.js'
import IconSvg from './IconSvg.vue'

const route = useRoute()
const router = useRouter()

const scrolled = ref(false)
const open = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 16)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

// Few links on purpose. Pages are plain paths; home sections are hash links on
// '/', so they work from every page -- the router scrolls once the section is
// on screen.
const nav = [
  { to: '/#features', label: 'Features' },
  { to: '/get-started', label: 'Get started' },
  { to: '/premium', label: 'Premium' },
  { to: '/server', label: 'Self-host' },
  { to: '/news', label: 'News' },
  { to: '/#faq', label: 'FAQ' },
]

// Scroll-spy for the two home-page sections in the menu: the one crossing the
// middle of the screen lights up its link, anything else lights up nothing.
const spy = ref('')
let spyObserver = null
const SPY_IDS = ['features', 'faq']
function startSpy() {
  spyObserver?.disconnect()
  spy.value = ''
  if (route.path !== '/' || typeof IntersectionObserver === 'undefined') return
  const seen = new Set()
  spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)))
      spy.value = SPY_IDS.find((id) => seen.has(id)) || ''
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  // The page renders after the nav does: wait for its sections a few frames.
  let tries = 0
  const attach = () => {
    const els = SPY_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (els.length < SPY_IDS.length && tries++ < 60) return requestAnimationFrame(attach)
    els.forEach((el) => spyObserver.observe(el))
  }
  nextTick(attach)
}
onMounted(() => router.isReady().then(startSpy))
onUnmounted(() => spyObserver?.disconnect())
watch(() => route.path, startSpy)

// Pages light up their own link ('/news' also covers every story); the home
// sections light up while they are on screen.
const isActive = (to) => {
  if (to.includes('#')) return route.path === '/' && spy.value === to.slice(to.indexOf('#') + 1)
  return to !== '/' && route.path.startsWith(to)
}

/**
 * The router ignores a click on the link to where you already are, so the
 * second click on "FAQ" (after scrolling away) would do nothing. Scroll by
 * hand in that case.
 */
function go(e, to) {
  close()
  if (router.resolve(to).fullPath !== route.fullPath) return
  e.preventDefault()
  const hash = to.includes('#') ? to.slice(to.indexOf('#')) : ''
  const el = hash && document.querySelector(hash)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

const close = () => {
  open.value = false
  followOpen.value = false
}

// Desktop: one Follow button opens the list of our accounts instead of a row of
// icons fighting the Download button. On phones the same list sits in the menu.
const followOpen = ref(false)
const follow = ref(null)
const socials = [
  { key: 'telegram', href: LINKS.telegramChannel, label: 'Telegram', icon: 'telegram-fill' },
  { key: 'x', href: LINKS.x, label: 'X', icon: 'x' },
  { key: 'tiktok', href: LINKS.tiktok, label: 'TikTok', icon: 'tiktok' },
  { key: 'youtube', href: LINKS.youtube, label: 'YouTube', icon: 'youtube' },
  { key: 'github', href: LINKS.org, label: 'GitHub', icon: 'github' },
]
const onDocClick = (e) => {
  if (followOpen.value && follow.value && !follow.value.contains(e.target)) followOpen.value = false
}
const onKey = (e) => {
  if (e.key === 'Escape') {
    followOpen.value = false
    open.value = false
  }
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})

watch(open, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
  // Lets anything fixed outside this component get out of the way of the
  // sheet -- the scroll-to-top button sits at z-index 900 and would otherwise
  // float over it.
  document.body.classList.toggle('nav-open', v)
})

// Leaving a page closes the sheet.
watch(() => route.fullPath, close)

const solid = computed(() => scrolled.value || route.path !== '/')
</script>

<template>
  <header class="nav" :class="{ 'nav--solid': solid, 'menu-open': open }">
    <div class="container nav-inner">
      <RouterLink to="/" class="brand" @click="go($event, '/')">
        <img src="/logo.png" alt="" width="32" height="32" />
        <span>OwpenGram</span>
      </RouterLink>

      <nav class="links" :class="{ open }" aria-label="Main">
        <RouterLink
          v-for="l in nav"
          :key="l.to"
          :to="l.to"
          :class="{ active: isActive(l.to) }"
          :aria-current="isActive(l.to) ? (l.to.includes('#') ? 'location' : 'page') : undefined"
          @click="go($event, l.to)"
        >{{ l.label }}</RouterLink>
        <div class="mobile-dl">
          <strong>Download</strong>
          <RouterLink :aria-current="null" to="/download#windows" @click="go($event, '/download#windows')"><IconSvg name="desktop" /> Windows, macOS &amp; Linux</RouterLink>
          <RouterLink :aria-current="null" to="/download#android" @click="go($event, '/download#android')"><IconSvg name="phone" /> Android &amp; iOS</RouterLink>
          <a :href="LINKS.webApp" target="_blank" rel="noopener" @click="close"><IconSvg name="globe" /> Web</a>
          <RouterLink :aria-current="null" to="/download#server" @click="go($event, '/download#server')"><IconSvg name="server" /> Server</RouterLink>
        </div>
        <div class="follow" ref="follow">
          <strong class="follow-title">Follow</strong>
          <button
            type="button"
            class="follow-btn"
            :class="{ on: followOpen }"
            :aria-expanded="followOpen"
            aria-haspopup="true"
            @click="followOpen = !followOpen"
          >
            Follow
            <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div class="ext-links" :class="{ show: followOpen }">
            <a
              v-for="sl in socials"
              :key="sl.key"
              :href="sl.href"
              target="_blank"
              rel="noopener"
              :class="['ext', `ext--${sl.key}`]"
              :title="sl.label"
              :aria-label="sl.label"
              @click="close"
            >
              <IconSvg :name="sl.icon" /><span class="ext-label">{{ sl.label }}</span>
            </a>
          </div>
        </div>
      </nav>

      <div class="actions">
        <RouterLink to="/download" class="btn btn-primary nav-cta" :class="{ current: route.path === '/download' }" @click="go($event, '/download')">Download</RouterLink>
        <button class="burger" :class="{ open }" @click="open = !open" :aria-expanded="open" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
  border-bottom: 1px solid transparent;
}

.nav--solid {
  background: color-mix(in srgb, var(--bg-elevated) 88%, transparent);
  backdrop-filter: blur(18px) saturate(160%);
  border-bottom-color: var(--line);
  box-shadow: 0 12px 40px -28px rgba(0, 0, 0, 0.35);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 16px;
}

.brand {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  color: var(--ink);
  font-size: 1.05rem;
  letter-spacing: -0.02em;
}

.brand img { width: 32px; height: 32px; }

.links {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-left: auto;
  margin-right: 8px;
}

.links a {
  position: relative;
  color: var(--body);
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: color 0.15s ease;
}

@media (hover: hover) {
  .links a:hover { color: var(--ink); }
}

/* The current page (or home section) gets a marker hover never draws: a short
   bar under the label, the same accent as the phone menu's marker. */
.links a.active { color: var(--ink); }

.links > a.active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 18px;
  height: 2px;
  margin-left: -9px;
  border-radius: 2px;
  background: var(--accent);
}


.follow { position: relative; }

.follow-title { display: none; }

.follow-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 12px 0 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.follow-btn.on {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
  color: var(--accent);
}
@media (hover: hover) {
  .follow-btn:hover {
    border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
    color: var(--accent);
  }
}

.follow-btn .chev {
  width: 15px;
  height: 15px;
  transition: transform 0.15s ease;
}

.follow-btn.on .chev { transform: rotate(180deg); }

/* Desktop: a small menu under the button. */
.ext-links {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  display: none;
  flex-direction: column;
  min-width: 180px;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg-elevated);
  box-shadow: 0 18px 50px -20px rgba(0, 0, 0, 0.55);
}

.ext-links.show { display: flex; }

.ext {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  color: var(--ink) !important;
  font-size: 0.88rem;
  font-weight: 600;
  transition: background 0.15s ease, color 0.15s ease;
}

@media (hover: hover) {
  .ext:hover { background: var(--surface); }
}

.ext-label { display: inline; }

@media (hover: hover) {
  .ext--x:hover { color: var(--ink) !important; }
  .ext--tiktok:hover { color: #25f4ee !important; }
  .ext--youtube:hover { color: #ff3d3d !important; }
  .ext--telegram:hover { color: #229ed9 !important; }
  .ext--github:hover { color: #2ea043 !important; }
}

.ext :deep(svg) { width: 16px; height: 16px; }

.actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-cta {
  padding: 10px 18px;
  font-size: 0.88rem;
}

/* On /download itself: the button stays, but reads as "you are here" rather
   than as the next step. */
.nav-cta.current {
  background: var(--accent-soft);
  color: var(--ink);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 60%, transparent);
  transform: none;
}

.mobile-dl { display: none; }

.burger {
  display: none;
  background: none;
  border: 0;
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.burger span {
  display: block;
  width: 22px;
  height: 2px;
  margin: 4px auto;
  background: var(--ink);
  transition: 0.25s;
  border-radius: 2px;
}

.burger.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; }
.burger.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

/* Just above the collapse point six links, Follow and Download share one
   row; tighter spacing keeps the Download button on screen. */
@media (min-width: 861px) and (max-width: 960px) {
  .links { gap: 16px; }
  .links a { font-size: 0.86rem; }
}

/* ── mobile ───────────────────────────────────────────────────────────────
   The collapsed nav is a full-height sheet, not a dropdown: a partial panel
   let the page show through under it, which is what made the old one look
   unfinished. Everything below is scoped to the collapsed layout only. */
@media (max-width: 860px) {
  .nav-inner { min-width: 0; }

  .burger { display: block; }
  /* The sheet carries its own Download block, so the bar's button goes. */
  .nav-cta { display: none; }

  /* An open sheet needs an opaque header above it, otherwise the brand row
     floats over the hero while the sheet below is solid. */
  .nav.menu-open {
    background: var(--bg-elevated);
    border-bottom-color: var(--line);
    backdrop-filter: none;
  }

  /* Kept in the tree when closed so it can animate; visibility keeps it out
     of the tab order meanwhile. */
  .links {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin-left: 0;
    padding: 10px 20px calc(28px + env(safe-area-inset-bottom));
    background: var(--bg-elevated);
    overflow-y: auto;
    overscroll-behavior: contain;
    visibility: hidden;
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
  }

  .links.open {
    visibility: visible;
    opacity: 1;
    transform: none;
  }

  /* Section links: hairline between items only, never a trailing rule under
     the last one -- that stray line was half of why it read as unfinished. */
  .links > a {
    position: relative;
    padding: 15px 2px;
    font-size: 1rem;
    color: var(--ink);
  }

  .links > a + a {
    border-top: 1px solid var(--line);
  }

  .links > a.active {
    color: var(--accent);
  }

  .links > a.active::after { content: none; }

  /* Marker for the current section, in the gutter so the label stays aligned
     with everything else. */
  .links > a.active::before {
    content: '';
    position: absolute;
    left: -20px;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 20px;
    border-radius: 0 3px 3px 0;
    background: var(--accent);
  }

  .mobile-dl {
    display: grid;
    gap: 8px;
    margin-top: 22px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
  }

  .mobile-dl strong {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
    padding: 0;
  }

  .mobile-dl a {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 13px 16px;
    border: 1px solid var(--line);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--ink);
    font-weight: 600;
    font-size: 0.94rem;
  }

  .mobile-dl :deep(svg) {
    width: 18px;
    height: 18px;
    color: var(--accent);
  }

  /* Side by side: these are secondary to the sections above, so they get one
     row rather than full-width bars competing with the download links. */
  .follow {
    width: 100%;
    margin-top: auto;
    padding-top: 24px;
  }

  .follow-btn { display: none; }

  .follow-title {
    display: block;
    margin-bottom: 10px;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
  }

  .ext-links,
  .ext-links.show {
    position: static;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  }

  .ext {
    justify-content: center;
    gap: 6px;
    width: 100%;
    height: auto;
    padding: 11px 6px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--surface);
    font-size: 0.82rem;
    font-weight: 600;
  }

  .ext-label { display: inline; }

  .ext :deep(svg) { width: 15px; height: 15px; }
}

/* Tablets get the same sheet, but a full-width one would stretch six links
   across 1000px. Centre the content instead of padding it out. */
@media (min-width: 640px) and (max-width: 860px) {
  .links {
    padding-left: max(20px, calc((100% - 620px) / 2));
    padding-right: max(20px, calc((100% - 620px) / 2));
  }
}

@media (max-width: 360px) {
  /* The labels are the first thing to give: icons still identify them. */
  .ext { font-size: 0.74rem; gap: 4px; padding: 11px 2px; }
}

@media (max-width: 480px) {
  .brand span { font-size: 0.95rem; }
}
</style>
