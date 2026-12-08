import { useState, useEffect, useRef, useOptimistic, startTransition } from 'react'
import { saveJob } from './api/serverApi.js'
import { ApplyForm } from './components/ApplyForm.jsx'
import { JobDetails } from './components/JobDetails.jsx'
import { SavedPanel } from './components/SavedPanel.jsx'
import { Autocomplete } from './components/Autocomplete.jsx'
import { SavedContext } from './context/SavedContext.jsx'
import { fetchJobs } from './api/jobsApi.js'
import { useDebounce } from './hooks/useDebounce.js'
import { useFetch } from './hooks/useFetch.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { Layout } from './components/Layout.jsx'
import { Header } from './components/Header.jsx'
import { JobList } from './components/JobList.jsx'
import { PostJobForm } from './components/PostJobForm.jsx'

export default function App() {
  const [posted, setPosted] = useState([])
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
  // Saved IDs survive a reload (stored as an array in localStorage)
  const [savedIds, setSavedIds] = useLocalStorage('devjobs:saved', [])
  // Optimistic copy: shows the new value instantly, falls back to savedIds when the transition ends
  const [optimisticIds, setOptimisticIds] = useOptimistic(savedIds, (ids, id) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
  )
  const saved = new Set(optimisticIds)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const { data, status } = useFetch(fetchJobs, debouncedQuery)
  const [savedOnly, setSavedOnly] = useState(false)
  const [dismissed, setDismissed] = useState(new Set())

  // Sync with an external system: the browser tab title
  useEffect(() => {
    document.title = saved.size > 0 ? `(${saved.size}) DevJobs` : 'DevJobs'
  }, [saved.size])

  // The server filters by query; we filter dismissed / saved-only locally
  const jobs = [...posted, ...(data?.jobs ?? [])]
  const visible = jobs.filter(
    (job) =>
      !dismissed.has(job.id) &&
      (!savedOnly || saved.has(job.id)),
  )

  function toggle(id) {
    const willSave = !optimisticIds.includes(id)
    startTransition(async () => {
      setOptimisticIds(id) // instant
      try {
        await saveJob(id, willSave) // ~800 ms server round trip
        setSavedIds((prev) => (willSave ? [...prev, id] : prev.filter((x) => x !== id)))
        setError(null)
      } catch (e) {
        setError(e.message) // optimistic value is discarded → UI rolls back
      }
    })
  }

  function addJob(job) {
    setPosted((js) => [{ ...job, id: Date.now() }, ...js])
  }

  function dismiss(id) {
    setDismissed((prev) => new Set(prev).add(id))
  }

  return (
    <SavedContext value={{ saved, toggle }}>
      <Layout header={<Header title="DevJobs" />}>
        <div className="toolbar">
          <Autocomplete fetcher={fetchJobs} onSelect={setSelected} />
        </div>
        <div className="toolbar">
          <input ref={searchRef} className="search" placeholder="Search title, company or city…  (press /)" value={query} onChange={(e) => setQuery(e.target.value)} />
          <label>
            <input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} /> Saved only
          </label>
        </div>
        <SavedPanel jobs={jobs} />
        {selected && <JobDetails job={selected} />}
        {data?.jobs?.[0] && <ApplyForm job={data.jobs[0]} />}
        <PostJobForm onAdd={addJob} />
        {status === 'loading' && !data && <p className="status">Loading jobs…</p>}
        {status === 'error' && <p className="status">Couldn't load jobs.</p>}
        {data && <JobList jobs={visible} onDismiss={dismiss} onSelect={setSelected} />}
        <p className="count">
          Showing {visible.length} of {jobs.length} jobs
        </p>
        {error && <p className="toast" role="alert">{error}</p>}
      </Layout>
    </SavedContext>
  )
}
