import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartProvider, useCart } from "../context/CartContext";
import CartPage from "./cart/page";

const product = {
  _id: "1",
  name: "Test Shoes",
  description: "Comfortable shoes",
  price: 50,
  category: "Shoes",
  stock: 5,
  imageUrl: "https://example.com/shoes.jpg",
};

function CartHarness() {
  const cart = useCart();
  return (
    <>
      <button type="button" onClick={() => cart.addItem(product)}>Seed cart</button>
      <CartPage />
    </>
  );
}

describe("CartPage", () => {
  it("shows empty cart message", () => {
    render(<CartProvider><CartPage /></CartProvider>);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  it("updates quantity and calculates total", async () => {
    render(<CartProvider><CartHarness /></CartProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Seed cart" }));
    await userEvent.click(screen.getByRole("button", { name: "Increase Test Shoes quantity" }));
    expect(screen.getByText("$100.00")).toBeInTheDocument();
  });

  it("removes a product", async () => {
    render(<CartProvider><CartHarness /></CartProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Seed cart" }));
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  it("clears every product and shows the empty cart state", async () => {
    const user = userEvent.setup();
    render(<CartProvider><CartHarness /></CartProvider>);
    await user.click(screen.getByRole("button", { name: "Seed cart" }));
    await user.click(screen.getByRole("button", { name: "Clear Cart" }));
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  it("clamps quantity to one and the available stock", async () => {
    const user = userEvent.setup();
    render(<CartProvider><CartHarness /></CartProvider>);
    await user.click(screen.getByRole("button", { name: "Seed cart" }));
    await user.click(screen.getByRole("button", { name: "Decrease Test Shoes quantity" }));
    expect(screen.getByLabelText("Quantity")).toHaveTextContent("1");
    for (let i = 0; i < 6; i++) {
      await user.click(screen.getByRole("button", { name: "Increase Test Shoes quantity" }));
    }
    expect(screen.getByLabelText("Quantity")).toHaveTextContent("5");
    expect(screen.getByText("$250.00")).toBeInTheDocument();
  });
});
