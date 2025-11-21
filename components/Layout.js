export default function Layout({ children }) {
  return (
    <div className="container">
      <header className="app-header">
        <a className="logo" href="/"><h1>TinyLink</h1></a>
        <nav>
          <a href="/" style={{ marginRight: 12 }}>Home</a>
        </nav>
      </header>

      <main>
        <div className="card">{children}</div>
      </main>

      <footer style={{ marginTop: 18, textAlign: 'center' }}>
        <small className="muted">TinyLink — local dev</small>
      </footer>
    </div>
  );
}
