import { ref, computed, onMounted } from 'vue'
import { RELEASE, RELEASE_NAMES } from '../data.js'
import { STORIES, releaseStory, storyVersion } from '../news/index.js'

// Five unauthenticated calls, cached together for an hour. GitHub allows 60 an
// hour per IP and that budget is per visitor, so this is nowhere near it -- but
// someone who reloads a lot should not spend it either.
const CACHE_KEY = 'owpengram-gh-v6'
const TTL = 60 * 60 * 1000
const OWNER = 'https://api.github.com/repos/owpengram'
const SERVER_REPO = 'owpengram-server'
// Every repository whose latest release carries a file the site links to.
const REPOS = Object.keys(RELEASE)

// Module-level so several components share one fetch instead of one each.
const state = {
  /**
   * The latest release of each repository: { 'owpengram-ios': { tag, date } }.
   * Seeded from data.js so everything renders complete on the first frame.
   */
  releases: ref({ ...RELEASE }),
  lastCommitAt: ref(null),
  /**
   * { 'owpengram-desktop-client': { 'OwpenGram.exe': { size, url, sha256 } } }
   * sha256 is GitHub's own digest of the uploaded file (the `digest` field of
   * a release asset), so every file has one without a SHA256SUMS asset.
   */
  assets: ref({}),
}
let started = false

/** The news story about exactly this release ('O11' -> /news/o11), if any. */
export function storyFor(tag) {
  return tag ? STORIES.find((s) => storyVersion(s) === tag) : undefined
}

/**
 * One repository's latest release, as the site shows it: its tag, its day,
 * the GitHub page with its notes, and the news story when there is one for
 * exactly this tag (never a story about another release). A release that has
 * a story takes the story's day: GitHub's publish time can fall on the day
 * before the release was announced.
 */
export function releaseInfo(releases, repo) {
  const r = releases?.[repo] || RELEASE[repo]
  if (!r) return null
  const s = storyFor(r.tag)
  return {
    repo,
    name: RELEASE_NAMES[repo] || repo,
    tag: r.tag,
    iso: s ? s.date : r.date,
    released: formatDay(s ? s.date : r.date),
    story: s ? `/news/${s.slug}` : null,
    url: `https://github.com/owpengram/${repo}/releases/tag/${encodeURIComponent(r.tag)}`,
  }
}

// The server's tag names the server archives and picks the release story the
// home page's gallery links to.
const serverTag = computed(() => state.releases.value[SERVER_REPO]?.tag)
const story = computed(() => {
  const s = releaseStory(serverTag.value)
  return s && { slug: s.slug, version: storyVersion(s), date: s.date }
})

// The newest release of any repository: what "latest release" means in the
// project-status line.
const latest = computed(() =>
  REPOS.map((repo) => releaseInfo(state.releases.value, repo))
    .filter(Boolean)
    .sort((a, b) => (a.iso < b.iso ? 1 : a.iso > b.iso ? -1 : 0))[0],
)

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
  if (data.releases) state.releases.value = { ...RELEASE, ...data.releases }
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

  const [repo, ...rels] = await Promise.all([
    json(`${OWNER}/${SERVER_REPO}`),
    ...REPOS.map((r) => json(`${OWNER}/${r}/releases/latest`)),
  ])

  const assets = {}
  const releases = {}
  REPOS.forEach((repoName, i) => {
    const rel = rels[i]
    if (rel?.tag_name) releases[repoName] = { tag: rel.tag_name, date: rel.published_at || RELEASE[repoName]?.date }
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
  })

  const data = { releases, lastCommitAt: repo?.pushed_at, assets }

  if (Object.keys(releases).length || data.lastCommitAt || Object.keys(assets).length) {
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
    serverTag,
    latest,
    story,
    /** releaseInfo() for one repository, on the live (or seeded) releases. */
    release: (repo) => releaseInfo(state.releases.value, repo),
  }
}
