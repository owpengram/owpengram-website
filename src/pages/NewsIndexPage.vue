<script setup>
import { STORIES } from '../news/index.js'
import NewsCard from '../components/NewsCard.vue'

const [first, ...rest] = STORIES
</script>

<template>
  <section class="news-index">
    <div class="container">
      <header class="head">
        <h1>News</h1>
        <p>Releases and stories from the OwpenGram project.</p>
      </header>

      <NewsCard v-if="first" :story="first" size="large" :heading-level="2" class="first" />

      <div v-if="rest.length" class="grid">
        <NewsCard v-for="s in rest" :key="s.slug" :story="s" :heading-level="2" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.news-index {
  padding: 150px 0 120px;
}

.head {
  margin-bottom: 48px;
}

h1 {
  font-size: clamp(3rem, 8vw, 5.6rem);
  letter-spacing: -0.055em;
  margin-bottom: 12px;
}

.head p {
  font-size: 1.2rem;
  color: var(--body);
  margin: 0;
}

.first { margin-bottom: 24px; }

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 600px) {
  .news-index { padding: 112px 0 80px; }
  .grid { grid-template-columns: 1fr; }
}
</style>
