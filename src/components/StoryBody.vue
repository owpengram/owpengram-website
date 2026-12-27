<script setup>
import { LINKS, PLATFORMS } from '../data.js'
import IconSvg from './IconSvg.vue'

const props = defineProps({
  blocks: { type: Array, required: true },
})

// The page title is the h1. A feature list with no section heading above it
// titles its items h2, so the outline never skips from h1 to h3; under a
// section heading they are h3.
const itemLevel = (i) => (props.blocks.slice(0, i).some((b) => b.type === 'h2') ? 'h3' : 'h2')
</script>

<template>
  <div class="story-body">
    <template v-for="(b, i) in blocks" :key="i">
      <p v-if="b.type === 'lead'" class="lead">{{ b.text }}</p>

      <p v-else-if="b.type === 'p'" class="p">{{ b.text }}</p>

      <h2 v-else-if="b.type === 'h2'">{{ b.text }}</h2>

      <ol v-else-if="b.type === 'features'" class="features">
        <li v-for="f in b.items" :key="f.title">
          <component :is="itemLevel(i)" class="feature-title">
            {{ f.title }}<span v-if="f.paid" class="paid">{{ f.paid }}</span>
          </component>
          <p>{{ f.text }}</p>
        </li>
      </ol>

      <ul v-else-if="b.type === 'platforms'" class="platforms">
        <li v-for="p in b.items" :key="p.label">
          <span class="badge"><IconSvg :name="p.icon" /></span>
          <span>
            <strong>{{ p.label }}</strong>
            <small>{{ p.text }}</small>
          </span>
        </li>
      </ul>

      <div v-else-if="b.type === 'downloads'" class="downloads">
        <RouterLink to="/download" class="btn btn-primary btn-lg"><IconSvg name="download" /> Download OwpenGram</RouterLink>
        <a :href="LINKS.webApp" target="_blank" rel="noopener" class="btn btn-ghost btn-lg"><IconSvg name="globe" /> Open in your browser</a>
        <p class="dl-platforms">
          <span v-for="p in PLATFORMS" :key="p.label"><IconSvg :name="p.icon" />{{ p.label }}</span>
        </p>
      </div>

      <p v-else-if="b.type === 'note'" class="note">{{ b.text }}</p>

      <ul v-else-if="b.type === 'links'" class="links">
        <li v-for="l in b.items" :key="l.href">
          <a :href="l.href" target="_blank" rel="noopener" class="link-arrow">{{ l.label }}</a>
        </li>
      </ul>

      <p v-else-if="b.type === 'small'" class="small">{{ b.text }}</p>
    </template>
  </div>
</template>

<style scoped>
.story-body {
  font-size: 1.12rem;
  line-height: 1.75;
  color: var(--body);
}

.lead {
  font-size: clamp(1.25rem, 2.2vw, 1.5rem);
  line-height: 1.55;
  color: var(--ink);
  font-weight: 500;
  margin-bottom: 40px;
}

.p { margin-bottom: 24px; max-width: 36em; }

h2 {
  font-size: clamp(1.7rem, 3.4vw, 2.4rem);
  letter-spacing: -0.025em;
  margin: 64px 0 28px;
}

/* Numbered, because "12 features" is the headline people repeat. */
.features {
  list-style: none;
  counter-reset: f;
  margin: 0 0 32px;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--line);
}

.features li {
  counter-increment: f;
  padding: 26px 28px 24px;
  background: var(--surface);
}

.features li::before {
  content: counter(f, decimal-leading-zero);
  display: block;
  margin-bottom: 10px;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--accent-icon);
}

.features .feature-title {
  margin: 0 0 8px;
  font-size: 1.14rem;
  letter-spacing: -0.015em;
  line-height: 1.3;
}

/* What a paid item costs in kind: Stars or Premium. */
.paid {
  display: inline-block;
  margin-left: 10px;
  padding: 2px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--body);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  vertical-align: 0.15em;
  white-space: nowrap;
}

.features p {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.65;
}

.platforms {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 28px;
}

.platforms li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: start;
}

.badge {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-icon);
}

.badge :deep(svg) { width: 20px; height: 20px; }

.platforms strong {
  display: block;
  color: var(--ink);
  font-size: 1rem;
  line-height: 1.3;
}

.platforms small {
  display: block;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--body);
}

.downloads {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 48px 0 40px;
  padding: 36px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--surface);
}

.dl-platforms {
  flex-basis: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin: 8px 0 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--muted);
}

.dl-platforms span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dl-platforms :deep(svg) { width: 14px; height: 14px; }

.note {
  margin: 0 0 24px;
  padding: 18px 22px;
  border: 1px solid color-mix(in srgb, var(--accent) 35%, var(--line));
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--ink);
  font-weight: 600;
}

.links {
  list-style: none;
  margin: 32px 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 28px;
  font-size: 1rem;
}

.small {
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--muted);
}

@media (max-width: 720px) {
  .story-body { font-size: 1.02rem; }
  .features, .platforms { grid-template-columns: 1fr; }
  .features li { padding: 22px 20px 20px; }
  .downloads { padding: 22px; }
  .downloads .btn { width: 100%; }
}
</style>
