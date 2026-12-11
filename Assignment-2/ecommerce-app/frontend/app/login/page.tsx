"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";
import type { PublicUser } from "../../types";

export default function LoginPage() {
  const { setAuth } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    try {
      const data = await apiRequest<{ user: PublicUser; token: string }>("/users/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAuth(data.user, data.token);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container narrow">
      <form className="auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        {error && <div className="error" role="alert">{error}</div>}
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <button className="primary" type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        <p>New customer? <Link href="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
