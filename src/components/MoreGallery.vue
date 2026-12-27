<script setup>
import { MORE_FEATURES } from '../data.js'
import PhoneFrame from './PhoneFrame.vue'
import { useGithubRelease } from '../composables/useGithubRelease.js'

// The current release's story, so the link never names an older release.
const { story } = useGithubRelease()
</script>

<template>
  <section class="section section--rule more">
    <div class="container">
      <div class="section-head" v-reveal>
        <h2>And a lot more.</h2>
        <p>Everything you expect from a modern messenger, and then some.</p>
      </div>
    </div>
    <!-- Scrolls sideways on narrow screens, the way a phone gallery should. -->
    <div class="rail" tabindex="0" role="region" aria-label="More features">
      <figure v-for="f in MORE_FEATURES" :key="f.src" class="item">
        <PhoneFrame :src="f.src" :video="f.video" :alt="f.alt" />
        <figcaption>{{ f.title }}</figcaption>
      </figure>
    </div>
    <div class="container more-link">
      <RouterLink v-if="story" :to="`/news/${story.slug}`" class="link-arrow">Everything new in {{ story.version }}</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.rail {
  /* Three big phones a row, so the text on the screens stays readable. */
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 300px));
  justify-content: center;
  column-gap: 64px;
  row-gap: 56px;
  max-width: 1320px;
  margin: 0 auto;
  padding: 8px 24px 24px;
}

.rail::-webkit-scrollbar { display: none; }

.item { margin: 0; }

figcaption {
  margin-top: 18px;
  text-align: center;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
}

.more-link {
  margin-top: 28px;
  text-align: center;
}

@media (max-width: 900px) {
  /* Sideways rail on phones and tablets: one big phone in view at a time. */
  .rail {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: min(78vw, 300px);
    justify-content: start;
    column-gap: 20px;
    padding-left: 20px;
    padding-right: 20px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding: 0 20px;
    scrollbar-width: none;
  }
  .item { scroll-snap-align: start; }
}
</style>
