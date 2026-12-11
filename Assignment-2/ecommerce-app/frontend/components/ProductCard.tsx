"use client";

import type { Product } from "../types";
import { useCart } from "../context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <article className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-content">
        <span className="category">{product.category}</span>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="product-footer">
          <strong>${product.price.toFixed(2)}</strong>
          <span>{product.stock} in stock</span>
        </div>
        <button type="button" className="primary" disabled={product.stock === 0} onClick={() => addItem(product)}>
          {product.stock === 0 ? "Out of stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
