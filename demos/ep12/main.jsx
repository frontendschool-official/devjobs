// EP 12 demo: naive autocomplete vs the DevJobs Autocomplete (?mode=naive|good).
// Fake server: shorter queries are SLOWER (they match more rows), so responses arrive out of order.
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { jobs } from '../../src/data/jobs.js'
import { Autocomplete } from '../../src/components/Autocomplete.jsx'

const mode = new URLSearchParams(location.search).get('mode') ?? 'naive'
window.__m = { requests: 0, renders: [] }

function server(q, { signal } = {}) {
  window.__m.requests++
  const ms = Math.max(120, 900 - q.length * 180)
  return new Promise((res, rej) => {
    const t = setTimeout(() => res({ query: q, jobs: jobs.filter((j) => j.title.toLowerCase().includes(q.toLowerCase())) }), ms)
    signal?.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('Aborted', 'AbortError')) })
  })
}

// The version people write first: fetch on every keystroke, set whatever comes back.
function NaiveAutocomplete() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)
  return (
    <div className="ac">
      <input className="ac-input" placeholder="Jump to a job…" value={query} onChange={(e) => {
        const q = e.target.value; setQuery(q)
        server(q).then((r) => { window.__m.renders.push(r.query); setResult(r) })
      }} />
      {result && query && (
        <ul className="ac-list">
          <li className="ac-empty">results for “{result.query}”</li>
          {result.jobs.slice(0, 6).map((j) => <li key={j.id}>{j.title} <span className="ac-meta">{j.company} · {j.city}</span></li>)}
        </ul>
      )}
    </div>
  )
}

function Good() {
  const [picked, setPicked] = useState(null)
  const counted = (q, opts) => server(q, opts).then((r) => { window.__m.renders.push(r.query); return r })
  return <>
    <div className="toolbar"><Autocomplete fetcher={counted} onSelect={setPicked} /></div>
    {picked && <p id="picked" className="status">Opened: {picked.title} · {picked.company}</p>}
  </>
}

createRoot(document.getElementById('root')).render(
  <div style={{ width: 640, margin: '30px auto', zoom: 1.7, fontFamily: 'Inter, system-ui' }}>
    <h1 style={{ fontSize: 22 }}>{mode === 'naive' ? 'Naive: fetch every keystroke' : 'Debounce + abort + keyboard'}</h1>
    {mode === 'naive' ? <div className="toolbar"><NaiveAutocomplete /></div> : <Good />}
  </div>,
)
