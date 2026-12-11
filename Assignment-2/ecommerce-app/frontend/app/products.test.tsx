import { render, screen, waitFor } from "@testing-library/react";
import ProductsPage from "./page";
import { CartProvider } from "../context/CartContext";
import { AuthProvider } from "../context/AuthContext";

describe("ProductsPage", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    jest.restoreAllMocks();
    global.fetch = originalFetch;
  });

  it("shows loading and product API errors", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: "Products unavailable" }),
    } as Response);

    render(
      <AuthProvider>
        <CartProvider><ProductsPage /></CartProvider>
      </AuthProvider>
    );
    expect(screen.getByRole("status")).toHaveTextContent("Loading products");

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Products unavailable");
    });
  });

  it("renders products returned by the API", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [{
        _id: "1", name: "Test Shoes", description: "Comfortable shoes", price: 50,
        category: "Shoes", stock: 3, imageUrl: "https://example.com/shoes.jpg",
      }] }),
    } as Response);
    render(<CartProvider><ProductsPage /></CartProvider>);
    expect(await screen.findByRole("heading", { name: "Test Shoes" })).toBeInTheDocument();
    expect(screen.getByText("$50.00")).toBeInTheDocument();
  });

  it("shows an empty state when no products are available", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [] }),
    } as Response);
    render(<CartProvider><ProductsPage /></CartProvider>);
    expect(await screen.findByText("No products are available right now.")).toBeInTheDocument();
  });
});
