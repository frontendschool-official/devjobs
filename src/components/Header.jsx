import { use } from 'react'
import { SavedContext } from '../context/SavedContext.jsx'

export function Header({ title, savedCount: countProp }) {
  // Reads from context when available (falls back to the prop, used in isolated tests)
  const ctx = use(SavedContext)
  const savedCount = ctx ? ctx.saved.size : (countProp ?? 0)
  return (
    <header className="topbar">
      <h1>{title}</h1>
      {savedCount > 0 && <span className="badge">{savedCount} saved</span>}
    </header>
  )
}
