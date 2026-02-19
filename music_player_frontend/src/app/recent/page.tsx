export default function RecentPage() {
  return (
    <main>
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Recently Played</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Tracks you’ve listened to recently (API wiring pending).
            </div>
          </div>
          <span className="retro-chip">/recent</span>
        </header>
        <div className="retro-main">
          <div className="toast">
            History endpoints aren’t currently discoverable from backend OpenAPI. UI is ready; once
            backend exposes <span className="kbd">/history</span>, we’ll wire this screen.
          </div>
        </div>
      </section>
    </main>
  );
}
