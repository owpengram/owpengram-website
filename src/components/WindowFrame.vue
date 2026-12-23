<script setup>
// A plain app window around a 16:9 screen capture: a title bar with three
// dots and nothing else, so it reads as any desktop or browser window.
defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <figure class="window">
    <div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>
    <img
      :src="src"
      :alt="alt"
      width="1920"
      height="1080"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </figure>
</template>

<style scoped>
.window {
  margin: 0;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #16181f;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.1),
    0 60px 120px -50px rgba(0, 0, 0, 0.95),
    0 40px 90px -50px rgba(20, 70, 160, 0.45);
}

.bar {
  display: flex;
  gap: 7px;
  align-items: center;
  height: 30px;
  padding: 0 14px;
  background: #1c1f27;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.bar i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
}

img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
}

@media (max-width: 600px) {
  .window { border-radius: 9px; }
  .bar { height: 18px; gap: 5px; padding: 0 9px; }
  .bar i { width: 6px; height: 6px; }
}
</style>
