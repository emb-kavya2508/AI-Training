import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard } from "./ProductCard";
import { CartProvider, useCart } from "../context/CartContext";

const product = {
  _id: "1",
  name: "Test Shoes",
  description: "Comfortable shoes",
  price: 50,
  category: "Shoes",
  stock: 3,
  imageUrl: "https://example.com/shoes.jpg",
};

function CartStatus() {
  const cart = useCart();
  return <span>{cart.itemCount}</span>;
}

describe("ProductCard", () => {
  it("renders product information", () => {
    render(<CartProvider><ProductCard product={product} /></CartProvider>);
    expect(screen.getByText("Test Shoes")).toBeInTheDocument();
    expect(screen.getByText("$50.00")).toBeInTheDocument();
  });

  it("adds product to cart", async () => {
    render(<CartProvider><ProductCard product={product} /><CartStatus /></CartProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("does not allow adding an out-of-stock product", async () => {
    render(<CartProvider><ProductCard product={{ ...product, stock: 0 }} /><CartStatus /></CartProvider>);
    const button = screen.getByRole("button", { name: "Out of stock" });
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
