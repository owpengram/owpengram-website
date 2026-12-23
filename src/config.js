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
  token: 'e712fbadd58c44be96554a8d4d5bd15c',
  src: 'https://static.cloudflareinsights.com/beacon.min.js',
}

/** Where the visitor's analytics choice is kept (localStorage). */
export const CONSENT_KEY = 'owpengram-consent-v1'

/**
 * Live numbers from our public server, for the stats line under the hero.
 *
 * The server (owpengram-server internal/publicstats) answers
 *   { users, online_now, messages_24h, since: "2026-08-07", version, updated_at }
 * with people rounded to 100 and online to 10. We show only people and online
 * now (owner's call). Every item names the fields it accepts, first match
 * wins, so a renamed field is a one-word change here; dotted names reach into
 * nested objects ("stats.users"). A field that is missing, not a number or
 * zero drops its item. No item left, a network error, a non-200, bad JSON, the
 * timeout, or `updated_at` older than `maxAgeMs` hide the whole line: never a
 * 0, never a spinner, no retries.
 */
export const PUBLIC_STATS = {
  url: 'https://me.owpengram.org/owpengram/public-stats',
  timeoutMs: 4000,
  // The server computes the numbers at most every 5 minutes; the browser
  // keeps an answer for as long (sessionStorage).
  cacheMs: 5 * 60 * 1000,
  updatedField: 'updated_at',
  maxAgeMs: 60 * 60 * 1000,
  items: [
    // Rounded down to the hundred by the server, hence the "+".
    { id: 'users', fields: ['users'], text: (n) => `${count(n)}+ people` },
    { id: 'online', fields: ['online_now'], text: (n) => `${count(n)} online now`, live: true },
  ],
}

/** How long the status dots in the public-server list wait for an answer. */
export const SERVER_STATUS_TIMEOUT_MS = 5000

function count(n) {
  return Math.round(n).toLocaleString('en-US')
}
