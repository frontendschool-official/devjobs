// Jobs API: a real HTTP request (served by Vite from public/api/jobs.json),
// filtered here to mimic a search endpoint, with a small network-like delay.
export async function fetchJobs(query = '', { signal } = {}) {
  const res = await fetch(`/api/jobs.json?q=${encodeURIComponent(query)}`, { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const all = await res.json()
  await new Promise((r, j) => {
    const t = setTimeout(r, 250)
    signal?.addEventListener('abort', () => { clearTimeout(t); j(new DOMException('Aborted', 'AbortError')) })
  })
  const q = query.trim().toLowerCase()
  return { query, jobs: all.filter((j) => `${j.title} ${j.company} ${j.city}`.toLowerCase().includes(q)) }
}
