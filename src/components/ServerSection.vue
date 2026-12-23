<script setup>
import { LINKS, SERVER_POINTS } from '../data.js'
import IconSvg from './IconSvg.vue'
</script>

<template>
  <section class="section section--rule server" id="server">
    <div class="container">
      <div class="layout">
        <div class="copy" v-reveal>
          <span class="eyebrow">Self-host</span>
          <h2>Run your own server.</h2>
          <p>
            One download runs the whole server: chats, media, groups, channels,
            bots and calls. Unpack it, run one script and open the address it
            prints. A setup page in your browser asks where to keep your data,
            and from then on you run everything from the admin panel.
          </p>
          <div class="cta">
            <a href="#download" class="btn btn-primary"><IconSvg name="download" /> Download the server</a>
            <a :href="LINKS.server" target="_blank" rel="noopener" class="btn btn-ghost">
              <IconSvg name="github" /> Server on GitHub
            </a>
          </div>
        </div>

        <ul class="points">
          <li v-for="(p, i) in SERVER_POINTS" :key="p.title" v-reveal="i * 30">
            <span class="badge"><IconSvg :name="p.icon" /></span>
            <strong>{{ p.title }}</strong>
            <small>{{ p.text }}</small>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 64px;
  align-items: center;
}

.copy h2 {
  font-size: clamp(2.2rem, 4.4vw, 3.4rem);
  letter-spacing: -0.045em;
  margin-bottom: 20px;
}

.copy p {
  font-size: 1.1rem;
  line-height: 1.75;
  margin-bottom: 30px;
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
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--line);
}

.points li {
  padding: 26px 26px 24px;
  background: var(--surface);
}

.badge {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-bottom: 14px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent-icon);
}

.badge :deep(svg) { width: 20px; height: 20px; }

.points strong {
  display: block;
  margin-bottom: 4px;
  color: var(--ink);
  font-size: 1.02rem;
}

.points small {
  display: block;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--body);
}

@media (max-width: 900px) {
  .layout { grid-template-columns: 1fr; gap: 44px; }
}

@media (max-width: 520px) {
  .points { grid-template-columns: 1fr; }
  .points li { padding: 22px 20px; }
  .cta .btn { width: 100%; }
}
</style>
