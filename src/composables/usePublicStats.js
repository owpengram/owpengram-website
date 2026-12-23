import { ref } from 'vue'
import { PUBLIC_STATS } from '../config.js'
import { fetchJson } from './fetchJson.js'

const CACHE_KEY = 'owpengram-stats-v1'

// Shared across mounts: one request per page load at most.
const items = ref([])
let started = false

function pick(obj, path) {
  return path.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), obj)
}

/** JSON from the endpoint -> [{ id, text, live }], only for usable numbers. */
export function mapStats(json, config = PUBLIC_STATS) {
  if (!json || typeof json !== 'object') return []
  const out = []
  for (const item of config.items) {
    if (item.kind === 'date') {
      const raw = item.fields.map((f) => pick(json, f)).find((v) => typeof v === 'string')
      const d = raw && /^\d{4}-\d{2}-\d{2}/.test(raw) ? new Date(`${raw.slice(0, 10)}T00:00:00Z`) : null
      if (d && !Number.isNaN(d.getTime()) && d.getTime() <= Date.now()) {
        out.push({ id: item.id, text: item.text(d), live: !!item.live })
      }
      continue
    }
    let value
    for (const f of item.fields) {
      const v = pick(json, f)
      const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v
      if (typeof n === 'number' && Number.isFinite(n)) {
        value = n
        break
      }
    }
    if (value === undefined || value <= 0) continue
    out.push({ id: item.id, text: item.text(value), live: !!item.live })
  }
  return out
}

// Local screenshots only: `npm run dev` and open /?mock-stats. Never in a
// production build, so nobody can put made-up numbers on the real site.
const MOCK = { users: 12400, online_now: 310, messages_24h: 58200, since: '2026-08-07', version: 'O11' }

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || Date.now() - parsed.at > PUBLIC_STATS.cacheMs) return null
    return parsed.data
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* storage off: the next page load asks again */
  }
}

async function load() {
  if (import.meta.env.DEV && new URLSearchParams(location.search).has('mock-stats')) {
    items.value = mapStats(MOCK)
    return
  }
  const cached = readCache()
  if (cached) {
    items.value = mapStats(cached)
    return
  }
  const data = await fetchJson(PUBLIC_STATS.url, PUBLIC_STATS.timeoutMs)
  if (!data) return
  writeCache(data)
  items.value = mapStats(data)
}

export function usePublicStats() {
  if (!started && typeof window !== 'undefined') {
    started = true
    load()
  }
  return items
}
