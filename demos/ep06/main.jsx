// EP 6 demos: ?demo=derived | race | strict
import { useState, useEffect, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchJobs } from '../../src/api/jobsApi.js'

const demo = new URLSearchParams(location.search).get('demo') ?? 'race'
const fixed = location.search.includes('fixed')
window.__r = 0
window.__log = []

function Derived() {
  const [first, setFirst] = useState('')
  const [full, setFull] = useState('')
  window.__r++
  // ❌ derived state through an effect: an extra render on every keystroke
  useEffect(() => { if (!fixed) setFull(first.toUpperCase()) }, [first])
  const shown = fixed ? first.toUpperCase() : full
  return (
    <div className="demo">
      <h2>{fixed ? 'Calculated during render' : 'useEffect + setState'}</h2>
      <input id="d" className="search" value={first} onChange={(e) => setFirst(e.target.value)} placeholder="Type…" />
      <p className="big" style={{ fontSize: 40 }}>{shown || '—'}</p>
      <p className="renders">renders: <b>{window.__r}</b></p>
    </div>
  )
}

function Race() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState({ query: '', jobs: [] })
  useEffect(() => {
    if (!query) return
    let ignore = false
    fetchJobs(query).then((r) => {
      window.__log.push(r.query)
      if (fixed && ignore) return
      setResult(r)
    })
    return () => { ignore = true } // cleanup: ignore stale responses
  }, [query])
  return (
    <div className="demo">
      <h2>{fixed ? 'With cleanup' : 'No cleanup'}</h2>
      <input id="q" className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jobs…" />
      <p className="log">Showing results for: <b id="for">{result.query || '—'}</b></p>
      <ul className="mini">{result.jobs.map((j) => <li key={j.id}>{j.title} · {j.city}</li>)}</ul>
    </div>
  )
}

function Strict() {
  const [, force] = useState(0)
  useEffect(() => {
    window.__log.push('setup')
    console.log('MARK:setup')
    return () => { window.__log.push('cleanup') }
  }, [])
  return <div className="demo"><h2>Effect log</h2><p className="log" id="slog">{window.__log.join(' → ') || '…'}</p><button id="refresh" onClick={() => force((n) => n + 1)}>Show log</button></div>
}

const C = { derived: Derived, race: Race, strict: Strict }[demo]
createRoot(document.getElementById('root')).render(<StrictMode><C /></StrictMode>)
