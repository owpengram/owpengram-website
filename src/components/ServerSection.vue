<script setup>
import { SERVER_STEPS } from '../data.js'
import IconSvg from './IconSvg.vue'

// The home page's teaser for self-hosting; the whole story is on /server.
</script>

<template>
  <section class="section section--rule server" id="server">
    <div class="container">
      <div class="layout">
        <div class="copy" v-reveal>
          <span class="eyebrow">Self-host</span>
          <h2>Run your own server.</h2>
          <p>
            Keep your family’s, team’s or community’s chats on hardware you own. One download runs
            the whole server, PostgreSQL included, and you manage everything from a panel in your
            browser. The same apps connect to it, next to ours and Telegram.
          </p>
          <div class="cta">
            <RouterLink to="/server" class="btn btn-primary"><IconSvg name="server" /> How self-hosting works</RouterLink>
            <RouterLink to="/server#public-servers" class="link-arrow">Public servers</RouterLink>
          </div>
        </div>

        <ol class="steps">
          <li v-for="(s, i) in SERVER_STEPS" :key="s.title" v-reveal="i * 40">
            <span class="num">{{ i + 1 }}</span>
            <span>
              <strong>{{ s.title }}</strong>
              <small>{{ s.text }}</small>
            </span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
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
  align-items: center;
  gap: 14px 26px;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--line);
}

.steps li {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  padding: 24px 26px;
  background: var(--surface);
}

.num {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex: none;
  border-radius: 50%;
  background: var(--grad);
  color: #fff;
  font-weight: 800;
}

.steps strong {
  display: block;
  margin-bottom: 4px;
  color: var(--ink);
  font-size: 1.04rem;
}

.steps small {
  display: block;
  font-size: 0.94rem;
  line-height: 1.55;
  color: var(--body);
}

@media (max-width: 900px) {
  .layout { grid-template-columns: 1fr; gap: 44px; }
}

@media (max-width: 520px) {
  .steps li { padding: 20px; }
  .cta .btn { width: 100%; }
}
</style>
