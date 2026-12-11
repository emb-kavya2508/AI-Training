# Agent Plan

## Inspection

1. Inspect the cart context to identify existing clear-cart behavior.
2. Inspect the cart page and existing cart tests.
3. Inspect the shared stylesheet for existing button patterns.

## Approved implementation plan

1. Import `clearCart` from `useCart` in the cart page.
2. Add a secondary "Clear Cart" button to the order summary.
3. Connect the button to the existing context function.
4. Add a cart-page test that seeds the cart and clears it.
5. Add minimal secondary-button styling.
6. Run frontend tests, TypeScript validation, and the Next.js build.

## Approval record

- Plan approved because it is limited to one frontend behavior.
- The plan does not change the backend or add dependencies.
- The plan reuses an existing context function instead of duplicating state logic.
- Plan rejected elements: none.
