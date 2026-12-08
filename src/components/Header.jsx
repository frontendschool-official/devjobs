export function Header({ title, savedCount }) {
  return (
    <header className="topbar">
      <h1>{title}</h1>
      <span className="badge">{savedCount} saved</span>
    </header>
  )
}
