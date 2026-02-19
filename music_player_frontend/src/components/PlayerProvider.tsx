"use client";

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Track } from "@/lib/api";

type RepeatMode = "off" | "one" | "all";

type PlayerContextValue = {
  queue: Track[];
  current: Track | null;
  isPlaying: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  volume: number;
  positionSec: number;
  durationSec: number;

  playTrack: (track: Track, queue?: Track[]) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (sec: number) => void;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// PUBLIC_INTERFACE
export function PlayerProvider({ children }: { children: React.ReactNode }) {
  /** Provides global playback state using a single HTMLAudioElement instance. */
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [volume, setVolumeState] = useState(0.9);
  const [positionSec, setPositionSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const current = useMemo(
    () => (currentId ? queue.find((t) => t.id === currentId) ?? null : null),
    [currentId, queue]
  );

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "metadata";
    }
    const audio = audioRef.current;

    const onTime = () => setPositionSec(audio.currentTime || 0);
    const onDur = () => setDurationSec(audio.duration || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      if (repeat === "one") {
        audio.currentTime = 0;
        void audio.play();
        return;
      }
      // next will apply repeat "all" logic
      doNext();
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("durationchange", onDur);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    audio.volume = volume;

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("durationchange", onDur);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  function setSourceForTrack(track: Track) {
    const audio = audioRef.current;
    if (!audio) return;

    // If backend provides a stream URL, use it. Otherwise keep silent (UI still works).
    // In a full integration, we'd map track id -> /stream/{file} URL.
    const src = track.audioUrl ?? "";
    if (audio.src !== src) {
      audio.src = src;
      audio.currentTime = 0;
    }
  }

  function doNext() {
    if (queue.length === 0 || !currentId) return;
    const idx = queue.findIndex((t) => t.id === currentId);
    if (idx < 0) return;

    let nextIdx = idx + 1;
    if (shuffle) nextIdx = Math.floor(Math.random() * queue.length);

    if (nextIdx >= queue.length) {
      if (repeat === "all") nextIdx = 0;
      else {
        setIsPlaying(false);
        return;
      }
    }

    const nextTrack = queue[nextIdx];
    setCurrentId(nextTrack.id);
    setSourceForTrack(nextTrack);
    void audioRef.current?.play().catch(() => {
      // autoplay may be blocked until user gesture
    });
  }

  function doPrev() {
    if (queue.length === 0 || !currentId) return;
    const idx = queue.findIndex((t) => t.id === currentId);
    if (idx < 0) return;

    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    let prevIdx = idx - 1;
    if (prevIdx < 0) prevIdx = repeat === "all" ? queue.length - 1 : 0;

    const prevTrack = queue[prevIdx];
    setCurrentId(prevTrack.id);
    setSourceForTrack(prevTrack);
    void audioRef.current?.play().catch(() => {});
  }

  const value = useMemo<PlayerContextValue>(() => {
    return {
      queue,
      current,
      isPlaying,
      shuffle,
      repeat,
      volume,
      positionSec,
      durationSec,
      playTrack: (track: Track, newQueue?: Track[]) => {
        const q = newQueue ?? queue;
        if (newQueue) setQueue(newQueue);
        setCurrentId(track.id);
        setSourceForTrack(track);
        void audioRef.current?.play().catch(() => {});
      },
      togglePlay: () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (!current) return;

        if (audio.paused) void audio.play().catch(() => {});
        else audio.pause();
      },
      next: () => doNext(),
      prev: () => doPrev(),
      seek: (sec: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.currentTime = clamp(sec, 0, Number.isFinite(audio.duration) ? audio.duration : sec);
      },
      setVolume: (v: number) => setVolumeState(clamp(v, 0, 1)),
      toggleShuffle: () => setShuffle((s) => !s),
      cycleRepeat: () =>
        setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off")),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue, current, isPlaying, shuffle, repeat, volume, positionSec, durationSec]);

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

// PUBLIC_INTERFACE
export function usePlayer() {
  /** Access player state/actions for playback UI. */
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}

// PUBLIC_INTERFACE
export function formatPlayerTime(sec: number) {
  /** Format seconds as m:ss for player UI. */
  return formatTime(sec);
}
