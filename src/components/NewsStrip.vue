<script setup>
import { STORIES } from '../news/index.js'
import NewsCard from './NewsCard.vue'

const latest = STORIES.slice(0, 3)
</script>

<template>
  <section id="news" class="section section--rule news-strip">
    <div class="container">
      <div class="head" v-reveal>
        <div>
          <span class="eyebrow">News</span>
          <h2>Latest from OwpenGram</h2>
        </div>
        <RouterLink to="/news" class="link-arrow">All news</RouterLink>
      </div>
      <div class="grid">
        <NewsCard v-for="(s, i) in latest" :key="s.slug" :story="s" v-reveal="i * 60" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 40px;
}

h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.045em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr; max-width: 560px; }
}

@media (max-width: 480px) {
  .head { flex-direction: column; align-items: flex-start; }
}
</style>
