"use client";

import React, { useMemo } from "react";
import { formatPlayerTime, usePlayer } from "@/components/PlayerProvider";

function repeatLabel(mode: "off" | "one" | "all") {
  if (mode === "off") return "Repeat: Off";
  if (mode === "one") return "Repeat: One";
  return "Repeat: All";
}

// PUBLIC_INTERFACE
export default function BottomPlayer() {
  /** Persistent playback bar with controls and seeking. */
  const {
    current,
    isPlaying,
    togglePlay,
    next,
    prev,
    shuffle,
    toggleShuffle,
    repeat,
    cycleRepeat,
    positionSec,
    durationSec,
    seek,
    volume,
    setVolume,
  } = usePlayer();

  const title = current?.title ?? "Nothing playing";
  const subtitle = current ? `${current.artist}${current.album ? ` • ${current.album}` : ""}` : "Pick a track from Library";

  const progressMax = useMemo(() => (Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 0), [durationSec]);

  return (
    <>
      <div className="player-top">
        <div className="player-now">
          <div className="player-art" aria-hidden="true" />
          <div className="player-now-text">
            <div className="row-title" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {title}
            </div>
            <div className="muted" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {subtitle}
            </div>
          </div>
        </div>

        <div className="player-controls">
          <button className="btn" onClick={toggleShuffle} aria-pressed={shuffle}>
            {shuffle ? "Shuffle: On" : "Shuffle: Off"}
          </button>
          <button className="btn" onClick={cycleRepeat}>
            {repeatLabel(repeat)}
          </button>
          <button className="btn" onClick={prev} disabled={!current}>
            Prev
          </button>
          <button className="btn btn-primary" onClick={togglePlay} disabled={!current}>
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button className="btn" onClick={next} disabled={!current}>
            Next
          </button>
          <label className="muted" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            Vol
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div className="progress">
        <span>{formatPlayerTime(positionSec)}</span>
        <input
          aria-label="Seek"
          type="range"
          min={0}
          max={progressMax || 0}
          step={0.1}
          value={progressMax ? Math.min(positionSec, progressMax) : 0}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={!current || !progressMax}
        />
        <span>{formatPlayerTime(durationSec)}</span>
      </div>
    </>
  );
}
