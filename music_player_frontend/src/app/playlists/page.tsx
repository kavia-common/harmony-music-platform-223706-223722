"use client";

import React, { useEffect, useState } from "react";
import { apiCreatePlaylist, apiListPlaylists, type Playlist } from "@/lib/api";

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await apiListPlaylists();
    if (res.ok) setPlaylists(res.data);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("Enter a playlist name.");
      return;
    }
    setBusy(true);
    const res = await apiCreatePlaylist(name.trim());
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setName("");
    setPlaylists((p) => [res.data, ...p]);
  }

  return (
    <main>
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Playlists</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Create and manage playlists (CRUD wiring continues as backend solidifies).
            </div>
          </div>
          <span className="retro-chip">{playlists.length}</span>
        </header>

        <div className="retro-main">
          {error ? (
            <div className="toast" role="alert" style={{ marginBottom: 12 }}>
              {error}
            </div>
          ) : null}

          <form onSubmit={onCreate} style={{ display: "grid", gap: 10, marginBottom: 14 }}>
            <label className="muted" htmlFor="pl-name">
              New playlist name
            </label>
            <input
              id="pl-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Night Drive"
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="btn btn-primary" type="submit" disabled={busy}>
                {busy ? "Creating…" : "Create playlist"}
              </button>
            </div>
          </form>

          <div className="list" role="list">
            {playlists.map((p) => (
              <div key={p.id} className="row" role="listitem">
                <div style={{ minWidth: 0 }}>
                  <div className="row-title">{p.name}</div>
                  <div className="row-sub">{p.trackIds.length} tracks</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button className="btn" type="button" onClick={() => alert("Playlist detail wiring pending")}>
                    Open
                  </button>
                  <button className="btn btn-danger" type="button" onClick={() => alert("Delete wiring pending")}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {playlists.length === 0 ? <div className="muted">No playlists yet.</div> : null}
          </div>
        </div>
      </section>
    </main>
  );
}
