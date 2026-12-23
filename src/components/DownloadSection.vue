<script setup>
import { computed } from 'vue'
import { DOWNLOAD_PLATFORMS, LINKS } from '../data.js'
import { useGithubRelease, formatDay } from '../composables/useGithubRelease.js'
import IconSvg from './IconSvg.vue'
import SmartDownload from './SmartDownload.vue'

// The home page's download band: one big button for this visitor's system,
// and every other system one click away on /download.
const { tag, releasedAt } = useGithubRelease()
const released = computed(() => formatDay(releasedAt.value))
</script>

<template>
  <section class="section section--rule download" id="download">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="eyebrow">Download</span>
        <h2>Get OwpenGram. It’s free.</h2>
        <p>
          Version <strong>{{ tag }}</strong><template v-if="released">, released {{ released }}</template>.
          The same app on every screen, and your chats follow you.
        </p>
      </div>

      <div class="main" v-reveal="60">
        <SmartDownload />
      </div>

      <ul class="others" v-reveal="100" aria-label="All systems">
        <li v-for="p in DOWNLOAD_PLATFORMS" :key="p.id">
          <RouterLink :to="`/download#${p.id}`"><IconSvg :name="p.icon" /> {{ p.title }}</RouterLink>
        </li>
        <li>
          <a :href="LINKS.webApp" target="_blank" rel="noopener"><IconSvg name="globe" /> Web</a>
        </li>
        <li>
          <RouterLink to="/download#server"><IconSvg name="server" /> Server</RouterLink>
        </li>
      </ul>

      <p class="all" v-reveal="120">
        <RouterLink to="/download" class="link-arrow">All downloads, checksums and install help</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* One soft light behind the button: this is where the page wants you. */
.download {
  background: radial-gradient(60% 50% at 50% 0%, rgba(47, 116, 240, 0.12), transparent 70%);
}

.section-head { margin-bottom: 40px; }
.section-head strong { color: var(--ink); }

.main {
  display: flex;
  justify-content: center;
}

.others {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin: 40px auto 0;
  padding: 0;
  max-width: 760px;
  list-style: none;
}

.others a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font-size: 0.92rem;
  font-weight: 600;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.others a:hover { border-color: var(--line-strong); background: rgba(255, 255, 255, 0.05); }

.others :deep(svg) { width: 16px; height: 16px; color: var(--accent-icon); }

.all {
  margin: 28px 0 0;
  text-align: center;
}
</style>
