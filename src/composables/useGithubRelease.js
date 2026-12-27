import { ref, computed, onMounted } from 'vue'
import { LINKS, RELEASE } from '../data.js'
import { releaseStory, storyVersion } from '../news/index.js'

// Five unauthenticated calls, cached together for an hour. GitHub allows 60 an
// hour per IP and that budget is per visitor, so this is nowhere near it -- but
// someone who reloads a lot should not spend it either.
const CACHE_KEY = 'owpengram-gh-v5'
const TTL = 60 * 60 * 1000
const OWNER = 'https://api.github.com/repos/owpengram'
const SERVER = `${OWNER}/owpengram-server`
const CLIENT_REPOS = ['owpengram-desktop-client', 'owpengram-android-client', 'owpengram-ios']

// Module-level so several components share one fetch instead of one each.
const state = {
  tag: ref(RELEASE.tag),
  releasedAt: ref(RELEASE.date),
  lastCommitAt: ref(null),
  /**
   * { 'owpengram-desktop-client': { 'OwpenGram.exe': { size, url, sha256 } } }
   * sha256 is GitHub's own digest of the uploaded file (the `digest` field of
   * a release asset), so every file has one without a SHA256SUMS asset.
   */
  assets: ref({}),
}
let started = false

// The release's news story is the one source for its date (GitHub's publish
// time can fall on the day before) and for the "what's new" link.
const story = computed(() => {
  const s = releaseStory(state.tag.value)
  return s && { slug: s.slug, version: storyVersion(s), date: s.date }
})
const released = computed(() => {
  const s = story.value
  return formatDay(s && s.version === state.tag.value ? s.date : state.releasedAt.value)
})

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || Date.now() - parsed.at > TTL) return null
    return parsed.data
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* private mode, quota, disabled storage -- next load just refetches. */
  }
}

function apply(data) {
  if (data.tag) state.tag.value = data.tag
  if (data.releasedAt) state.releasedAt.value = data.releasedAt
  if (data.lastCommitAt) state.lastCommitAt.value = data.lastCommitAt
  if (data.assets) state.assets.value = data.assets
}

const json = (url) => fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null)

async function load() {
  const cached = readCache()
  if (cached) {
    apply(cached)
    return
  }

  const [release, repo, ...clients] = await Promise.all([
    json(`${SERVER}/releases/latest`),
    json(SERVER),
    ...CLIENT_REPOS.map((r) => json(`${OWNER}/${r}/releases/latest`)),
  ])

  const assets = {}
  const collect = (repoName, rel) => {
    const list = rel?.assets
    if (!Array.isArray(list)) return
    assets[repoName] = Object.fromEntries(
      list.map((a) => [
        a.name,
        {
          size: a.size,
          url: a.browser_download_url,
          sha256: typeof a.digest === 'string' && a.digest.startsWith('sha256:') ? a.digest.slice(7) : undefined,
        },
      ]),
    )
  }
  collect('owpengram-server', release)
  CLIENT_REPOS.forEach((repoName, i) => collect(repoName, clients[i]))

  const data = {
    tag: release?.tag_name,
    releasedAt: release?.published_at,
    lastCommitAt: repo?.pushed_at,
    assets,
  }

  if (data.tag || data.lastCommitAt || Object.keys(assets).length) {
    apply(data)
    writeCache(data)
  }
}

/** "3 days ago", "today" -- undefined for anything we cannot parse. */
export function relativeDay(iso) {
  if (!iso) return undefined
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return undefined

  const days = Math.round((Date.now() - then.getTime()) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`

  const fmt = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  if (days < 365) return fmt.format(-Math.round(days / 30), 'month')
  return fmt.format(-Math.round(days / 365), 'year')
}

export function formatDay(iso) {
  // A bare date ('2026-12-25') is that calendar day everywhere: read at noon
  // UTC, not at midnight, which is the day before west of Greenwich.
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso || '') ? `${iso}T12:00:00Z` : iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** Bytes to the "218 MB" a download button should show. */
export function formatSize(bytes) {
  if (!bytes) return ''
  const mb = bytes / 1048576
  return mb >= 1000 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`
}

/**
 * One file on a latest release: the live asset if GitHub answered, otherwise
 * the fallback size from data.js and the /releases/latest/download/ URL. When
 * GitHub answered and the release has no such file (a new package before the
 * release that brings it), `fallback` names an older asset to offer instead;
 * failing that, the release page -- never a link that would 404.
 */
export function resolveAsset(assets, repo, file) {
  const release = assets?.[repo]
  const live = release?.[file.asset]
  if (release && !live) {
    const fb = file.fallback && release[file.fallback]
    if (fb) return { name: file.fallback, size: fb.size, url: fb.url, sha256: fb.sha256 }
    return { name: file.asset, size: 0, url: `https://github.com/owpengram/${repo}/releases/latest`, missing: true }
  }
  return {
    name: file.asset,
    size: live?.size ?? file.size ?? 0,
    url: live?.url ?? `https://github.com/owpengram/${repo}/releases/latest/download/${file.asset}`,
    sha256: live?.sha256,
  }
}

export function useGithubRelease() {
  // Seeded from data.js so everything renders complete on the first frame and
  // never flashes a skeleton; live values replace the seeds when they arrive.
  onMounted(() => {
    if (started) return
    started = true
    load()
  })

  return {
    ...state,
    releasesUrl: `${LINKS.server}/releases`,
    released,
    story,
  }
}
