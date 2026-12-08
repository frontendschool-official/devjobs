import { useSaved } from '../context/SavedContext.jsx'

// Lives far away from the cards — reads the same saved state through context
export function SavedPanel({ jobs }) {
  const { saved, toggle } = useSaved()
  const list = jobs.filter((j) => saved.has(j.id))
  if (list.length === 0) return null
  return (
    <aside className="saved-panel">
      <h3>Saved jobs</h3>
      <ul>
        {list.map((j) => (
          <li key={j.id}>
            {j.title} · {j.company} <button onClick={() => toggle(j.id)} aria-label={`Unsave ${j.title}`}>×</button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
