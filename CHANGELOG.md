# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Core type draft

- **Did:** Reviewed the student's draft of core types; no implementation code was changed.
- **Options considered:**
  - Saved-location state: `useState` with immutable updates or `useReducer`; weigh transition consistency and isolated testability. Reading: `docs/hooks.md` → Basic Hooks and Advanced Hooks.
  - Persistence: a reusable `useLocalStorage` hook or inline persistence; weigh reuse, testability, and how it composes with the reducer. Reading: `docs/hooks.md` → Custom Hooks.
  - Tests: behavior-focused RTL, direct reducer/hook tests, and `vi` fetch mocks or MSW; weigh user-visible behavior and test simplicity. Reading: `docs/README.md` → Testing.
- **Decision & justification:**
  - Chose `useReducer`; rationale refinement is still open because “used in several components” explains shared ownership, not the reducer-vs-state choice.
  - Chose `useLocalStorage`; “a hook can be tested with `renderHook`.” Its composition with the reducer remains undecided.
  - Chose behavior-focused RTL tests, direct reducer/hook tests, and `vi` mocks; “MSW is redundant” for this simple app.
- **Concepts explained:** `SavedLocation`'s required shape; the search state as a discriminated union; reducer actions should represent the per-item fetch lifecycle; local-storage writes are synchronous and do not need a loading status.
- **TODO:** Resolve reducer-specific justification and how `useLocalStorage` composes with `useReducer`; review the duplicate constants and reducer action contract in the draft.

## 2026-12-14 — Choosing persistence composition

- **Did:** Chose the `useLocalStorage` value/setter approach with `App` syncing reducer state to it.
- **Options considered:** A value/setter hook with App synchronization; a storage initializer plus write-only persistence hook; or a hook wrapping `useReducer` and persistence. Criteria: isolated `renderHook` testing, reuse for non-reducer values, first-render data, and keeping persistence reusable. Reading: `docs/hooks.md` → Custom Hooks and Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose the value/setter approach because “it is more simple variant for my task.”
- **Concepts explained:** The custom hook owns storage reads/writes; the app-level effect synchronizes reducer state with the hook's setter.
- **TODO:** Resolve reducer-specific justification; review the duplicate constants and reducer action contract in the draft.

## 2026-12-14 — Clarifying the state-tool choice

- **Did:** Clarified the reason for choosing `useReducer` for saved locations and their fetch lifecycle.
- **Options considered:** `useState` with immutable updates or `useReducer`; weigh transition consistency and isolated testability. Reading: `docs/hooks.md` → Basic Hooks and Advanced Hooks.
- **Decision & justification:** Chose `useReducer` because “each state transition (add, remove, success...) updates list of items and several fields. Reducer centralizes all this work instead of using lots of setState.”
- **Concepts explained:** A reducer centralizes related state transitions as a pure update function.
- **TODO:** Review the duplicate constants and reducer action contract in the draft.

## 2026-12-14 — Modeling reducer lifecycle actions

- **Did:** Chose specific actions for saved-location fetch lifecycle transitions rather than a generic status action plus separate payload actions.
- **Options considered:** Specific transition actions that update status and related data together, or a generic status action with separate result/error actions. Criteria: preventing impossible state combinations and testing transitions. Reading: `docs/hooks.md` → Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose specific transition actions because “this prevents impossible states (status: 'error' without an error message).”
- **Concepts explained:** Keep related status and payload changes atomic in one reducer action; timestamps and other event-time values belong in the dispatched action so the reducer remains pure.
- **TODO:** Decide whether a failed refetch should retain or clear the last successful cached weather.

## 2026-12-14 — Preserving cached weather after refetch failure

- **Did:** Chose to retain the last successful cached weather when a refetch fails, while also showing the error.
- **Options considered:** Keep cached weather alongside the error, or clear cached weather on failure. Criteria: preserve useful but potentially stale information versus avoiding display of outdated weather. Reading: `docs/TASK.md` → Feature 4 (cached weather and per-item status/error).
- **Decision & justification:** Chose to keep cached weather and show the error.
- **Concepts explained:** A failed refresh can coexist with a previously successful cached value when that behavior is deliberate.
- **TODO:** Add reducer tests for failed refetch with and without previously cached weather.

## 2026-12-14 — Fixed WeatherCard context tests

- **Did:** Consolidated the result and store-action React contexts into `src/components/contexts.ts`, updated `App` and `WeatherCard` to use that module, and corrected the `WeatherCard` test fixture to match `SearchResult`.
- **Options considered:** Keep separate App and test context modules vs share one context module. Criteria: avoid context instances not matching providers and keep imports consistent. Reading: React Testing Library context-provider testing.
- **Decision & justification:** The student chose to fix the failing `WeatherCard` provider tests first because the other tests already pass correctly.
- **Concepts explained:** React context only works when consumers and providers use the same context object; test fixtures must satisfy the production TypeScript shape.
- **TODO:** Add broader App integration coverage after the context tests pass.
