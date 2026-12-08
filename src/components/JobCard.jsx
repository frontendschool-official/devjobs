import { Tag } from './Tag.jsx'
import { useSaved } from '../context/SavedContext.jsx'

export function JobCard({ job, onDismiss, onSelect }) {
  const { saved, toggle } = useSaved()
  const isSaved = saved.has(job.id)
  return (
    <li className="card">
      <button className="x" aria-label={`Dismiss ${job.title}`} onClick={() => onDismiss(job.id)}>
        ×
      </button>
      <h2 onClick={() => onSelect?.(job)}>{job.title}</h2>
      <p className="meta">
        {job.company} · {job.city} · {job.salary}
      </p>
      <div className="tags">
        {job.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <input className="note" placeholder="Add a note…" />
      <button className={isSaved ? 'saved' : ''} onClick={() => toggle(job.id)}>
        {isSaved ? 'Saved ✓' : 'Save'}
      </button>
    </li>
  )
}
