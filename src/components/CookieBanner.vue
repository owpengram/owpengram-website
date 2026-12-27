<script setup>
import { useConsent } from '../composables/useConsent.js'

// Small and at the bottom, never over the content's middle. Accept and Decline
// are the same size and weight on purpose: no nudging.
const { bannerOpen, choice, accept, decline, close } = useConsent()
</script>

<template>
  <Transition name="consent">
    <div v-if="bannerOpen" class="consent" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-text">
      <p id="consent-title" class="title">Analytics on this site</p>
      <p id="consent-text" class="text">
        We use privacy-friendly analytics to see which pages help people. No ads, no tracking
        across sites.
        <RouterLink to="/privacy" @click="close">Privacy</RouterLink>
      </p>
      <div class="actions">
        <button type="button" class="choice" :class="{ current: choice === 'denied' }" @click="decline">Decline</button>
        <button type="button" class="choice" :class="{ current: choice === 'granted' }" @click="accept">Accept</button>
      </div>
      <button v-if="choice" type="button" class="x" aria-label="Close" @click="close">×</button>
    </div>
  </Transition>
</template>

<style scoped>
.consent {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 950;
  width: min(400px, calc(100vw - 40px));
  padding: 18px 20px;
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  background: color-mix(in srgb, var(--bg-elevated) 94%, transparent);
  backdrop-filter: blur(16px);
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.8);
}

.title {
  margin: 0 0 4px;
  color: var(--ink);
  font-weight: 700;
  font-size: 0.95rem;
}

.text {
  margin: 0 0 14px;
  font-size: 0.86rem;
  line-height: 1.55;
}

.text a { text-decoration: underline; text-underline-offset: 3px; }

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.choice {
  padding: 10px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--ink);
  font: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

@media (hover: hover) {
  .choice:hover { background: rgba(255, 255, 255, 0.11); }
}
.choice.current { border-color: var(--accent); }

.x {
  position: absolute;
  top: 8px;
  right: 10px;
  width: 28px;
  height: 28px;
  border: 0;
  background: none;
  color: var(--muted);
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
}

@media (hover: hover) {
  .x:hover { color: var(--ink); }
}

.consent-enter-active, .consent-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.consent-enter-from, .consent-leave-to { opacity: 0; transform: translateY(10px); }

@media (max-width: 480px) {
  .consent { left: 12px; bottom: 12px; width: calc(100vw - 24px); }
}
</style>
