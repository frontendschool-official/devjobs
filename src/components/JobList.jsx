import { JobCard } from './JobCard.jsx'

export function JobList({ jobs, saved, onToggle }) {
  return (
    <ul className="jobs">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} isSaved={saved.has(job.id)} onToggle={onToggle} />
      ))}
    </ul>
  )
}
