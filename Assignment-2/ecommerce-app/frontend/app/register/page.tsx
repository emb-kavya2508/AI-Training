"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";
import type { PublicUser } from "../../types";

export default function RegisterPage() {
  const { setAuth } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name || !email || password.length < 8) {
      setError("Name, email, and a password of at least 8 characters are required.");
      return;
    }
    setLoading(true);
    try {
      const data = await apiRequest<{ user: PublicUser; token: string }>("/users/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      setAuth(data.user, data.token);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container narrow">
      <form className="auth-card" onSubmit={submit}>
        <h1>Create account</h1>
        {error && <div className="error" role="alert">{error}</div>}
        <label htmlFor="name">Name</label>
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <button className="primary" type="submit" disabled={loading}>{loading ? "Creating..." : "Register"}</button>
        <p>Already have an account? <Link href="/login">Login</Link></p>
      </form>
    </div>
  );
}
