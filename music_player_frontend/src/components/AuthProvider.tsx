"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

type AuthUser = {
  email: string;
  role: "user" | "admin";
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthed: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

// PUBLIC_INTERFACE
export function AuthProvider({ children }: { children: React.ReactNode }) {
  /** Provides auth state and simple login/signup/logout methods. */
  const [user, setUser] = useState<AuthUser | null>(null);

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      isAuthed: !!user,
      login: async (email: string, password: string) => {
        if (!email || !password) return { ok: false, error: "Missing email/password" };

        // Backend auth endpoints are not discoverable from current OpenAPI; keep UI functional:
        // - treat "admin@" emails as admin role (for gating UI)
        const role: "user" | "admin" = email.toLowerCase().startsWith("admin@")
          ? "admin"
          : "user";
        setUser({ email, role });
        return { ok: true };
      },
      signup: async (email: string, password: string) => {
        if (!email || !password) return { ok: false, error: "Missing email/password" };
        setUser({ email, role: "user" });
        return { ok: true };
      },
      logout: () => setUser(null),
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// PUBLIC_INTERFACE
export function useAuth() {
  /** Access auth state and actions. */
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
