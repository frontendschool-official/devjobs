// EP 5 demo: controlled vs uncontrolled inputs (render counters) + a form without preventDefault
import { useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'

window.__r = { controlled: 0, uncontrolled: 0 }

function Controlled() {
  const [title, setTitle] = useState('')
  window.__r.controlled++
  return (
    <form className="demo" onSubmit={(e) => { e.preventDefault(); window.__submitted = title }}>
      <h2>Controlled</h2>
      <input id="c" className="search" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job title" />
      <p className="renders">renders: <b id="rc">{window.__r.controlled}</b></p>
    </form>
  )
}

function Uncontrolled() {
  const ref = useRef(null)
  window.__r.uncontrolled++
  return (
    <form className="demo" onSubmit={(e) => { e.preventDefault(); window.__submitted = new FormData(e.currentTarget).get('title') }}>
      <h2>Uncontrolled</h2>
      <input id="u" ref={ref} name="title" className="search" defaultValue="" placeholder="Job title" />
      <p className="renders">renders: <b id="ru">{window.__r.uncontrolled}</b></p>
    </form>
  )
}

function NoPrevent() {
  return (
    <form className="demo" id="np" onSubmit={() => console.log('submitted')}>
      <h2>No preventDefault</h2>
      <input name="q" className="search" placeholder="Press Enter" id="npi" />
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
    <Controlled />
    <Uncontrolled />
    {location.search.includes('np') && <NoPrevent />}
  </div>,
)
