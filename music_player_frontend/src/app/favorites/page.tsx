export default function FavoritesPage() {
  return (
    <main>
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Favorites</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Your liked tracks will appear here (API wiring pending).
            </div>
          </div>
          <span className="retro-chip">/favorites</span>
        </header>
        <div className="retro-main">
          <div className="toast">
            Favorites endpoints aren’t currently discoverable from backend OpenAPI. UI is ready; once
            backend exposes <span className="kbd">/favorites</span>, we’ll wire list/add/remove.
          </div>
        </div>
      </section>
    </main>
  );
}
