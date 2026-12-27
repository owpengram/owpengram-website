<script setup>
import { formatStoryDate } from '../news/index.js'

defineProps({
  story: { type: Object, required: true },
  // 'large' puts the cover beside the text, for the newest story on /news.
  size: { type: String, default: 'normal' },
  headingLevel: { type: Number, default: 3 },
  // Above the fold: load the cover right away.
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink :to="`/news/${story.slug}`" class="news-card" :class="`news-card--${size}`">
    <div class="cover">
      <img :src="story.cover.card || story.cover.image" :alt="(story.cover.card ? story.cover.cardAlt : story.cover.alt) || ''" :loading="eager ? 'eager' : 'lazy'" decoding="async" width="1280" height="720" />
      <span v-if="story.cover.video" class="play" aria-hidden="true"><i></i></span>
    </div>
    <div class="body">
      <span class="meta">
        <span v-if="story.tag" class="tag">{{ story.tag }}</span>
        <time :datetime="story.date">{{ formatStoryDate(story.date) }}</time>
      </span>
      <component :is="`h${headingLevel}`" class="title">{{ story.title }}</component>
      <p v-if="size === 'large'" class="summary">{{ story.summary }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.news-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--surface);
  overflow: hidden;
  color: inherit;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

@media (hover: hover) {
  .news-card:hover {
    border-color: var(--line-strong);
    transform: translateY(-2px);
  }
}

.cover {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;
  overflow: hidden;
}

.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

@media (hover: hover) {
  .news-card:hover .cover img { transform: scale(1.03); }
}

/* Top corner: posters carry their text along the bottom. */
.play {
  position: absolute;
  left: 14px;
  top: 14px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.play i {
  width: 0;
  height: 0;
  margin-left: 3px;
  border-left: 12px solid #fff;
  border-top: 7px solid transparent;
  border-bottom: 7px solid transparent;
}

.body {
  padding: 22px 24px 26px;
}

.meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.84rem;
  color: var(--muted);
}

.tag {
  color: var(--accent-icon);
  font-weight: 700;
}

.title {
  margin: 0;
  font-size: 1.3rem;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.summary {
  margin: 14px 0 0;
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--body);
}

/* The newest story on /news: cover beside the text. */
.news-card--large {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  align-items: center;
}

.news-card--large .body { padding: 36px 40px; }
.news-card--large .title { font-size: clamp(1.8rem, 3.2vw, 2.6rem); letter-spacing: -0.025em; line-height: 1.08; }
/* Keeps its 16:9: a cover stretched to the text's height would be cropped at
   the sides, and posters carry text there. */
.news-card--large .cover { align-self: center; }

@media (max-width: 860px) {
  .news-card--large { display: flex; }
  .news-card--large .body { padding: 24px; }
}

@media (prefers-reduced-motion: reduce) {
  .news-card:hover, .news-card:hover .cover img { transform: none; }
}
</style>
