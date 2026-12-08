import { useState } from 'react'
import { jobs as seedJobs } from './data/jobs.js'
import { Layout } from './components/Layout.jsx'
import { Header } from './components/Header.jsx'
import { JobList } from './components/JobList.jsx'
import { PostJobForm } from './components/PostJobForm.jsx'

export default function App() {
  const [jobs, setJobs] = useState(seedJobs)
  const [saved, setSaved] = useState(new Set())
  const [query, setQuery] = useState('')
  const [savedOnly, setSavedOnly] = useState(false)
  const [dismissed, setDismissed] = useState(new Set())

  // Derived on every render — not stored in state
  const q = query.trim().toLowerCase()
  const visible = jobs.filter(
    (job) =>
      !dismissed.has(job.id) &&
      (!savedOnly || saved.has(job.id)) &&
      [job.title, job.company, job.city].some((f) => f.toLowerCase().includes(q)),
  )

  function toggle(id) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function addJob(job) {
    setJobs((js) => [{ ...job, id: Date.now() }, ...js])
  }

  function dismiss(id) {
    setDismissed((prev) => new Set(prev).add(id))
  }

  return (
    <Layout header={<Header title="DevJobs" savedCount={saved.size} />}>
      <div className="toolbar">
        <input className="search" placeholder="Search title, company or city…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <label>
          <input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} /> Saved only
        </label>
      </div>
      <PostJobForm onAdd={addJob} />
      <JobList jobs={visible} saved={saved} onToggle={toggle} onDismiss={dismiss} />
      <p className="count">
        Showing {visible.length} of {jobs.length} jobs
      </p>
    </Layout>
  )
}
