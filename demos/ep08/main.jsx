// EP 8 demo: the same search, with and without useDebounce (?debounce=0|300)
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { fetchJobs } from '../../src/api/jobsApi.js'
import { useDebounce } from '../../src/hooks/useDebounce.js'
import { useFetch } from '../../src/hooks/useFetch.js'

const delay = Number(new URLSearchParams(location.search).get('debounce') ?? 300)

function Search() {
  const [query, setQuery] = useState('')
  const q = useDebounce(query, delay)
  const { data, status } = useFetch(fetchJobs, delay ? q : query)
  return (
    <div className="demo">
      <h2>{delay ? `useDebounce(query, ${delay})` : 'No debounce'}</h2>
      <input id="q" className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jobs…" />
      <p className="log">{status === 'loading' ? 'Loading…' : `${data?.jobs.length ?? 0} results for “${data?.query ?? ''}”`}</p>
      <ul className="mini">{data?.jobs.map((j) => <li key={j.id}>{j.title} · {j.city}</li>)}</ul>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<Search />)
