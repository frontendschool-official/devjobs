import { JobCard } from './JobCard.jsx'

export function JobList({ jobs, saved, onToggle, onDismiss, onSelect }) {
  if (jobs.length === 0) {
    return <p className="empty">No jobs match your search.</p>
  }
  return (
    <ul className="jobs">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} isSaved={saved.has(job.id)} onToggle={onToggle} onDismiss={onDismiss} onSelect={onSelect} />
      ))}
    </ul>
  )
}
