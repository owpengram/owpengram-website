<script setup>
// A phone drawn in CSS around a real screen recording frame. Every frame is
// shown at one aspect ratio so two phones side by side line up; the few pixels
// that differ between Android and iPhone captures are trimmed at the bottom.
import { useLoopVideo } from '../composables/useLoopVideo.js'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  eager: { type: Boolean, default: false },
  // Optional short silent loop (public/loops/) played over the still, which
  // stays its poster and its stand-in for reduced motion.
  video: { type: String, default: '' },
})

const { el, motion } = useLoopVideo(() => !!props.video)
</script>

<template>
  <figure class="phone">
    <video
      v-if="video && motion"
      ref="el"
      :src="video"
      :poster="src"
      :aria-label="alt"
      role="img"
      width="720"
      height="1600"
      muted
      loop
      playsinline
      preload="none"
      disablepictureinpicture
    ></video>
    <img
      v-else
      :src="src"
      :alt="alt"
      width="720"
      height="1600"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </figure>
</template>

<style scoped>
.phone {
  margin: 0;
  width: 100%;
  padding: 2.4%;
  /* Elliptical radii in percent of the box, so the corners scale with it. */
  border-radius: 15% / 6.8%;
  background: linear-gradient(160deg, #2a2d35, #111318 40%, #0b0c10);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.12),
    inset 0 0 0 1px rgba(255, 255, 255, 0.06),
    0 50px 100px -40px rgba(0, 0, 0, 0.95),
    0 30px 60px -30px rgba(20, 60, 140, 0.35);
}

img,
video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 720 / 1600;
  object-fit: cover;
  object-position: top center;
  border-radius: 13% / 5.9%;
  background: #000;
}
</style>
