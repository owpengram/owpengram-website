<script setup>
import { CLOUD, LINKS } from '../data.js'
import IconSvg from './IconSvg.vue'
</script>

<template>
  <!-- An announcement, not an offer: nothing here can be bought yet, so there
       are no prices and no sign-up form -- only where to hear about it first. -->
  <section class="section section--rule cloud" id="cloud">
    <div class="container">
      <article class="card panel" v-reveal>
        <div class="copy">
          <span class="eyebrow">Coming later</span>
          <h2>{{ CLOUD.title }}</h2>
          <p>{{ CLOUD.text }}</p>
          <div class="cta">
            <!-- Both actions are secondary: nothing here is for sale yet. Our
                 own news icon, not Telegram's paper plane. -->
            <a :href="LINKS.telegramChannel" target="_blank" rel="noopener" class="btn btn-ghost" v-ripple>
              <IconSvg name="channel" /> Follow the news
            </a>
            <a :href="`mailto:${LINKS.contactEmail}?subject=OwpenGram%20Cloud`" class="btn btn-ghost" v-ripple>
              <IconSvg name="mail" /> Tell us you want it
            </a>
          </div>
        </div>

        <ul class="points">
          <li v-for="p in CLOUD.points" :key="p.title">
            <span class="badge"><IconSvg :name="p.icon" /></span>
            <span>
              <strong>{{ p.title }}</strong>
              <small>{{ p.text }}</small>
            </span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.cloud {
  scroll-margin-top: 80px;
}

.panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  padding: 44px;
}

.copy h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.4rem);
  margin-bottom: 14px;
}

.copy p {
  color: var(--body);
  line-height: 1.75;
  margin-bottom: 28px;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.points {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 18px;
}

.points li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: start;
}

.badge {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--line);
}

.points strong {
  display: block;
  margin-bottom: 2px;
}

.points small {
  color: var(--body);
  font-size: 0.92rem;
  line-height: 1.55;
}

@media (max-width: 900px) {
  .panel {
    grid-template-columns: 1fr;
    padding: 30px;
  }
}

@media (max-width: 480px) {
  .panel { padding: 22px; }
  .copy h2 { font-size: clamp(1.4rem, 7vw, 1.8rem); }
  .copy p { font-size: 0.95rem; }
}
</style>
