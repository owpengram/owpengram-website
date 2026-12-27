<script setup>
import { LINKS } from '../data.js'
import { usePlatform } from '../composables/usePlatform.js'
import PhoneFrame from './PhoneFrame.vue'
import WindowFrame from './WindowFrame.vue'
import SmartDownload from './SmartDownload.vue'
import StatsBand from './StatsBand.vue'

// On iPhone the big button already opens the web version.
const platform = usePlatform()
</script>

<template>
  <section id="top" class="hero">
    <div class="container copy">
      <!-- The brand name is already in the navbar and the tab title; the h1
           is what an ordinary visitor gets that they cannot get elsewhere. -->
      <h1><span>Sign up with an email.</span> <span>Keep Telegram in the same app.</span></h1>

      <p class="lead">
        OwpenGram is a free, open-source messenger for your phone, your computer
        and the web. Our public server needs only your email, never a phone
        number, and your Telegram account sits right next to it. Want your own
        server? Run one at home, and the same app connects to it.
      </p>

      <div class="cta">
        <!-- Straight to the right file for this system; /download for the rest.
             The meta line under it names the other systems. -->
        <SmartDownload />
        <a
          v-if="platform !== 'ios'"
          :href="LINKS.webApp"
          target="_blank"
          rel="noopener"
          class="link-arrow web-link"
        >Or open the web version</a>
      </div>

      <StatsBand />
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
        <PhoneFrame src="/shots/phone-chats.webp" alt="OwpenGram on iOS: the chat list" eager />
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

.copy {
  position: relative;
  text-align: center;
}

h1 {
  max-width: 15em;
  font-size: clamp(2.3rem, 5vw, 4.2rem);
  line-height: 1.04;
  letter-spacing: -0.03em;
  margin: 0 auto 26px;
}

/* One sentence per line where there is room; on phones they wrap. */
h1 span {
  display: block;
  padding-bottom: 0.04em;
}

.lead {
  max-width: 640px;
  margin: 0 auto;
  font-size: clamp(1.06rem, 1.5vw, 1.22rem);
  line-height: 1.6;
  color: var(--body);
}

.cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin: 36px 0 32px;
}

.web-link { font-size: 0.95rem; }

/* The product, big: a window with a phone leaning on its right edge. */
.stage {
  position: relative;
  max-width: 1180px;
  margin-top: 64px;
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
  .hero { padding-top: 112px; }
  .stage { margin-top: 48px; padding-bottom: 72px; }
  .window-wrap { width: 92%; }
  .phone-wrap { width: 24%; right: 12px; }
}

@media (max-width: 480px) {
  .cta { gap: 16px; }
}

/* On a phone the desktop window would be too small to read: the phone frame
   alone, at a size where its chat list is legible. */
@media (max-width: 600px) {
  .stage { padding-bottom: 8px; }
  .window-wrap { display: none; }
  .phone-wrap { position: static; width: min(68%, 280px); margin: 0 auto; }
}
</style>
