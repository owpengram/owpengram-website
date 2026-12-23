import { ref, watch, onMounted, onUnmounted } from 'vue'

/**
 * For a short silent loop drawn instead of a still: plays only while on
 * screen, never loads before it is near, and stays a still (the poster) for
 * people who asked for less motion or to save data.
 *
 * Returns { el, motion }: bind `el` to the <video>; render the video only
 * while `motion` is true, the plain image otherwise.
 */
export function useLoopVideo(enabled) {
  const el = ref(null)
  const motion = ref(false)
  let io = null
  let mq = null

  const decide = () => {
    const reduced = mq?.matches
    const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData
    motion.value = !!enabled() && !reduced && !saveData
  }

  onMounted(() => {
    mq = window.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null
    mq?.addEventListener?.('change', decide)
    decide()
    io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(
      (entries) => {
        const v = el.value
        if (!v) return
        for (const e of entries) {
          if (e.isIntersecting) {
            // Vue sets `muted` as an attribute; autoplay rules look at the property.
            v.muted = true
            v.play?.().catch(() => {})
          } else {
            v.pause?.()
          }
        }
      },
      { rootMargin: '200px 0px' },
    )
    if (el.value) track(el.value)
  })

  // No `autoplay` attribute: that would fetch every loop at once, on screen or
  // not. The observer starts each one as it comes near and pauses it after.
  function track(v) {
    if (io) io.observe(v)
    else {
      v.muted = true
      v.play?.().catch(() => {})
    }
  }

  // The <video> appears a tick after `motion` flips (and goes if it flips back).
  watch(el, (now, before) => {
    if (before) io?.unobserve(before)
    if (now) track(now)
  })

  onUnmounted(() => {
    io?.disconnect()
    mq?.removeEventListener?.('change', decide)
  })

  return { el, motion }
}
