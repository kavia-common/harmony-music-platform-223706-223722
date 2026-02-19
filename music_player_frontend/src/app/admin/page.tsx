"use client";

import { useAuth } from "@/components/AuthProvider";

export default function AdminPage() {
  const { user, isAuthed } = useAuth();

  if (!isAuthed) {
    return (
      <main>
        <section className="retro-panel">
          <header className="retro-header">
            <div className="retro-title">Admin</div>
            <span className="retro-chip">locked</span>
          </header>
          <div className="retro-main">
            <div className="toast" role="alert">
              Please login to access Admin tools.
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (user?.role !== "admin") {
    return (
      <main>
        <section className="retro-panel">
          <header className="retro-header">
            <div className="retro-title">Admin</div>
            <span className="retro-chip">forbidden</span>
          </header>
          <div className="retro-main">
            <div className="toast" role="alert">
              Your account doesn’t have admin privileges.
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Admin Tools</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Upload & manage tracks (API wiring pending).
            </div>
          </div>
          <span className="retro-chip">admin</span>
        </header>
        <div className="retro-main">
          <div className="toast">
            Backend admin endpoints aren’t currently discoverable from OpenAPI. Once available
            (e.g. <span className="kbd">/admin/tracks</span>), this screen will support uploads and management.
          </div>
        </div>
      </section>
    </main>
  );
}
