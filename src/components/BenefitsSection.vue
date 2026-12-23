<script setup>
import { BENEFITS, PLATFORMS } from '../data.js'
import IconSvg from './IconSvg.vue'
import PhoneFrame from './PhoneFrame.vue'
import WindowFrame from './WindowFrame.vue'
import SetupDemo from './SetupDemo.vue'
</script>

<template>
  <section id="features" class="benefits">
    <article
      v-for="(b, i) in BENEFITS"
      :key="b.id"
      :id="`feature-${b.id}`"
      class="benefit"
      :class="{ flip: i % 2 === 1, wide: b.visual.window || b.visual.terminal }"
    >
      <div class="container row">
        <div class="copy" v-reveal>
          <span class="eyebrow">{{ b.eyebrow }}</span>
          <h2>{{ b.title }}</h2>
          <p class="text">{{ b.text }}</p>
          <ul v-if="b.platforms" class="platforms" aria-label="Platforms">
            <li v-for="p in PLATFORMS" :key="p.label"><IconSvg :name="p.icon" />{{ p.label }}</li>
          </ul>
          <p v-if="b.note" class="note">{{ b.note }}</p>
          <RouterLink v-if="b.link?.to" :to="b.link.to" class="link-arrow">{{ b.link.label }}</RouterLink>
          <a v-else-if="b.link" :href="b.link.href" class="link-arrow">{{ b.link.label }}</a>
        </div>

        <div class="visual" v-reveal="80">
          <div v-if="b.visual.phones" class="phones" :class="{ solo: b.visual.phones.length === 1 }">
            <PhoneFrame v-for="ph in b.visual.phones" :key="ph.src" :src="ph.src" :video="ph.video" :alt="ph.alt" />
          </div>

          <div v-else-if="b.visual.window" class="combo">
            <div class="combo-window"><WindowFrame :src="b.visual.window.src" :video="b.visual.window.video" :alt="b.visual.window.alt" /></div>
            <div class="combo-phone"><PhoneFrame :src="b.visual.phone.src" :video="b.visual.phone.video" :alt="b.visual.phone.alt" /></div>
          </div>

          <div v-else-if="b.visual.terminal" class="combo combo--term">
            <div class="combo-window"><SetupDemo /></div>
            <div class="combo-phone"><PhoneFrame :src="b.visual.phone.src" :video="b.visual.phone.video" :alt="b.visual.phone.alt" /></div>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.benefits {
  scroll-margin-top: 72px;
}

.benefit {
  padding: 120px 0;
  border-top: 1px solid var(--line);
}

.row {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 72px;
  align-items: center;
}

.flip .copy { order: 2; }

.wide .row { grid-template-columns: 0.75fr 1.25fr; }
.wide.flip .row { grid-template-columns: 1.25fr 0.75fr; }

h2 {
  font-size: clamp(2.2rem, 4.6vw, 3.6rem);
  letter-spacing: -0.045em;
  margin-bottom: 22px;
}

.text {
  font-size: 1.18rem;
  line-height: 1.7;
  color: var(--body);
  max-width: 34em;
  margin-bottom: 22px;
}

.note {
  font-size: 0.92rem;
  color: var(--muted);
  margin-bottom: 18px;
}

.platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
}

.platforms li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.03);
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 600;
}

.platforms :deep(svg) {
  width: 16px;
  height: 16px;
  color: var(--accent-icon);
}

/* Two phones, the second one a little lower: depth without tricks. */
.phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  max-width: 560px;
  margin: 0 auto;
}

.phones > :nth-child(2) { transform: translateY(48px); }

/* One phone on its own: centred, the width of one column. */
.phones.solo { grid-template-columns: minmax(0, 266px); justify-content: center; }

.combo {
  position: relative;
  padding-bottom: 56px;
}

.combo-window { width: 90%; }

.combo-phone {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 26%;
}

.combo--term .combo-window { width: 84%; }
.combo--term .combo-phone { width: 30%; }

@media (max-width: 980px) {
  .benefit { padding: 88px 0; }

  .row,
  .wide .row,
  .wide.flip .row {
    grid-template-columns: 1fr;
    gap: 52px;
  }

  .flip .copy { order: 0; }

  .copy { text-align: center; }
  .text { margin-left: auto; margin-right: auto; }
  .platforms { justify-content: center; }
}

@media (max-width: 480px) {
  .benefit { padding: 72px 0; }
  h2 { font-size: clamp(2rem, 10vw, 2.6rem); }
  .text { font-size: 1.04rem; }
  .phones { gap: 16px; max-width: 360px; }
  .phones > :nth-child(2) { transform: translateY(28px); }
  .combo { padding-bottom: 40px; }
  .combo-window, .combo--term .combo-window { width: 100%; }
  .combo-phone { width: 30%; right: -4px; }
}

/* On a phone the terminal's lines would be cut; the server picker alone
   tells the story. */
@media (max-width: 600px) {
  .combo--term { padding-bottom: 0; }
  .combo--term .combo-window { display: none; }
  .combo--term .combo-phone { position: static; width: 58%; margin: 0 auto; }
}
</style>
