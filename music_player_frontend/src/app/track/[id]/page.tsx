"use client";

import React, { useEffect, useState } from "react";
import { apiGetTrack, type Track } from "@/lib/api";
import { usePlayer } from "@/components/PlayerProvider";
import Link from "next/link";

export default function TrackDetailPage({ params }: { params: { id: string } }) {
  const { playTrack } = usePlayer();
  const [track, setTrack] = useState<Track | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setStatus("loading");
      setError(null);
      const res = await apiGetTrack(params.id);
      if (cancelled) return;
      if (!res.ok) {
        setStatus("error");
        setError(res.error);
        return;
      }
      setTrack(res.data);
      setStatus("ready");
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  return (
    <main>
      <section className="retro-panel">
        <header className="retro-header">
          <div>
            <div className="retro-title">Track</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Details and actions.
            </div>
          </div>
          <Link className="btn" href="/library">
            Back to Library
          </Link>
        </header>

        <div className="retro-main">
          {status === "loading" ? <div className="muted">Loading…</div> : null}
          {status === "error" ? (
            <div className="toast" role="alert">
              {error ?? "Failed to load track"}
            </div>
          ) : null}

          {status === "ready" && track ? (
            <div className="grid" style={{ gap: 12 }}>
              <div className="row" style={{ alignItems: "flex-start" }}>
                <div style={{ minWidth: 0 }}>
                  <div className="row-title">{track.title}</div>
                  <div className="row-sub">
                    {track.artist}
                    {track.album ? ` • ${track.album}` : ""}
                  </div>
                  <div className="muted" style={{ marginTop: 10 }}>
                    Track ID: <span className="kbd">{track.id}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
                  <button className="btn btn-primary" onClick={() => playTrack(track, [track])}>
                    Play
                  </button>
                  <button className="btn" type="button" onClick={() => alert("Favorites wiring pending")}>
                    Like
                  </button>
                  <button className="btn" type="button" onClick={() => alert("Add-to-playlist wiring pending")}>
                    Add to playlist
                  </button>
                </div>
              </div>

              <div className="retro-panel" style={{ padding: 14 }}>
                <div className="retro-title">Streaming</div>
                <p className="muted" style={{ marginTop: 8, lineHeight: 1.6 }}>
                  If the backend provides a stream URL for this track, the player will use it.
                  Otherwise, playback controls remain available for UI testing.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
