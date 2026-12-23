<script setup>
import { MORE_FEATURES } from '../data.js'
import PhoneFrame from './PhoneFrame.vue'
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
        <PhoneFrame :src="f.src" :alt="f.alt" />
        <figcaption>{{ f.title }}</figcaption>
      </figure>
    </div>
    <div class="container more-link">
      <RouterLink to="/news/o11" class="link-arrow">Everything new in O11</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.rail {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(170px, 1fr);
  gap: 28px;
  max-width: 1320px;
  margin: 0 auto;
  padding: 8px 24px 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.rail::-webkit-scrollbar { display: none; }

.item {
  margin: 0;
  scroll-snap-align: start;
}

figcaption {
  margin-top: 18px;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--ink);
}

.more-link {
  margin-top: 28px;
  text-align: center;
}

@media (max-width: 900px) {
  .rail {
    grid-auto-columns: 200px;
    gap: 20px;
    padding-left: 20px;
    padding-right: 20px;
    scroll-padding: 0 20px;
  }
}
</style>
