import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Harmony</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Browse your library, build playlists, and hit play.
            </div>
          </div>
          <span className="retro-chip">RETRO v0</span>
        </header>

        <div className="retro-main grid grid-2">
          <div className="retro-panel" style={{ padding: 14 }}>
            <div className="retro-title">Quick start</div>
            <div className="muted" style={{ marginTop: 8, marginBottom: 10 }}>
              Try these core areas:
            </div>
            <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 10 }}>
              <Link className="row" href="/library">
                <div>
                  <div className="row-title">Library</div>
                  <div className="row-sub">
                    Search, sort, open track details, and play.
                  </div>
                </div>
                <span className="kbd">L</span>
              </Link>
              <Link className="row" href="/playlists">
                <div>
                  <div className="row-title">Playlists</div>
                  <div className="row-sub">Create playlists and add tracks.</div>
                </div>
                <span className="kbd">P</span>
              </Link>
              <Link className="row" href="/favorites">
                <div>
                  <div className="row-title">Favorites</div>
                  <div className="row-sub">Your liked tracks in one place.</div>
                </div>
                <span className="kbd">F</span>
              </Link>
            </div>
          </div>

          <div className="retro-panel" style={{ padding: 14 }}>
            <div className="retro-title">Notes</div>
            <p className="muted" style={{ marginTop: 8, lineHeight: 1.6 }}>
              This frontend is wired to backend APIs via{" "}
              <span className="kbd">NEXT_PUBLIC_API_BASE_URL</span>. If the
              backend endpoints are unavailable, the app will fall back to demo
              data so you can still navigate the UI.
            </p>
            <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href="/library">
                Open Library
              </Link>
              <Link className="btn" href="/recent">
                Recently Played
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bottom-player-spacer" />
    </main>
  );
}
