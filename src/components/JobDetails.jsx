import { use, Suspense } from 'react'
import { fetchJobDetails, fetchCompany } from '../api/serverApi.js'
import { ErrorBoundary } from './ErrorBoundary.jsx'

// Cache promises so every render reads the SAME promise (never create one during render)
const cache = new Map()
function load(job) {
  if (!cache.has(job.id)) {
    // start both requests in parallel — no waterfall
    cache.set(job.id, { details: fetchJobDetails(job.id), company: fetchCompany(job.company) })
  }
  return cache.get(job.id)
}

function Details({ job }) {
  const { details, company } = load(job)
  const d = use(details) // suspends until resolved; throws to the boundary if rejected
  const c = use(company)
  return (
    <div className="details">
      <h3>{job.title} · {job.company}</h3>
      <p>{d.description}</p>
      <p className="meta">{c.employees} employees · ★ {c.rating}{d.remote ? ' · Remote friendly' : ''}</p>
    </div>
  )
}

export function JobDetails({ job }) {
  return (
    <ErrorBoundary
      key={job.id}
      fallback={(error, reset) => (
        <div className="details error" role="alert">
          <p>{error.message}</p>
          <button onClick={() => { cache.delete(job.id); reset() }}>Try again</button>
        </div>
      )}
    >
      <Suspense fallback={<div className="details skeleton" aria-busy="true"><i /><i /><i /></div>}>
        <Details job={job} />
      </Suspense>
    </ErrorBoundary>
  )
}
