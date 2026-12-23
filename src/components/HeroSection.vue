<script setup>
import { LINKS, PLATFORMS } from '../data.js'
import { STORIES } from '../news/index.js'
import IconSvg from './IconSvg.vue'
import PhoneFrame from './PhoneFrame.vue'
import WindowFrame from './WindowFrame.vue'

const latest = STORIES[0]
</script>

<template>
  <section id="top" class="hero">
    <div class="glow" aria-hidden="true"></div>

    <div class="container copy">
      <RouterLink v-if="latest" :to="`/news/${latest.slug}`" class="announce">
        <span class="announce-tag">New</span>
        <span class="announce-text">{{ latest.title }} is out<span class="announce-more">. Read what’s new</span></span>
        <span class="announce-arrow" aria-hidden="true"></span>
      </RouterLink>

      <!-- The brand name is already in the navbar and the tab title; the h1
           is the promise. -->
      <h1><span>Your messenger.</span> <span>Your server.</span> <span class="grad-text">Your rules.</span></h1>

      <p class="lead">
        A free, open-source messenger for every device. Join our public server
        in a minute, or run your own and keep your chats at home.
      </p>

      <div class="cta">
        <!-- To the download section, not GitHub: it names each file and its size. -->
        <a href="#download" class="btn btn-primary btn-lg" v-ripple>
          <IconSvg name="download" /> Download
        </a>
        <a :href="LINKS.webApp" target="_blank" rel="noopener" class="link-arrow">Open the web version</a>
      </div>

      <ul class="platforms" aria-label="Available on">
        <li v-for="p in PLATFORMS" :key="p.label"><IconSvg :name="p.icon" />{{ p.label }}</li>
      </ul>
    </div>

    <div class="container stage">
      <div class="window-wrap">
        <WindowFrame
          src="/shots/desktop-chat.webp"
          alt="OwpenGram in a window: the chat list and a conversation on the blue OwpenGram wallpaper"
          eager
        />
      </div>
      <div class="phone-wrap">
        <PhoneFrame src="/shots/phone-chats.webp" alt="OwpenGram on iPhone: the chat list" eager />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 136px 0 40px;
  overflow: hidden;
}

/* One soft light behind the product, nothing that moves. */
.glow {
  position: absolute;
  left: 50%;
  top: 340px;
  width: 1400px;
  height: 900px;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(47, 116, 240, 0.28), rgba(47, 116, 240, 0.08) 55%, transparent);
  pointer-events: none;
}

.copy {
  position: relative;
  text-align: center;
}

.announce {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
  padding: 6px 14px 6px 6px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.04);
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 600;
  transition: border-color 0.16s ease, background 0.16s ease;
}

.announce:hover {
  border-color: var(--line-strong);
  background: rgba(255, 255, 255, 0.07);
}

.announce-tag {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.announce-arrow {
  width: 7px;
  height: 7px;
  border-top: 2px solid var(--muted);
  border-right: 2px solid var(--muted);
  transform: rotate(45deg);
}

h1 {
  font-size: clamp(2.6rem, 6.6vw, 5.8rem);
  line-height: 1;
  letter-spacing: -0.055em;
  margin: 0 auto 28px;
}

/* One sentence per line, never broken inside. */
h1 span {
  display: block;
  white-space: nowrap;
  padding-bottom: 0.04em;
}

.lead {
  max-width: 640px;
  margin: 0 auto;
  font-size: clamp(1.08rem, 1.6vw, 1.3rem);
  line-height: 1.6;
  color: var(--body);
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px 28px;
  margin: 36px 0 28px;
}

.platforms {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--muted);
}

.platforms li {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.platforms :deep(svg) {
  width: 15px;
  height: 15px;
}

/* The product, big: a window with a phone leaning on its right edge. */
.stage {
  position: relative;
  max-width: 1180px;
  margin-top: 72px;
  padding-bottom: 40px;
}

.window-wrap {
  width: 88%;
}

.phone-wrap {
  position: absolute;
  right: 24px;
  bottom: 0;
  width: 23%;
}

@media (max-width: 720px) {
  .hero { padding-top: 116px; }
  .announce { font-size: 0.82rem; margin-bottom: 24px; }
  .stage { margin-top: 52px; padding-bottom: 72px; }
  .window-wrap { width: 92%; }
  .phone-wrap { width: 24%; right: 12px; }
}

@media (max-width: 480px) {
  .announce-more { display: none; }
  .cta { flex-direction: column; gap: 18px; }
  .cta .btn { width: 100%; }
  .platforms { gap: 6px 14px; font-size: 0.8rem; }
  .stage { padding-left: 16px; padding-right: 16px; padding-bottom: 64px; }
  .window-wrap { width: 100%; }
  .phone-wrap { width: 28%; right: 10px; }
}
</style>
