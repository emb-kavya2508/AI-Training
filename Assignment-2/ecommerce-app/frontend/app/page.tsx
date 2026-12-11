"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { apiRequest } from "../lib/api";
import type { Product } from "../types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<Product[]>("/products")
      .then(setProducts)
      .catch((requestError: Error) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <header className="page-header">
        <div>
          <span className="eyebrow">Curated essentials</span>
          <h1>Discover our products</h1>
        </div>
      </header>
      {loading && <div className="loading" role="status">Loading products...</div>}
      {error && <div className="error" role="alert">{error}</div>}
      {!loading && !error && products.length === 0 && <p className="empty">No products are available right now.</p>}
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product._id} product={product} />)}
      </div>
    </div>
  );
}
