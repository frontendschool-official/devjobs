import { useState } from 'react'
import { jobs } from './data/jobs.js'
import { JobCard } from './components/JobCard.jsx'

export default function App() {
  const [saved, setSaved] = useState(new Set())

  function toggle(id) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <>
      <header className="topbar">
        <h1>DevJobs</h1>
        <span className="badge">{saved.size} saved</span>
      </header>
      <ul className="jobs">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} isSaved={saved.has(job.id)} onToggle={toggle} />
        ))}
      </ul>
    </>
  )
}
