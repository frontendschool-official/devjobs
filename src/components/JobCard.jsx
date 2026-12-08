export function JobCard({ job, isSaved, onToggle }) {
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <p className="meta">
        {job.company} · {job.city} · {job.salary}
      </p>
      <input className="note" placeholder="Add a note…" />
      <button className={isSaved ? 'saved' : ''} onClick={() => onToggle(job.id)}>
        {isSaved ? 'Saved ✓' : 'Save'}
      </button>
    </li>
  )
}
