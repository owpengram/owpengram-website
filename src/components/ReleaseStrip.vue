<script setup>
import { computed } from 'vue'
import { useGithubRelease, relativeDay } from '../composables/useGithubRelease.js'

// "Latest release" is the newest release of any app or the server, named by
// which one it is: the apps and the server are released separately.
const { latest, lastCommitAt } = useGithubRelease()

const commit = computed(() => relativeDay(lastCommitAt.value))
</script>

<template>
  <!-- Three things a technical visitor wants to know about a project they have
       never heard of: is it alive, when did it last ship, and what may they do
       with it. One quiet line in the download band, not a strip under the hero:
       first-time visitors come for the app, not for the changelog. Deliberately
       not a star count. -->
  <p class="release-line" aria-label="Project status">
    <span v-if="latest"><a :href="latest.url" target="_blank" rel="noopener">Latest release: {{ latest.name }} {{ latest.tag }}</a><template v-if="latest.released">, {{ latest.released }}</template></span>
    <span v-if="commit" class="sep">Actively developed, last commit {{ commit }}</span>
    <span class="sep">Apache-2.0 &amp; GPL: server and clients, all published</span>
  </p>
</template>

<style scoped>
.release-line {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 0;
  margin: 0;
  font-size: 0.84rem;
  color: var(--muted);
  text-align: center;
}

.release-line a {
  color: var(--body);
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}

@media (hover: hover) {
  .release-line a:hover { color: var(--ink); }
}

.sep::before {
  content: '\00b7';
  margin: 0 10px;
  color: var(--line-strong);
}
</style>
