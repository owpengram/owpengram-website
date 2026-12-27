<script setup>
import { STORIES } from '../news/index.js'
import NewsCard from '../components/NewsCard.vue'

const [first, ...rest] = STORIES
</script>

<template>
  <section class="news-index">
    <div class="container">
      <header class="head">
        <h1 class="h1-page">News</h1>
        <p>Releases and stories from the OwpenGram project.</p>
      </header>

      <NewsCard v-if="first" :story="first" size="large" :heading-level="2" eager class="first" />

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

/* One column rather than two and an orphan. */
@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr; max-width: 560px; }
}

@media (max-width: 600px) {
  .news-index { padding: 112px 0 80px; }
}
</style>
