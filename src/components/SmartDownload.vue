<script setup>
import { ref, computed, nextTick, onMounted, onUpdated, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { DOWNLOAD_PLATFORMS, SMART_DOWNLOAD, LINKS } from '../data.js'
import { usePlatform } from '../composables/usePlatform.js'
import { useGithubRelease, resolveAsset, formatSize } from '../composables/useGithubRelease.js'
import IconSvg from './IconSvg.vue'

// The one big button: "Download for Windows" straight to the installer on the
// latest release, or plain "Download" to /download when we cannot tell the
// system or there is no single right file for it. On iPhone and iPad it opens
// the web version instead: the app installs from a computer for now.
defineProps({
  // Show the file name, size and the "other systems" link under the button.
  meta: { type: Boolean, default: true },
  // 'center' under a centred heading, 'start' on a left-aligned page.
  align: { type: String, default: 'center' },
})

const platform = usePlatform()
const { assets, release } = useGithubRelease()

// On /download itself the install notes and the other systems are on the
// same page: a plain jump to the card, and no "Other systems" link.
const route = useRoute()
const onDownloadPage = computed(() => route.path === '/download')

// The facts under the button are separated by middle dots. When the line
// wraps, an item that starts a new line hides its dot. The dot keeps its
// space (visibility, not display), so hiding it never changes the wrapping.
const metaEl = ref(null)
function markLineStarts() {
  const el = metaEl.value
  if (!el) return
  const items = [...el.children]
  items.forEach((i) => i.classList.remove('line-start'))
  items.forEach((i, n) => {
    if (n > 0 && i.offsetTop > items[n - 1].offsetTop + 2) i.classList.add('line-start')
  })
}
let ro = null
onMounted(() => {
  nextTick(markLineStarts)
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(markLineStarts)
    ro.observe(metaEl.value?.parentElement || document.body)
    if (metaEl.value) ro.observe(metaEl.value)
  }
  document.fonts?.ready.then(markLineStarts)
})
onUpdated(() => nextTick(markLineStarts))
onUnmounted(() => ro?.disconnect())

const ICONS = { windows: 'windows', macos: 'apple', ios: 'apple', android: 'android' }

const choice = computed(() => {
  const key = platform.value
  const pick = key && SMART_DOWNLOAD[key]
  if (!pick) return { label: 'Download', to: '/download', icon: 'download' }

  const icon = ICONS[key] || 'linux'
  if (pick.web) return { label: 'Open OwpenGram in your browser', href: LINKS.webApp, icon: 'globe', web: true }
  if (pick.page) return { label: `Download for ${pick.label}`, to: pick.page, icon }

  const plat = DOWNLOAD_PLATFORMS.find((p) => p.id === pick.platform)
  const file = plat?.files.find((f) => f.asset === pick.asset)
  if (!plat || !file) return { label: 'Download', to: '/download', icon: 'download' }

  const repo = file.repo ?? plat.repo
  const res = resolveAsset(assets.value, repo, file)
  // A release without the file: the page explains what there is instead.
  if (res.missing) return { label: `Download for ${pick.label}`, to: `/download#${plat.id}`, icon }
  return {
    label: `Download for ${pick.label}`,
    href: res.url,
    icon,
    file: res.name,
    size: formatSize(res.size),
    detail: pick.detail,
    platformId: plat.id,
    // The version of this file: its own repository's latest release.
    release: release(repo),
  }
})
</script>

<template>
  <div class="smart" :class="`smart--${align}`">
    <a
      v-if="choice.href"
      :href="choice.href"
      class="btn btn-primary btn-lg smart-btn"
      :target="choice.web ? '_blank' : undefined"
      :rel="choice.web ? 'noopener' : undefined"
    >
      <IconSvg :name="choice.icon" /> {{ choice.label }}
    </a>
    <RouterLink v-else :to="choice.to" class="btn btn-primary btn-lg smart-btn" :aria-current="null">
      <IconSvg :name="choice.icon" /> {{ choice.label }}
    </RouterLink>

    <p v-if="meta" ref="metaEl" class="smart-meta">
      <template v-if="choice.file">
        <span>{{ choice.detail || choice.file }}</span>
        <span v-if="choice.size" class="dot">{{ choice.size }}</span>
        <span v-if="choice.release" class="dot"><RouterLink v-if="choice.release.story" :to="choice.release.story">What’s new in {{ choice.release.tag }}</RouterLink><template v-else>Version {{ choice.release.tag }}</template></span>
        <span class="dot">
          <a v-if="onDownloadPage" :href="`#${choice.platformId}`">Install help</a>
          <RouterLink v-else :to="`/download#${choice.platformId}`" :aria-current="null">Install help</RouterLink>
        </span>
        <span v-if="!onDownloadPage" class="dot"><RouterLink to="/download">Other systems</RouterLink></span>
      </template>
      <template v-else>
        <span>Free for Windows, macOS, Linux, Android and iOS</span>
        <span class="dot"><RouterLink to="/news">What’s new</RouterLink></span>
        <span v-if="choice.web && !onDownloadPage" class="dot"><RouterLink to="/download">Other systems</RouterLink></span>
      </template>
    </p>
  </div>
</template>

<style scoped>
.smart {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 100%;
}

.smart-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px 0;
  margin: 0;
  font-size: 0.84rem;
  color: var(--muted);
}

.smart-meta a { color: var(--body); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 3px; }
@media (hover: hover) {
  .smart-meta a:hover { color: var(--ink); }
}

/* Middle dots between the facts; never at the start of a wrapped line
   (see markLineStarts). */
.dot::before {
  content: '·';
  margin: 0 8px;
  color: var(--line-strong);
}
.dot.line-start::before { visibility: hidden; }

.smart--start { align-items: flex-start; }
.smart--start .smart-meta { justify-content: flex-start; }

@media (max-width: 480px) {
  .smart { width: 100%; }
  /* The longest label ("Open OwpenGram in your browser") must fit a 320 px
     screen: tighter sides, and it may wrap rather than be cut off. */
  .smart-btn { width: 100%; padding-inline: 18px; white-space: normal; text-align: center; }
}
</style>
