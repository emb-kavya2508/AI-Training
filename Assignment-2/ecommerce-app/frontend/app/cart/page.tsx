"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, total } = useCart();
  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-card">
          <h1>Your cart is empty</h1>
          <p>Browse products and add something you like.</p>
          <Link className="primary link-button" href="/">Continue shopping</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container">
      <h1>Your cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(({ product, quantity }) => (
            <article className="cart-item" key={product._id}>
              <img src={product.imageUrl} alt={product.name} />
              <div className="cart-item-info">
                <h2>{product.name}</h2>
                <strong>${product.price.toFixed(2)}</strong>
              </div>
              <div className="quantity">
                <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => updateQuantity(product._id, quantity - 1)}>-</button>
                <span aria-label="Quantity">{quantity}</span>
                <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => updateQuantity(product._id, quantity + 1)}>+</button>
              </div>
              <button className="remove" type="button" onClick={() => removeItem(product._id)}>Remove</button>
            </article>
          ))}
        </div>
        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <button className="secondary clear-cart" type="button" onClick={clearCart}>Clear Cart</button>
          <Link className="primary checkout-link" href="/checkout">Proceed to checkout</Link>
        </aside>
      </div>
    </div>
  );
}
