<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { STORIES, findStory, formatStoryDate } from '../news/index.js'
import StoryBody from '../components/StoryBody.vue'
import NewsCard from '../components/NewsCard.vue'

const route = useRoute()
const story = computed(() => findStory(route.params.slug))
const more = computed(() => STORIES.filter((s) => s.slug !== route.params.slug).slice(0, 2))
</script>

<template>
  <article v-if="story" class="story">
    <div class="container narrow">
      <RouterLink to="/news" class="back">All news</RouterLink>
      <p class="meta">
        <span v-if="story.tag" class="tag">{{ story.tag }}</span>
        <time :datetime="story.date">{{ formatStoryDate(story.date) }}</time>
      </p>
      <h1>{{ story.title }}</h1>
    </div>

    <div class="container media">
      <!-- With sound and controls here; nothing autoplays on a story page. -->
      <video
        v-if="story.cover.video"
        :key="story.slug"
        class="cover"
        :src="story.cover.video"
        :poster="story.cover.image"
        controls
        playsinline
        preload="metadata"
        :aria-label="story.cover.alt"
      ></video>
      <img v-else class="cover" :src="story.cover.image" :alt="story.cover.alt || ''" width="1280" height="720" />
    </div>

    <div class="container narrow">
      <StoryBody :blocks="story.body" />
    </div>

    <aside v-if="more.length" class="container more">
      <h2>More news</h2>
      <div class="grid">
        <NewsCard v-for="s in more" :key="s.slug" :story="s" />
      </div>
    </aside>
  </article>

  <section v-else class="story missing">
    <div class="container narrow">
      <RouterLink to="/news" class="back">All news</RouterLink>
      <h1>Story not found.</h1>
      <p>It may have moved. The latest stories are on the news page.</p>
    </div>
  </section>
</template>

<style scoped>
.story {
  padding: 140px 0 120px;
}

.narrow {
  max-width: 820px;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 36px;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--muted);
}

.back::before {
  content: '';
  width: 7px;
  height: 7px;
  border-left: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
}

@media (hover: hover) {
  .back:hover { color: var(--ink); }
}

.meta {
  display: flex;
  gap: 12px;
  margin: 0 0 14px;
  font-size: 0.95rem;
  color: var(--muted);
}

.tag {
  color: var(--accent-icon);
  font-weight: 700;
}

h1 {
  font-size: clamp(2.6rem, 7vw, 5rem);
  letter-spacing: -0.03em;
  line-height: 1;
  margin-bottom: 48px;
}

.media {
  max-width: 1120px;
  margin-bottom: 64px;
}

.cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-lg);
  background: #000;
  box-shadow: 0 0 0 1px var(--line), 0 50px 120px -60px rgba(0, 0, 0, 0.9);
}

img.cover { object-fit: cover; height: auto; }

.more {
  margin-top: 100px;
  padding-top: 64px;
  border-top: 1px solid var(--line);
}

.more h2 {
  font-size: clamp(1.8rem, 3.4vw, 2.4rem);
  letter-spacing: -0.025em;
  margin-bottom: 28px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.missing { min-height: 70vh; }

@media (max-width: 720px) {
  .story { padding: 112px 0 80px; }
  h1 { margin-bottom: 32px; }
  .media { margin-bottom: 44px; }
  .cover { border-radius: var(--radius-sm); }
  .grid { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .media { padding: 0; }
  .cover { border-radius: 0; box-shadow: none; }
}
</style>
