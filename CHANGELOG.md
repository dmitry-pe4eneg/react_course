# Decision log — Mini-shop (Task 3)

## 2026-12-26 — Choosing the state library

- **Did:** Chose Zustand for the project; implementation has not started.
- **Options considered:** Redux Toolkit and Zustand; compared setup and structure, selective subscriptions, updates and immutability, DevTools and persistence, store testing, and the Task 4 query-library pairing. Read `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Chose Zustand because setup is simpler, the project is solo so strict rules are unnecessary, it supports saving state to `localStorage`, and “I like Deutch!”
- **Concepts explained:** Both libraries support selective subscriptions; Redux Toolkit is the modern Redux approach; both have persistence support.
- **TODO:** Decide store shape and persistence implementation when those steps are reached.

## 2026-12-26 — Choosing the cart state shape

- **Did:** Chose to store cart entries as `{ productId, quantity }` and calculate total amount and item count from the cart when it changes.
- **Options considered:** Considered how to represent cart items, where product data belongs, and whether totals/count should be derived; pointed to `docs/state-management.md` → the Zustand guide.
- **Decision & justification:** Chose `{ productId, quantity }` and derived totals/count. “Storing only product IDs and quantity will protect against problems of discrepancy when changing data on the server (price change, product removed from sales).” For a product removed from the server, chose to remove it from the cart and show an alert, because “a more correct way” is to handle the removal and notify the user. Product data will be a local JSON file for this task because the task allows it; in a real project, the student would use TanStack Query.
- **Concepts explained:** Totals and item count can be derived from cart data rather than stored as duplicate state; ID-based cart entries need to be matched with product data when displaying the cart.
- **TODO:** Choose the persistence implementation; the unavailable-product behavior will need server-backed data to exercise.

## 2026-12-28 — Choosing Context for theme and Zustand for cart

- **Did:** Recorded the rationale for keeping theme state in React Context and cart state in Zustand.
- **Options considered:** React Context or a store for theme/cart; considered update frequency, number of consumers, and selective re-renders. Read `docs/context-api.md` → _Understanding Context API_ and `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Theme uses Context because it changes rarely and affects the whole app, so partial re-renders are unnecessary; the cart uses Zustand because it updates frequently, is used in multiple components, and needs selective re-renders.
- **Concepts explained:** Context updates re-render consumers; Zustand supports selective subscriptions.
- **TODO:** Implement the theme provider and cart store in later steps.

## 2026-12-28 — Choosing Zustand persistence middleware

- **Did:** Chose Zustand persistence middleware for saving cart contents across reloads; implementation has not started.
- **Options considered:** Zustand persistence middleware/store subscription or a custom hook syncing to `localStorage`; weighed where synchronization lives, rehydration on load, and testability. Read `docs/state-management.md` → the Zustand guide.
- **Decision & justification:** Chose middleware because “this functionality is built into Zustand and no additional code needs to be developed.”
- **Concepts explained:** The middleware avoids writing custom synchronization logic, but still needs to be configured in the store.
- **TODO:** Configure persistence and verify cart rehydration on reload.
