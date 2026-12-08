export function Header({ title, savedCount }) {
  return (
    <header className="topbar">
      <h1>{title}</h1>
      {savedCount > 0 && <span className="badge">{savedCount} saved</span>}
    </header>
  )
}
