"use client";

import { createContext, useContext, useState } from "react";
import type { PublicUser } from "../types";

interface AuthContextValue {
  user: PublicUser | null;
  token: string | null;
  setAuth: (user: PublicUser, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const setAuth = (nextUser: PublicUser, nextToken: string) => {
    setUser(nextUser);
    setToken(nextToken);
  };
  const logout = () => {
    setUser(null);
    setToken(null);
  };
  return <AuthContext.Provider value={{ user, token, setAuth, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
