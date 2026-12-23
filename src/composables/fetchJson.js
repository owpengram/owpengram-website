/**
 * GET a JSON document with a hard timeout. Resolves to null on anything but a
 * 2xx JSON answer -- network error, CORS refusal, timeout, bad JSON -- so the
 * caller only ever has to ask "did I get data?".
 */
export async function fetchJson(url, timeoutMs = 4000) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null
  try {
    const res = await fetch(url, {
      signal: ctrl?.signal,
      headers: { Accept: 'application/json' },
      // No cookies, no referrer details: it is a public number, not a session.
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  } finally {
    if (timer) clearTimeout(timer)
  }
}
