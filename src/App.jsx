import { useState, useEffect, useRef } from 'react'
import { fetchJobs } from './api/jobsApi.js'
import { Layout } from './components/Layout.jsx'
import { Header } from './components/Header.jsx'
import { JobList } from './components/JobList.jsx'
import { PostJobForm } from './components/PostJobForm.jsx'

export default function App() {
  const [jobs, setJobs] = useState([])
  const [status, setStatus] = useState('loading')
  const searchRef = useRef(null)

  // Press "/" anywhere to jump to the search box — a ref gives us the DOM node
  useEffect(() => {
    function onKey(e) {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault()
        searchRef.current.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const [saved, setSaved] = useState(new Set())
  const [query, setQuery] = useState('')
  const [savedOnly, setSavedOnly] = useState(false)
  const [dismissed, setDismissed] = useState(new Set())

  // Load jobs once — with cleanup, so a fast unmount never sets stale state
  useEffect(() => {
    const controller = new AbortController()
    fetchJobs('', { signal: controller.signal })
      .then((r) => { setJobs(r.jobs); setStatus('ready') })
      .catch((e) => { if (e.name !== 'AbortError') setStatus('error') })
    return () => controller.abort()
  }, [])

  // Sync with an external system: the browser tab title
  useEffect(() => {
    document.title = saved.size > 0 ? `(${saved.size}) DevJobs` : 'DevJobs'
  }, [saved.size])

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
        <input ref={searchRef} className="search" placeholder="Search title, company or city…  (press /)" value={query} onChange={(e) => setQuery(e.target.value)} />
        <label>
          <input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} /> Saved only
        </label>
      </div>
      <PostJobForm onAdd={addJob} />
      {status === 'loading' && <p className="status">Loading jobs…</p>}
      {status === 'error' && <p className="status">Couldn't load jobs.</p>}
      {status === 'ready' && <JobList jobs={visible} saved={saved} onToggle={toggle} onDismiss={dismiss} />}
      <p className="count">
        Showing {visible.length} of {jobs.length} jobs
      </p>
    </Layout>
  )
}
