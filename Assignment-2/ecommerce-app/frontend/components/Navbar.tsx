"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="brand" href="/">Shoply</Link>
      <div className="nav-links">
        <Link href="/">Products</Link>
        <Link href="/cart">Cart ({itemCount})</Link>
        {user ? (
          <>
            <span className="welcome">Hi, {user.name}</span>
            <button className="link-button" type="button" onClick={logout}>Logout</button>
          </>
        ) : <Link href="/login">Login</Link>}
      </div>
    </nav>
  );
}
