"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

type Props = {
  open: boolean;
  onClose: () => void;
};

// PUBLIC_INTERFACE
export default function AuthModal({ open, onClose }: Props) {
  /** Login/signup modal dialog. */
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const title = useMemo(() => (mode === "login" ? "Login" : "Sign up"), [mode]);

  useEffect(() => {
    if (!open) {
      setError(null);
      setBusy(false);
      setMode("login");
      setEmail("");
      setPassword("");
    }
  }, [open]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);

    const action = mode === "login" ? login : signup;
    const res = await action(email.trim(), password);
    setBusy(false);
    if (!res.ok) {
      setError(res.error ?? "Auth failed");
      return;
    }
    onClose();
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Authentication"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        zIndex: 80,
        display: "grid",
        placeItems: "center",
        padding: 16,
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="retro-panel" style={{ width: "min(520px, 100%)" }}>
        <div className="retro-header">
          <div className="retro-title">{title}</div>
          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="retro-main">
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button
              className={`btn ${mode === "login" ? "btn-primary" : ""}`}
              onClick={() => setMode("login")}
              type="button"
            >
              Login
            </button>
            <button
              className={`btn ${mode === "signup" ? "btn-primary" : ""}`}
              onClick={() => setMode("signup")}
              type="button"
            >
              Sign up
            </button>
          </div>

          {error ? <div className="toast" role="alert">{error}</div> : null}

          <form onSubmit={onSubmit} style={{ marginTop: 12, display: "grid", gap: 10 }}>
            <label className="muted" htmlFor="auth-email">
              Email
            </label>
            <input
              id="auth-email"
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <label className="muted" htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={6}
            />

            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button className="btn" type="button" onClick={onClose} disabled={busy}>
                Cancel
              </button>
              <button className="btn btn-primary" type="submit" disabled={busy}>
                {busy ? "Working…" : title}
              </button>
            </div>

            <p className="muted" style={{ lineHeight: 1.6 }}>
              Tip: Use <span className="kbd">admin@</span> prefix to unlock Admin UI
              gating (demo behavior).
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
