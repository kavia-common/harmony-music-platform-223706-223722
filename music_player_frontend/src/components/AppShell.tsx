"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import AuthModal from "@/components/AuthModal";
import BottomPlayer from "@/components/BottomPlayer";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = useMemo(() => pathname === href || pathname?.startsWith(`${href}/`), [pathname, href]);
  return (
    <Link href={href} data-active={active ? "true" : "false"}>
      {label}
    </Link>
  );
}

// PUBLIC_INTERFACE
export default function AppShell({ children }: { children: React.ReactNode }) {
  /** Global app chrome: header/nav + bottom persistent player. */
  const { user, isAuthed, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <header className="container">
        <div className="retro-panel">
          <div className="retro-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <Link href="/" className="retro-title" aria-label="Go to home">
                Harmony
              </Link>
              <span className="retro-chip">retro</span>
            </div>

            <nav className="nav" aria-label="Main navigation">
              <NavLink href="/" label="Home" />
              <NavLink href="/library" label="Library" />
              <NavLink href="/playlists" label="Playlists" />
              <NavLink href="/favorites" label="Favorites" />
              <NavLink href="/recent" label="Recent" />
              {user?.role === "admin" ? <NavLink href="/admin" label="Admin" /> : null}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {isAuthed ? (
                <>
                  <span className="retro-chip">{user?.email}</span>
                  <button className="btn" onClick={() => logout()}>
                    Logout
                  </button>
                </>
              ) : (
                <button className="btn btn-primary" onClick={() => setAuthOpen(true)}>
                  Login / Signup
                </button>
              )}
            </div>
          </div>

          <div className="retro-main">{children}</div>
        </div>
      </header>

      <div className="bottom-player-spacer" />

      <div className="bottom-player" aria-label="Playback controls">
        <div className="bottom-player-inner">
          <BottomPlayer />
        </div>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
