import { ref, onMounted } from 'vue'

/**
 * The visitor's system, as a key of SMART_DOWNLOAD in data.js, or null when we
 * cannot tell (ChromeOS, a TV, a crawler). Linux is split by distribution only
 * where the browser says it: Firefox on Ubuntu and Fedora puts the name in its
 * user agent, Chrome never does -- those get plain 'linux' and the page.
 */
export function detectPlatform(nav = typeof navigator === 'undefined' ? null : navigator) {
  if (!nav) return null
  const ua = nav.userAgent || ''
  const platform = nav.userAgentData?.platform || nav.platform || ''

  if (/android/i.test(ua)) return 'android'
  // iPadOS asks for desktop sites and calls itself a Mac; a touch screen gives it away.
  if (/iphone|ipad|ipod/i.test(ua) || (/mac/i.test(platform + ua) && nav.maxTouchPoints > 1)) return 'ios'
  if (/win/i.test(platform) || /windows nt/i.test(ua)) return 'windows'
  if (/mac/i.test(platform) || /mac os x/i.test(ua)) return 'macos'
  if (/cros/i.test(ua)) return null
  if (/linux|x11/i.test(platform + ' ' + ua)) {
    if (/fedora|red hat|rhel|centos|rocky|alma/i.test(ua)) return 'linux-rpm'
    if (/ubuntu|debian|mint/i.test(ua)) return 'linux-deb'
    return 'linux'
  }
  return null
}

/** Reactive, filled in after mount so the first render matches for everyone. */
export function usePlatform() {
  const platform = ref(null)
  onMounted(() => {
    platform.value = detectPlatform()
  })
  return platform
}
