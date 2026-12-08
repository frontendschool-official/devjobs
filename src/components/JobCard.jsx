import { Tag } from './Tag.jsx'

export function JobCard({ job, isSaved, onToggle }) {
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <p className="meta">
        {job.company} · {job.city} · {job.salary}
      </p>
      <div className="tags">
        {job.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <input className="note" placeholder="Add a note…" />
      <button className={isSaved ? 'saved' : ''} onClick={() => onToggle(job.id)}>
        {isSaved ? 'Saved ✓' : 'Save'}
      </button>
    </li>
  )
}
