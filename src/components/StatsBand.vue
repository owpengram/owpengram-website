<script setup>
import { usePublicStats } from '../composables/usePublicStats.js'

// Live numbers from our public server. Renders nothing at all until there is
// at least one real number, and nothing if the endpoint never answers.
const items = usePublicStats()
</script>

<template>
  <Transition name="stats">
    <p v-if="items.length" class="stats" aria-label="Our public server right now">
      <span class="pulse" aria-hidden="true"></span>
      <span v-for="item in items" :key="item.id" class="item" :class="{ live: item.live }">{{ item.text }}</span>
    </p>
  </Transition>
</template>

<style scoped>
.stats {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 0;
  margin: 26px auto 0;
  padding: 8px 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--body);
  font-variant-numeric: tabular-nums;
}

.item + .item::before {
  content: '·';
  margin: 0 10px;
  color: var(--muted);
}

.live { color: var(--ink); }

.pulse {
  position: relative;
  width: 8px;
  height: 8px;
  margin-right: 10px;
  border-radius: 50%;
  background: #3ecf8e;
  flex: none;
}

.pulse::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #3ecf8e;
  animation: pulse 2s ease-out infinite;
}

@keyframes pulse {
  from { transform: scale(1); opacity: 0.6; }
  to { transform: scale(2.6); opacity: 0; }
}

.stats-enter-active { transition: opacity 0.4s ease, transform 0.4s ease; }
.stats-enter-from { opacity: 0; transform: translateY(4px); }

@media (prefers-reduced-motion: reduce) {
  .pulse::after { animation: none; }
  .stats-enter-active { transition: none; }
}

@media (max-width: 480px) {
  .stats { border-radius: 16px; font-size: 0.82rem; padding: 8px 14px; }
}
</style>
