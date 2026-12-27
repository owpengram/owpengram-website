<script setup>
import { computed } from 'vue'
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
})

const platform = usePlatform()
const { tag, assets, story } = useGithubRelease()

// "What's new in O11.1" when the release has its own news story.
const whatsNew = computed(() => (story.value && story.value.version === tag.value ? `/news/${story.value.slug}` : null))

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

  const res = resolveAsset(assets.value, file.repo ?? plat.repo, file)
  // A release without the file: the page explains what there is instead.
  if (res.missing) return { label: `Download for ${pick.label}`, to: `/download#${plat.id}`, icon }
  return {
    label: `Download for ${pick.label}`,
    href: res.url,
    icon,
    file: res.name,
    size: formatSize(res.size),
    detail: pick.detail,
    note: pick.note,
    platformId: plat.id,
  }
})
</script>

<template>
  <div class="smart">
    <a
      v-if="choice.href"
      :href="choice.href"
      class="btn btn-primary btn-lg smart-btn"
      :target="choice.web ? '_blank' : undefined"
      :rel="choice.web ? 'noopener' : undefined"
      v-ripple
    >
      <IconSvg :name="choice.icon" /> {{ choice.label }}
    </a>
    <RouterLink v-else :to="choice.to" class="btn btn-primary btn-lg smart-btn" v-ripple>
      <IconSvg :name="choice.icon" /> {{ choice.label }}
    </RouterLink>

    <p v-if="meta && choice.web" class="smart-note">
      The iPhone app is installed from a computer for now: an IPA signed with your own
      Apple ID (with a free Apple ID, again every 7 days). The App Store version is planned.
      <RouterLink to="/download#ios">How to install the app</RouterLink>
    </p>
    <p v-else-if="meta" class="smart-meta">
      <template v-if="choice.file">
        <span>{{ choice.detail || choice.file }}</span>
        <span v-if="choice.size" class="dot">{{ choice.size }}</span>
        <span class="dot"><RouterLink v-if="whatsNew" :to="whatsNew">What’s new in {{ tag }}</RouterLink><template v-else>Version {{ tag }}</template></span>
        <span class="dot"><RouterLink :to="`/download#${choice.platformId}`">Install help</RouterLink></span>
        <span class="dot"><RouterLink to="/download">Other systems</RouterLink></span>
      </template>
      <template v-else>
        <span>Free for Windows, macOS, Linux, Android and iOS</span>
        <span class="dot"><RouterLink v-if="whatsNew" :to="whatsNew">What’s new in {{ tag }}</RouterLink><template v-else>Version {{ tag }}</template></span>
      </template>
    </p>
    <p v-if="meta && choice.note" class="smart-note">{{ choice.note }}</p>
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

.smart-note {
  max-width: 34rem;
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--muted);
  text-align: center;
}

.smart-note a,
.smart-meta a { color: var(--body); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 3px; }
.smart-note a:hover,
.smart-meta a:hover { color: var(--ink); }

/* Middle dots between the facts, never at the start of a wrapped line's
   first item -- good enough with a leading dot per item but the first. */
.dot::before {
  content: '·';
  margin: 0 8px;
  color: var(--line-strong);
}

@media (max-width: 480px) {
  .smart { width: 100%; }
  .smart-btn { width: 100%; }
}
</style>
