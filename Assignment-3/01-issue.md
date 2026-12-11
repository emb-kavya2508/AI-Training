# Issue: Add Clear Cart Action

## Goal

Allow a customer to clear all products from the cart with one action.

## Non-goals

- No backend or database changes
- No authentication changes
- No checkout API changes
- No new dependency or external service
- No redesign of the cart page

## Constraints

- Reuse the existing `clearCart` function in `CartContext`.
- Keep changes within the cart page, cart styles, and cart tests.
- Preserve quantity controls, remove behavior, totals, and checkout behavior.
- Make the new action visible only when the cart contains items.
- Add a focused automated test.

## Acceptance criteria

- A "Clear Cart" button appears when one or more items are in the cart.
- Selecting the button removes every cart item.
- The cart total and item state return to empty values.
- The existing "Your cart is empty" state appears.
- Existing cart, checkout, and product tests continue to pass.
- TypeScript validation and the Next.js production build pass.
