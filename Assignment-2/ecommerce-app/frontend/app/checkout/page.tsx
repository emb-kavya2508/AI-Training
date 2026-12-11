"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../lib/api";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { token } = useAuth();
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [placing, setPlacing] = useState(false);

  const placeOrder = async () => {
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (!token) {
      setError("Please log in before placing an order.");
      return;
    }
    setError("");
    setPlacing(true);
    try {
      await apiRequest<{ _id: string }>("/orders", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({ productId: product._id, quantity })),
        }),
      });
      setConfirmation("Order placed successfully!");
      clearCart();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to place order.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container narrow">
      <h1>Checkout</h1>
      {confirmation && <div className="success" role="status">{confirmation}</div>}
      {error && <div className="error" role="alert">{error}</div>}
      {items.length === 0 && !confirmation ? (
        <div className="empty-card">
          <p>Add products before checkout.</p>
          <Link className="primary link-button" href="/">Browse products</Link>
        </div>
      ) : (
        <div className="checkout-card">
          {items.map(({ product, quantity }) => (
            <div className="checkout-row" key={product._id}>
              <span>{product.name} × {quantity}</span>
              <strong>${(product.price * quantity).toFixed(2)}</strong>
            </div>
          ))}
          <div className="summary-row"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <button className="primary" type="button" onClick={placeOrder} disabled={placing || items.length === 0}>
            {placing ? "Placing order..." : "Place Order"}
          </button>
        </div>
      )}
    </div>
  );
}
