export function Layout({ header, children }) {
  return (
    <div className="layout">
      {header}
      <main>{children}</main>
      <footer className="footer">Built in the React 19 Crash Course</footer>
    </div>
  )
}
