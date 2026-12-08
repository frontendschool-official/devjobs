// Hand-optimised variants: ?v=memo (memo only) | ?v=manual (memo + useCallback + useMemo)
import { useState, useCallback, useMemo, memo } from 'react'
import { jobs } from '../../src/data/jobs.js'
import { trackCard, big, sortBig } from './counts.js'

const Card = memo(function Card({ job, isSaved, onToggle }) {
  trackCard()
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <p className="meta">{job.company} · {job.city}</p>
      <button className={isSaved ? 'saved' : ''} onClick={() => onToggle(job.id)}>{isSaved ? 'Saved ✓' : 'Save'}</button>
    </li>
  )
})

export function MemoOnly() {
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(new Set())
  const ranked = sortBig(big)
  const toggle = (id) => setSaved((s) => new Set(s).add(id)) // new function every render
  return (
    <>
      <header className="topbar"><h1>memo only</h1><span className="badge">top pay: {ranked[0].pay}</span></header>
      <input id="note" className="search" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Type a note…" />
      <ul className="jobs">{jobs.map((j) => <Card key={j.id} job={j} isSaved={saved.has(j.id)} onToggle={toggle} />)}</ul>
    </>
  )
}

export function Manual() {
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(new Set())
  const ranked = useMemo(() => sortBig(big), [])
  const toggle = useCallback((id) => setSaved((s) => new Set(s).add(id)), [])
  return (
    <>
      <header className="topbar"><h1>memo + useCallback + useMemo</h1><span className="badge">top pay: {ranked[0].pay}</span></header>
      <input id="note" className="search" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Type a note…" />
      <ul className="jobs">{jobs.map((j) => <Card key={j.id} job={j} isSaved={saved.has(j.id)} onToggle={toggle} />)}</ul>
    </>
  )
}
