"use client";

import React, { useEffect, useMemo, useState } from "react";
import { apiListTracks, type Track } from "@/lib/api";
import { usePlayer } from "@/components/PlayerProvider";
import Link from "next/link";

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const { playTrack } = usePlayer();

  const filtered = useMemo(() => tracks, [tracks]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus("loading");
      setError(null);
      const res = await apiListTracks(query.trim() || undefined);
      if (cancelled) return;

      if (!res.ok) {
        setStatus("error");
        setError(res.error);
        setTracks([]);
        return;
      }

      setTracks(res.data);
      setStatus("idle");
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <main>
      <div className="grid" style={{ gap: 12 }}>
        <section className="retro-panel">
          <header className="retro-header">
            <div>
              <div className="retro-title">Library</div>
              <div className="muted" style={{ marginTop: 6 }}>
                Search and play tracks. Open details for more actions.
              </div>
            </div>
            <span className="retro-chip">/library</span>
          </header>
          <div className="retro-main">
            <label className="muted" htmlFor="q">
              Search
            </label>
            <input
              id="q"
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, artist…"
            />
            {status === "error" && error ? (
              <div className="toast" style={{ marginTop: 12 }} role="alert">
                {error}
              </div>
            ) : null}
          </div>
        </section>

        <section className="retro-panel">
          <header className="retro-header">
            <div className="retro-title">Tracks</div>
            <span className="retro-chip">{filtered.length}</span>
          </header>
          <div className="retro-main">
            <div className="list" role="list">
              {status === "loading" ? <div className="muted">Loading…</div> : null}
              {filtered.map((t) => (
                <div key={t.id} className="row" role="listitem">
                  <div style={{ minWidth: 0 }}>
                    <div className="row-title">{t.title}</div>
                    <div className="row-sub">
                      {t.artist}
                      {t.album ? ` • ${t.album}` : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => playTrack(t, filtered)}
                      disabled={!t.id}
                    >
                      Play
                    </button>
                    <Link className="btn" href={`/track/${encodeURIComponent(t.id)}`}>
                      Details
                    </Link>
                  </div>
                </div>
              ))}
              {status !== "loading" && filtered.length === 0 ? (
                <div className="muted">No tracks found.</div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
