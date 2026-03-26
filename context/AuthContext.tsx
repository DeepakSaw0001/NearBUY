"use client";

import { createContext, useState, useEffect, useCallback } from "react";
import type { User, Role } from "@/types/user";

// ── Types ──────────────────────────────────────────────

interface AuthState {
  user:     User | null;
  loading:  boolean;
  isAuthed: boolean;
  role:     Role | null;
}

interface AuthContextType extends AuthState {
  login:  (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role?: Role) => Promise<void>;
  logout: () => Promise<void>;
  refetch: () => Promise<void>;
}

// ── Context ────────────────────────────────────────────

export const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider ───────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user:     null,
    loading:  true,
    isAuthed: false,
    role:     null,
  });

  // Fetch current user from session on mount
  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) throw new Error("Not authenticated");

      const { data } = await res.json();
      setState({
        user:     data,
        loading:  false,
        isAuthed: true,
        role:     data.role,
      });
    } catch {
      setState({ user: null, loading: false, isAuthed: false, role: null });
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // ── Actions ──────────────────────────────────────────

  async function login(email: string, password: string) {
    const res = await fetch("/api/auth/login", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ email, password }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.error ?? "Login failed");

    setState({
      user:     json.data.user,
      loading:  false,
      isAuthed: true,
      role:     json.data.user.role,
    });
  }

  async function signup(
    name: string,
    email: string,
    password: string,
    role: Role = "customer"
  ) {
    const res = await fetch("/api/auth/signup", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ name, email, password, role }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.error ?? "Signup failed");

    setState({
      user:     json.data.user,
      loading:  false,
      isAuthed: true,
      role:     json.data.user.role,
    });
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setState({ user: null, loading: false, isAuthed: false, role: null });
  }

  return (
    <AuthContext.Provider
      value={{ ...state, login, signup, logout, refetch: fetchUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}