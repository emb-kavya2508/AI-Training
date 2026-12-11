import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckoutPage from "./checkout/page";
import { CartProvider, useCart } from "../context/CartContext";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { apiRequest } from "../lib/api";

jest.mock("../lib/api", () => ({ apiRequest: jest.fn() }));

const product = {
  _id: "product-1",
  name: "Test Shoes",
  description: "Comfortable shoes",
  price: 50,
  category: "Shoes",
  stock: 5,
  imageUrl: "https://example.com/shoes.jpg",
};

function CheckoutHarness() {
  const { addItem } = useCart();
  const { setAuth } = useAuth();
  return (
    <>
      <button onClick={() => addItem(product)}>Add product</button>
      <button onClick={() => setAuth({ id: "user-1", name: "Test", email: "test@example.com" }, "test-token")}>
        Sign in
      </button>
      <CheckoutPage />
    </>
  );
}

function renderCheckout() {
  return render(<AuthProvider><CartProvider><CheckoutHarness /></CartProvider></AuthProvider>);
}

describe("CheckoutPage", () => {
  beforeEach(() => {
    jest.mocked(apiRequest).mockReset();
  });

  it("validates an empty cart", () => {
    render(
      <AuthProvider>
        <CartProvider><CheckoutPage /></CartProvider>
      </AuthProvider>
    );
    expect(screen.getByText("Add products before checkout.")).toBeInTheDocument();
  });

  it("requires login before placing an order", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.click(screen.getByRole("button", { name: "Place Order" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Please log in before placing an order.");
    expect(apiRequest).not.toHaveBeenCalled();
    expect(screen.getByText(/Test Shoes/)).toBeInTheDocument();
  });

  it("submits an authenticated order and clears the cart on success", async () => {
    const user = userEvent.setup();
    jest.mocked(apiRequest).mockResolvedValue({ _id: "order-1" });
    renderCheckout();
    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await user.click(screen.getByRole("button", { name: "Place Order" }));
    expect(apiRequest).toHaveBeenCalledWith("/orders", {
      method: "POST",
      headers: { Authorization: "Bearer test-token" },
      body: JSON.stringify({ items: [{ productId: "product-1", quantity: 2 }] }),
    });
    expect(await screen.findByRole("status")).toHaveTextContent("Order placed successfully!");
    expect(screen.queryByText(/Test Shoes/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Place Order" })).toBeDisabled();
  });

  it("shows API errors and preserves the cart for retry", async () => {
    const user = userEvent.setup();
    jest.mocked(apiRequest).mockRejectedValue(new Error("Insufficient stock"));
    renderCheckout();
    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await user.click(screen.getByRole("button", { name: "Place Order" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Insufficient stock");
    expect(screen.getByText(/Test Shoes/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Place Order" })).toBeEnabled();
  });
});
