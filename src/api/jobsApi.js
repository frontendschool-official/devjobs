// Fake jobs API with network-like delay. Shorter queries are slower (like a real search
// endpoint scanning more rows) — which makes race conditions easy to see.
import { jobs } from '../data/jobs.js'

export function fetchJobs(query = '', { signal } = {}) {
  const delay = query ? Math.max(300, 1500 - query.length * 250) : 600
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => {
      const q = query.toLowerCase()
      resolve({ query, jobs: jobs.filter((j) => `${j.title} ${j.company} ${j.city}`.toLowerCase().includes(q)) })
    }, delay)
    signal?.addEventListener('abort', () => { clearTimeout(t); reject(new DOMException('Aborted', 'AbortError')) })
  })
}
