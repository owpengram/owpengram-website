<script setup>
import ScreenshotPair from './ScreenshotPair.vue'
</script>

<template>
  <!-- On /server, so it is written for the person running a server: what
       the people who join it keep. -->
  <section class="section section--rule multiserver" id="multiserver">
    <div class="container inner">
      <div class="copy">
        <h2>People keep their other accounts</h2>
        <p>
          Whoever joins your server keeps their Telegram account and any other OwpenGram server
          in the same app, up to 50 accounts. Each account’s data stays on the server it belongs
          to, so your server never sees the others.
        </p>
        <RouterLink :aria-current="null" to="/get-started#own-server" class="link-arrow">How people add your server</RouterLink>
      </div>

      <div>
        <ScreenshotPair desktop="desktopServers" phone="androidServers" />
      </div>
    </div>
  </section>
</template>

<style scoped>


.inner {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 48px;
  align-items: center;
}

.copy h2 {
  font-size: clamp(1.9rem, 3.5vw, 2.6rem);
}

.copy p {
  color: var(--body);
  font-size: 1.05rem;
  line-height: 1.75;
  margin-bottom: 28px;
}


@media (max-width: 900px) {
  .inner {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

@media (max-width: 480px) {
  .copy h2 { font-size: clamp(1.4rem, 7vw, 1.9rem); }
  .copy p { font-size: 0.95rem; }
}
</style>
