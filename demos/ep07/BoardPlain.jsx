// The PLAIN board: no memo, no useMemo, no useCallback. Input for the React Compiler.
import { useState } from 'react'
import { jobs } from '../../src/data/jobs.js'
import { trackCard, big, sortBig } from './counts.js'

function Card({ job, isSaved, onToggle }) {
  trackCard()
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <p className="meta">{job.company} · {job.city}</p>
      <button className={isSaved ? 'saved' : ''} onClick={() => onToggle(job.id)}>{isSaved ? 'Saved ✓' : 'Save'}</button>
    </li>
  )
}

export function Board() {
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(new Set())
  const ranked = sortBig(big)
  const toggle = (id) => setSaved((s) => new Set(s).add(id))
  return (
    <>
      <header className="topbar"><h1>Board</h1><span className="badge">top pay: {ranked[0].pay}</span></header>
      <input id="note" className="search" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Type a note…" />
      <ul className="jobs">{jobs.map((j) => <Card key={j.id} job={j} isSaved={saved.has(j.id)} onToggle={toggle} />)}</ul>
    </>
  )
}
