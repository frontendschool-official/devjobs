import { useState, useId } from 'react'
import { useDebounce } from '../hooks/useDebounce.js'
import { useFetch } from '../hooks/useFetch.js'

const idle = () => Promise.resolve({ jobs: [] })

// Machine-coding round: search-as-you-type with debounce, stale-request abort,
// keyboard navigation and accessible combobox semantics.
export function Autocomplete({ fetcher, onSelect, delay = 300, placeholder = 'Jump to a job…' }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const listId = useId()

  const debounced = useDebounce(query.trim(), delay)
  const { data, status } = useFetch(debounced ? fetcher : idle, debounced)
  const items = (data?.jobs ?? []).slice(0, 6)
  const show = open && debounced !== '' && query.trim() !== ''

  function choose(job) {
    onSelect(job)
    setQuery(job.title)
    setOpen(false)
    setActive(-1)
  }

  function onKeyDown(e) {
    if (!show || items.length === 0) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % items.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i <= 0 ? items.length - 1 : i - 1)) }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); choose(items[active]) }
    else if (e.key === 'Escape') { setOpen(false); setActive(-1) }
  }

  return (
    <div className="ac">
      <input
        className="ac-input"
        role="combobox"
        aria-expanded={show}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        placeholder={placeholder}
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1) }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      />
      {show && (
        <ul className="ac-list" role="listbox" id={listId}>
          {status === 'loading' && items.length === 0 && <li className="ac-empty">Searching…</li>}
          {status === 'ready' && items.length === 0 && <li className="ac-empty">No matches</li>}
          {items.map((job, i) => (
            <li
              key={job.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? 'active' : ''}
              onMouseDown={(e) => e.preventDefault()} // keep focus so blur doesn't close first
              onClick={() => choose(job)}
            >
              <Highlight text={job.title} query={debounced} /> <span className="ac-meta">{job.company} · {job.city}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Highlight({ text, query }) {
  const i = text.toLowerCase().indexOf(query.toLowerCase())
  if (!query || i < 0) return text
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + query.length)}</mark>{text.slice(i + query.length)}</>
}
