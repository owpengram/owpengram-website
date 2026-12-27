<script setup>
import { ref } from 'vue'
import { SECURITY, LINKS } from '../data.js'
import IconSvg from './IconSvg.vue'

// The plain answer first, one sentence per audience; the protocol detail is
// one click away. Facts checked against owpengram-server: regular messages
// are stored as text (message_boxes.body), secret chats only as opaque bytes
// (encrypted_message_queue.bytes), and only the Android and iOS apps can
// start secret chats.
const open = ref(false)
</script>

<template>
  <section class="section section--rule security" id="security">
    <div class="container">
      <div class="section-head section-head--quiet" v-reveal>
        <h2>How your chats are protected</h2>
      </div>

      <div class="answers" v-reveal="60">
        <p>
          <strong>On our public server</strong>, your chats are encrypted on the way to
          the server and kept private. We do not read your conversations: message content
          is reviewed only when it is reported to us or when we investigate a breach of
          our Terms. For chats only you and the other person can open, use Secret chats
          (in the Android and iOS apps) or one-to-one calls: they are end-to-end
          encrypted, and the server cannot read or hear them.
        </p>
        <p>
          <strong>On your own server</strong>, your messages, media and accounts stay in
          your own database on your machine and are never sent to us. The server goes
          online only for a few extras, each of which you can switch off: update checks,
          map tiles, place search, link previews and downloading the voice-to-text models.
        </p>
      </div>

      <div class="more">
        <button
          type="button"
          class="btn btn-ghost"
          :aria-expanded="open"
          aria-controls="security-details"
          @click="open = !open"
        >
          {{ open ? 'Hide the technical details' : 'Show the technical details' }}
          <svg class="chev" :class="{ up: open }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </div>

      <!-- hidden, not just collapsed: closed, the cards are out of the
           accessibility tree and the tab order as well. -->
      <div id="security-details" class="grid" :hidden="!open">
        <article v-for="item in SECURITY" :key="item.title" class="item">
          <h3><IconSvg :name="item.icon" />{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>

      <div class="cta">
        <a :href="LINKS.org" target="_blank" rel="noopener" class="link-arrow">
          Read the source
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.answers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 48px;
  max-width: 1000px;
  margin: 0 auto;
}

.answers p {
  margin: 0;
  font-size: 1.04rem;
  line-height: 1.7;
  color: var(--body);
}

.answers strong { color: var(--ink); }

.more {
  display: flex;
  justify-content: center;
  margin-top: 36px;
}

.chev {
  width: 16px;
  height: 16px;
  transition: transform 0.2s ease;
}

.chev.up { transform: rotate(180deg); }

/* Plain rows rather than icon-tile cards: a small icon in the title line. */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  margin-top: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--line);
}

.grid[hidden] { display: none; }

.item {
  padding: 24px 26px;
  background: var(--surface);
}

h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.02rem;
  margin: 0 0 8px;
}

h3 :deep(svg) {
  width: 18px;
  height: 18px;
  flex: none;
  color: var(--accent-icon);
}

.item p {
  margin: 0;
  font-size: 0.91rem;
  line-height: 1.65;
  color: var(--body);
}

.cta {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

@media (max-width: 980px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 720px) {
  .answers { grid-template-columns: 1fr; }
}

@media (max-width: 620px) {
  .grid { grid-template-columns: 1fr; }
  .item { padding: 20px; }
}
</style>
