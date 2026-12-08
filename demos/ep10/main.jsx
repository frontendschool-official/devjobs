// EP 10 demos: ?demo=waterfall | parallel | crash (&boundary=1)
import { useState, useEffect, use, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchJobDetails, fetchCompany } from '../../src/api/serverApi.js'
import { ErrorBoundary } from '../../src/components/ErrorBoundary.jsx'

const q = new URLSearchParams(location.search)
const demo = q.get('demo') ?? 'parallel'
const job = { id: 3, title: 'UI Engineer', company: 'Cloudcart' }
window.__t0 = performance.now()
const done = () => { window.__doneMs ??= Math.round(performance.now() - window.__t0) }

// ❌ Waterfall: the child can't start fetching until the parent has finished
function WaterfallCompany() {
  const [c, setC] = useState(null)
  useEffect(() => { fetchCompany(job.company).then(setC) }, [])
  if (!c) return <p className="status">Loading company…</p>
  done()
  return <p className="meta">{c.employees} employees · ★ {c.rating}</p>
}
function Waterfall() {
  const [d, setD] = useState(null)
  useEffect(() => { fetchJobDetails(job.id).then(setD) }, [])
  if (!d) return <p className="status">Loading details…</p>
  return <><p>{d.description}</p><WaterfallCompany /></>
}

// ✅ Parallel: both requests start together; use() reads them
const detailsP = demo === 'parallel' ? fetchJobDetails(job.id) : null
const companyP = demo === 'parallel' ? fetchCompany(job.company) : null
function ParallelInner() {
  const d = use(detailsP); const c = use(companyP)
  done()
  return <><p>{d.description}</p><p className="meta">{c.employees} employees · ★ {c.rating}</p></>
}

function Crash() { throw new Error('JobDetails crashed') }

function Page() {
  return (
    <div className="demo" style={{ textAlign: 'left' }}>
      <h2>{{ waterfall: 'useEffect waterfall', parallel: 'use() + Suspense', crash: q.get('boundary') ? 'With error boundary' : 'No error boundary' }[demo]}</h2>
      <h3>{job.title} · {job.company}</h3>
      {demo === 'waterfall' && <Waterfall />}
      {demo === 'parallel' && <Suspense fallback={<p className="status">Loading…</p>}><ParallelInner /></Suspense>}
      {demo === 'crash' && (q.get('boundary')
        ? <ErrorBoundary fallback={(e) => <p className="details error" role="alert">{e.message}</p>}><Crash /></ErrorBoundary>
        : <Crash />)}
      <ul className="mini"><li>Frontend Engineer · San Francisco</li><li>React Developer · London</li><li>UI Engineer · Berlin</li></ul>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Page />)
