// Vitest setup: serve /api/jobs.json from the real file, and reset localStorage between tests.
import { readFileSync } from 'node:fs'
import { beforeEach, vi } from 'vitest'
const jobsJson = readFileSync(process.cwd() + '/public/api/jobs.json', 'utf8')
export const fetchCalls = []
beforeEach(() => {
  fetchCalls.length = 0
  globalThis.localStorage?.clear()
  vi.stubGlobal('fetch', async (url, opts = {}) => {
    fetchCalls.push(String(url))
    if (opts.signal?.aborted) throw new DOMException('Aborted', 'AbortError')
    return new Response(jobsJson, { status: 200, headers: { 'Content-Type': 'application/json' } })
  })
})
