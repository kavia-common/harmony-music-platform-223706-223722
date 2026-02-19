import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <section className="retro-panel" role="alert" aria-live="assertive">
        <header className="retro-header">
          <div>
            <div className="retro-title">404 • Not Found</div>
            <div className="muted" style={{ marginTop: 6 }}>
              The page you’re looking for doesn’t exist.
            </div>
          </div>
          <Link className="btn btn-primary" href="/">
            Go Home
          </Link>
        </header>
        <div className="retro-main">
          <div className="toast">
            Tip: Use the navigation bar to reach Library, Playlists, Favorites, Recent, and Admin.
          </div>
        </div>
      </section>
    </main>
  );
}
