// ─── Site switches ───────────────────────────────────────────────────────────
// The few values someone has to fill in or adjust by hand live here, and only
// here.

/**
 * Cloudflare Web Analytics. Paste the site token from the Cloudflare dashboard
 * (Analytics & Logs → Web Analytics → the site → Manage site → the JS snippet's
 * "token" value). While it is empty the beacon never loads, whatever the
 * visitor chose; the consent banner still asks and remembers the answer.
 */
export const ANALYTICS = {
  token: '',
  src: 'https://static.cloudflareinsights.com/beacon.min.js',
}

/** Where the visitor's analytics choice is kept (localStorage). */
export const CONSENT_KEY = 'owpengram-consent-v1'

/**
 * Live numbers from our public server, for the stats line under the hero.
 *
 * The server (owpengram-server internal/publicstats) answers
 *   { users, online_now, messages_24h, since: "2026-08-07", version, updated_at }
 * with people and messages rounded to 100 and online to 10. Every item still
 * names the fields it accepts, first match wins, so a renamed field is a
 * one-word change here; dotted names reach into nested objects ("stats.users").
 * `kind: 'date'` reads a "YYYY-MM-DD" day instead of a number. A field that is
 * missing, unreadable or zero drops its item; no item left, a network error, a
 * CORS refusal or the timeout hide the whole line. Nothing is ever shown as 0
 * or as a spinner.
 */
export const PUBLIC_STATS = {
  url: 'https://me.owpengram.org/owpengram/public-stats',
  timeoutMs: 4000,
  // Numbers this fresh are good enough; a reload within the window reuses them.
  cacheMs: 5 * 60 * 1000,
  items: [
    { id: 'users', fields: ['users', 'users_total', 'total_users', 'accounts'], text: (n) => `${count(n)} ${n === 1 ? 'person' : 'people'}` },
    { id: 'online', fields: ['online_now', 'online', 'users_online'], text: (n) => `${count(n)} online now`, live: true },
    { id: 'messages', fields: ['messages_24h', 'messages_today'], text: (n) => `${count(n)} messages in 24 hours` },
    { id: 'uptime', fields: ['uptime_days'], text: (n) => `server up ${count(n)} ${n === 1 ? 'day' : 'days'}` },
    { id: 'since', fields: ['since'], kind: 'date', text: (d) => `open since ${d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}` },
  ],
}

/** How long the status dots in the public-server list wait for an answer. */
export const SERVER_STATUS_TIMEOUT_MS = 5000

function count(n) {
  return Math.round(n).toLocaleString('en-US')
}
