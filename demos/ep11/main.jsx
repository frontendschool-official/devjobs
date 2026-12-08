// EP 11 demo: one big context vs split contexts (?mode=single|split). Counts renders per component.
import { createContext, use, useState, useMemo, memo } from 'react'
import { createRoot } from 'react-dom/client'
import { jobs } from '../../src/data/jobs.js'

const mode = new URLSearchParams(location.search).get('mode') ?? 'single'
window.__r = { cards: 0, header: 0, toggle: 0 }

const AppContext = createContext(null)     // single: { saved, toggle, theme, setTheme }
const SavedContext = createContext(null)   // split
const ThemeContext = createContext(null)   // split

const useSaved = () => (mode === 'single' ? use(AppContext) : use(SavedContext))
const useTheme = () => (mode === 'single' ? use(AppContext) : use(ThemeContext))

const Card = memo(function Card({ job }) {
  const { saved, toggle } = useSaved()
  window.__r.cards++
  return (
    <li className="card">
      <h2>{job.title}</h2>
      <button className={saved.has(job.id) ? 'saved' : ''} onClick={() => toggle(job.id)}>{saved.has(job.id) ? 'Saved ✓' : 'Save'}</button>
    </li>
  )
})
const Header = memo(function Header() {
  const { saved } = useSaved(); window.__r.header++
  return <header className="topbar"><h1>{mode === 'single' ? 'One context' : 'Split contexts'}</h1><span className="badge">{saved.size} saved</span></header>
})
const ThemeToggle = memo(function ThemeToggle() {
  const { theme, setTheme } = useTheme(); window.__r.toggle++
  return <button id="theme" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Theme: {theme}</button>
})
const List = memo(function List() {
  return <ul className="jobs">{jobs.map((j) => <Card key={j.id} job={j} />)}</ul>
})

function Root() {
  const [saved, setSaved] = useState(new Set())
  const [theme, setTheme] = useState('light')
  const toggle = useMemo(() => (id) => setSaved((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n }), [])
  const all = useMemo(() => ({ saved, toggle, theme, setTheme }), [saved, toggle, theme])
  const savedValue = useMemo(() => ({ saved, toggle }), [saved, toggle])
  const themeValue = useMemo(() => ({ theme, setTheme }), [theme])
  const ui = <div style={{ background: theme === 'dark' ? '#0f172a' : 'transparent', padding: 8, borderRadius: 12 }}><Header /><ThemeToggle /><List /></div>
  return mode === 'single'
    ? <AppContext value={all}>{ui}</AppContext>
    : <SavedContext value={savedValue}><ThemeContext value={themeValue}>{ui}</ThemeContext></SavedContext>
}
createRoot(document.getElementById('root')).render(<Root />)
