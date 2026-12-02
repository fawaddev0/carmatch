# Seller screens task checklist

Status: Implementation complete; remaining runtime verification is noted below.

## Task 1: Extend shared controls

Dependencies: Approval. Scope: Medium, four files.

Files: `src/components/ui/icon.tsx`, `src/components/ui/button.tsx`, `src/components/ui/spec-grid.tsx`, `src/features/design-system/component-gallery.tsx`.

- [x] Add arrowLeft/plus glyphs, primary circular IconButton with 48-unit size, and explicit grid columns.
- [x] Preserve all current defaults and add gallery previews for new capabilities.
- [ ] Verify gallery rendering, focus/pressed styling, touch targets, and existing controls.

## Checkpoint: Shared controls

- [x] Lint and typecheck pass; no existing shared-control API is broken.

## Task 2: Give requests stable identity

Dependencies: Approval. Scope: Small, two files.

Files: `src/features/requests/mock-data.ts`, `tests/seller-data.test.mjs`.

- [x] Assign explicit stable IDs to all seven existing requests and add requestById.
- [x] Keep buyer filtering/search results unchanged; unknown ID returns undefined.
- [x] Add and run focused Bun tests for ID uniqueness, lookup, and existing selectors.

## Task 3: Build protected Request details destination

Dependencies: Tasks 1–2. Scope: Medium, four files.

Files: `src/features/requests/request-details-container.tsx`, `src/features/requests/request-details-screen.tsx`, `src/app/request-details/[id].tsx`, `src/app/_layout.tsx`.

- [x] Container resolves route data and Back behavior; presentation consumes typed props only.
- [x] Show one header, eight car specifications, and fixed Send offer footer; handle unknown IDs.
- [ ] Verify valid/invalid direct entry, seller guard, absent bottom tabs, safe areas, and no-op Send offer.

## Task 4: Connect View offer without buyer regressions

Dependencies: Task 3. Scope: Medium, three files.

Files: `src/features/requests/request-list.tsx`, `src/features/home/seller-home.tsx`, `src/features/home/buyer-home.tsx`.

- [x] Make RequestList props-driven; seller callback opens the matching ID; buyer owns its feedback selection state.
- [x] Preserve seller welcome/avatar/search edits and all request card content.
- [ ] Verify multiple filtered requests, Back state restoration, and existing buyer inline feedback.

## Checkpoint: Request flow

- [x] Focused tests, lint, and typecheck pass.
- [ ] Seller Home to details and Back works; buyer and auth flows retain their behavior.

## Task 5: Build seller Offers

Dependencies: Task 1. Scope: Medium, five files including the test update.

Files: `src/features/offers/mock-data.ts`, `src/features/offers/seller-offers-container.tsx`, `src/features/offers/seller-offers-screen.tsx`, `src/app/(home)/offers.tsx`, `tests/seller-data.test.mjs`.

- [x] Container selects seller-scoped stats; initial empty records produce zero counts.
- [x] Render exact heading, Total full width, Accepted/Rejected equal width, and nothing beneath cards; no navigation header.
- [ ] Verify empty/mixed/foreign-seller/missing-identity stats with Bun tests; check seller tab and buyer placeholder at runtime.

## Task 6: Define inventory fixtures and card

Dependencies: Task 1. Scope: Small, two files.

Files: `src/features/inventory/mock-data.ts`, `src/features/inventory/inventory-car-card.tsx`.

- [x] Add two Alex-owned demo records and static references to all five supplied photos.
- [x] Keep card presentation props-only, with photo strip, title, PKR price, and labeled Edit/Delete controls.
- [ ] Verify each image loads and belongs to the right card; confirm readable titles/prices/actions at narrow widths.

## Task 7: Build seller Inventory tab

Dependencies: Task 6. Scope: Medium, three files.

Files: `src/features/inventory/seller-inventory-container.tsx`, `src/features/inventory/seller-inventory-screen.tsx`, `src/app/(home)/inventory.tsx`.

- [x] Container scopes inventory to current seller; screen displays list header with Inventory and primary plus circle.
- [x] Render only current seller's cars or an empty message; preserve buyer placeholder and omit navigation header.
- [ ] Verify Alex/Jason isolation, vertical/photo scrolling, unchanged tabs, and no-op Add/Edit/Delete behavior.

## Checkpoint: Seller tabs

- [ ] Offers and Inventory work from bottom tabs, with headings only in content.
- [x] Focused tests, lint, and typecheck pass; buyer placeholders and Account remain intact.

## Task 8: Document architecture and UI contracts

Dependencies: Tasks 3–7. Scope: Small, two files.

Files: `docs/ARCHITECTURE.md`, `docs/DESIGN-IMPLEMENTATION.md`.

- [x] Document feature modules, root-stack detail route, and container/presentation split.
- [x] Document shared control extensions, fixed footer, absent tab headers, fixture scope, and display-only actions.
- [x] Cross-check docs against final exports, actual routes, and control props.

## Task 9: Final verification and result record

Dependencies: Tasks 1–8. Scope: Small, two planning files.

Files updated with results: `plans/seller-screens/plan.md`, `plans/seller-screens/todo.md`.

- [x] Run `bun test tests/seller-data.test.mjs`, `bunx --bun expo lint`, and `bunx --bun tsc --noEmit`.
- [ ] Run the runtime matrix in plan.md, including narrow widths, large text, guards, Back, role isolation, photo binding, and no-op controls.
- [x] Record passed checks, any baseline failures or unavailable native verification, and actual file changes; preserve unrelated working changes.

## Checkpoint: Complete

- [ ] All acceptance criteria pass; no unapproved scope changes, file deletions, asset edits, or dependencies.
- [x] Presentation components do not fetch data or import session/router/fixture arrays.
- [x] Final diff and docs match the approved plan; report remaining limitations accurately.

Web preview verified Alex Home to request details and Back, zero offer stats, and both inventory cards with five image elements. Full responsive, role, direct-entry, accessibility, and native-device runtime checks remain unverified.

The user later requested removal of all tests; the seller data test file was removed. Earlier test checkpoints refer to checks run before removal.
