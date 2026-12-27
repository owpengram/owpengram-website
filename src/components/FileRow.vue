<script setup>
import { ref } from 'vue'
import { formatSize } from '../composables/useGithubRelease.js'
import IconSvg from './IconSvg.vue'

// One downloadable file: what it is, its name and size, the button, and its
// SHA-256 to check the download against.
const props = defineProps({
  label: { type: String, required: true },
  text: { type: String, default: '' },
  icon: { type: String, default: '' },
  // From resolveAsset(): { name, size, url, sha256, missing }
  file: { type: Object, required: true },
})

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(props.file.sha256)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* clipboard blocked: the hash is on screen to select by hand */
  }
}
</script>

<template>
  <div class="row">
    <div class="info">
      <strong class="label"><IconSvg v-if="icon" :name="icon" /> {{ label }}</strong>
      <p v-if="text" class="text">{{ text }}</p>
      <p class="name">
        <code>{{ file.name }}</code>
        <span v-if="file.size" class="size">{{ formatSize(file.size) }}</span>
      </p>
      <p v-if="file.sha256" class="hash">
        <span class="hash-label">SHA-256</span>
        <code class="hash-value">{{ file.sha256 }}</code>
        <button type="button" class="copy" @click="copy" :aria-label="`Copy the SHA-256 of ${file.name}`">
          {{ copied ? 'Copied' : 'Copy' }}
        </button>
      </p>
    </div>
    <a
      :href="file.url"
      class="btn btn-primary dl"
      :aria-label="file.missing ? `Open the release page for ${file.name}` : `Download ${file.name}`"
      v-ripple
    >
      <IconSvg name="download" /> {{ file.missing ? 'Release page' : 'Download' }}
    </a>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px 24px;
  align-items: center;
  padding: 20px 0;
  min-width: 0;
}

.row + .row { border-top: 1px solid var(--line); }

.info { min-width: 0; }

.label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink);
  font-size: 1.02rem;
}

.label :deep(svg) { width: 17px; height: 17px; color: var(--accent-icon); }

.text {
  margin: 4px 0 8px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--body);
}

.name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  margin: 0;
  font-size: 0.85rem;
}

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.name code { color: var(--ink); overflow-wrap: anywhere; }

.size { color: var(--muted); font-weight: 600; }

.hash {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin: 8px 0 0;
  font-size: 0.74rem;
  color: var(--muted);
}

.hash-label {
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hash-value {
  min-width: 0;
  color: var(--body);
  word-break: break-all;
}

.copy {
  padding: 3px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--body);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

@media (hover: hover) {
  .copy:hover { color: var(--ink); border-color: var(--line-strong); }
}

.dl { padding: 12px 20px; }

@media (max-width: 600px) {
  .row { grid-template-columns: 1fr; }
  .dl { width: 100%; }
}
</style>
