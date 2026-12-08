// EP 4 demo: the same list with key={index} vs key={job.id}. ?keys=index | ?keys=id
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { jobs as allJobs } from '../../src/data/jobs.js'

const mode = new URLSearchParams(location.search).get('keys') ?? 'index'

function Row({ job, onDismiss }) {
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <p className="meta">{job.company} · {job.city}</p>
      <input className="note" placeholder="Add a note…" />
      <button className="dismiss" onClick={() => onDismiss(job.id)}>Dismiss</button>
    </li>
  )
}

function Demo() {
  const [jobs, setJobs] = useState(allJobs.slice(0, 3))
  const [savedCount] = useState(0)
  return (
    <>
      <header className="topbar">
        <h1>key={mode === 'index' ? '{index}' : '{job.id}'}</h1>
        <span className="zero">{savedCount && <b className="badge">{savedCount} saved</b>}</span>
      </header>
      <ul className="jobs">
        {jobs.map((job, index) => (
          <Row key={mode === 'index' ? index : job.id} job={job} onDismiss={(id) => setJobs((js) => js.filter((j) => j.id !== id))} />
        ))}
      </ul>
    </>
  )
}
createRoot(document.getElementById('root')).render(<Demo />)
