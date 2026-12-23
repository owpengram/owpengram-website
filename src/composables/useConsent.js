import { ref } from 'vue'
import { ANALYTICS, CONSENT_KEY } from '../config.js'

// 'granted' | 'denied' | null (not asked yet). Module-level: the banner, the
// footer's "Cookie settings" link and the privacy page share one state.
const choice = ref(readChoice())
const bannerOpen = ref(choice.value === null)
let beaconLoaded = false

function readChoice() {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

function store(v) {
  try {
    localStorage.setItem(CONSENT_KEY, v)
  } catch {
    /* storage off: we ask again next visit, and load nothing meanwhile */
  }
}

/**
 * Cloudflare Web Analytics, only after Accept and only with a token. `spa`
 * makes it count router navigations as page views.
 */
function loadBeacon() {
  if (beaconLoaded || !ANALYTICS.token || typeof document === 'undefined') return
  beaconLoaded = true
  const s = document.createElement('script')
  s.defer = true
  s.src = ANALYTICS.src
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: ANALYTICS.token, spa: true }))
  document.head.appendChild(s)
}

export function initConsent() {
  if (choice.value === 'granted') loadBeacon()
}

export function useConsent() {
  return {
    choice,
    bannerOpen,
    accept() {
      choice.value = 'granted'
      store('granted')
      bannerOpen.value = false
      loadBeacon()
    },
    decline() {
      choice.value = 'denied'
      store('denied')
      bannerOpen.value = false
      // A loaded beacon cannot be switched off; a reload leaves it out.
      if (beaconLoaded) location.reload()
    },
    reopen() {
      bannerOpen.value = true
    },
    close() {
      // Closing without choosing keeps the old answer, or asks again next time.
      bannerOpen.value = false
    },
  }
}
