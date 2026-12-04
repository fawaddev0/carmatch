# Seller screens implementation plan

Status: Implemented. The user requested implementation of this plan.

## Scope and confirmed behavior

Add Request details, replace the seller Offers placeholder, and replace the seller Inventory placeholder. Use container/presentation architecture for all three new screens. Keep routes thin and implementation outside `src/app/`.

- Request details opens from the seller's existing **View offer** button. It has a back button, the exact title **Request details**, car details in the shared specification grid, and a fixed **Send offer** button.
- Offers remains accessible through the existing bottom tab. Its content heading is **Your sent offers**. **Total** fills the first row; **Accepted** and **Rejected** share the second row equally. Nothing appears below these cards.
- Inventory remains accessible through the existing bottom tab. Its content heading is **Inventory**, beside a circular primary plus button. Each inventory car shows its images, title, price, **Edit**, and **Delete**.
- Confirmed by the user: Send offer, Edit, and Delete are display-only for this phase. The plus button also does nothing. No form, dialog, navigation, record mutation, notification, or success message is attached to these controls.
- Bottom-tab screens have no navigation header or back button. Their requested headings are ordinary page content.

## Existing implementation and constraints

- `package.json` uses Expo `~58.1.0`, Expo Router `~58.0.33`, and an existing `expo-image` dependency. `bun.lock` is present.
- `src/app/(home)/_layout.tsx` already defines Home, Offers, Inventory, and Account tabs with `headerShown: false`. Reuse this configuration.
- Offers and Inventory currently render `PlaceholderScreen` for both roles. Preserve those placeholders for buyers; implement the requested seller behavior only.
- Both buyer and seller home screens use `src/features/requests/request-list.tsx`. Its current View offer behavior selects a card and displays “Offer details are not available yet.” Seller navigation must replace that behavior without breaking the buyer experience.
- `BuyerRequest` currently has no stable ID. Add IDs before introducing a detail URL; do not identify requests by array position or serialize whole records into route parameters.
- Data currently comes from local fixtures; there is no backend integration to extend. Containers will read and select fixture data. Do not invent HTTP endpoints, simulated fetching delays, persistence, or new data libraries.
- `SpecGrid` currently derives column count from window width, including one column on mobile. Add an explicit column override for the requested compact grid while keeping its existing default behavior.
- `IconButton` currently has only a neutral surface and 32/40-unit visible sizes. Extend it additively for the primary circular inventory action.
- Existing working changes in `src/features/home/seller-home.tsx`, `docs/ARCHITECTURE.md`, `assets/images/mock-avatar.webp`, and `assets/inventory/` belong to the user. Preserve them, including the architecture document's newly added no-header rule for bottom-tab screens.

## Proposed defaults included in this approval

1. Request details is a root-stack destination at `/request-details/[id]`, outside the tab navigator. Bottom tabs are hidden while viewing details. Returning restores seller Home and its search state.
2. Build a custom header in the presentation component using shared typography and icon controls. Keep the root navigator's native header hidden, avoiding duplicate headers.
3. Show Make, Model, Variant, Year, Transmission, Fuel type, Color, and Maximum budget in the specification grid. Title the car with make/model/variant. Do not invent missing mileage, engine size, condition, or location. Buyer ID, urgency, and posting time are request metadata, not car specifications.
4. Use two specification columns within the bounded detail content. Let long values and scaled text wrap; do not truncate specifications.
5. Begin Offers at Total 0, Accepted 0, Rejected 0 because no sent-offer records exist. Counts derive from seller-scoped records; pending offers count toward Total if records are added later.
6. Seed two demo inventory cars for the existing `alex` seller: Toyota Corolla and Honda Civic. Use clearly fictional titles/model years and PKR prices consistent with the app's current fixtures. Other sellers initially have an empty inventory. This ownership assignment is a proposed demo-data default, not a claim that existing inventory records were found.
7. Show all images for each inventory car in a simple horizontal, swipeable photo strip. Keep one vertically scrolling list of car cards. No fullscreen gallery, auto-play, image upload, or gallery library.
8. Empty inventory displays a short message. Offers deliberately displays no empty-state message beneath its stats.

## Architecture and data flow

Each new feature follows this boundary:

```text
Expo Router route
  -> feature container
     -> session/route parameters + local data selector
     -> presentation props
        -> screen presentation
           -> shared UI controls / inventory card presentation
```

Containers own session access, seller filtering, route validation, record lookup, stat calculation, and navigation callbacks. Presentation components receive typed records/view values and callbacks. They never import the session hook, router, or fixture arrays, and never fetch or mutate data. Local interaction state for swiping images is presentation behavior; no business state belongs there.

Use synchronous fixture selectors now. Future fetching can replace those reads inside containers without changing presentation contracts. Keep TypeScript strict; add no `any`, suppressions, dependency changes, or unrelated architecture refactors.

## Complete file change manifest

Paths below are relative to the repository root. These are all planned implementation and documentation files. No file moves or file deletions are planned.

### Planning artifacts — created during this planning task

1. **ADD `plans/seller-screens/plan.md`** — this complete scope, file manifest, implementation sequence, defaults, risks, and verification plan. Update it after implementation with actual outcomes and any approved changes.
2. **ADD `plans/seller-screens/todo.md`** — ordered task checklist, dependencies, acceptance criteria, verification, and completion checkpoints. Update checked items as implementation progresses.

### Shared UI extensions

3. **UPDATE `src/components/ui/icon.tsx`**
   - Add `arrowLeft` and `plus` to `IconName` and their SVG paths.
   - Preserve existing eye, eyeOff, search, and close rendering.
   - Preserve configurable size/color and decorative icon accessibility behavior.
4. **UPDATE `src/components/ui/button.tsx`**
   - Extend `IconButton` with a neutral/default versus primary variant and a 48-unit visible size.
   - Primary uses `colors.primary`, pressed `colors.primaryActive`, white foreground supplied to the child icon, and `radii.full`.
   - Keep existing neutral defaults, 32/40 sizes, focus treatment, prop forwarding, and the minimum 48-unit touch target.
   - Use the primary 48-unit circle for Inventory's plus control. Existing text `Button` behavior is unchanged.
5. **UPDATE `src/components/ui/spec-grid.tsx`**
   - Add an optional typed `columns` override, supporting the grid's existing column counts: 1, 2, or 4.
   - Apply the override only to the ordinary wrapping grid. Preserve current responsive defaults and horizontal mode.
   - Request details supplies `columns={2}`; existing callers retain their layout.
6. **UPDATE `src/features/design-system/component-gallery.tsx`**
   - Add previews of primary circular IconButton, arrow/plus icons where appropriate, and an explicit two-column SpecGrid.
   - Keep current gallery sections and controls. Use it to check default controls alongside the extensions.

### Request details and seller entry point

7. **UPDATE `src/features/requests/mock-data.ts`**
   - Add required `id: string` to `BuyerRequest` and an explicit unique, stable ID to each of the seven current records.
   - Preserve all existing record values, buyer filtering, and seller search behavior.
   - Add a typed `requestById` lookup returning a matching request or `undefined`.
8. **UPDATE `src/features/requests/request-list.tsx`**
   - Remove its local `selectedRequest` state and `useState` import.
   - Accept a required `onViewOffer(request)` callback and optional `feedbackRequestId` for the existing buyer-only inline message.
   - Call the callback from View offer; use stable `request.id` keys.
   - Render the existing inline message only when its ID matches `feedbackRequestId`. Presentation owns no selection/navigation state.
   - Preserve the card's budget, fields, status, date, empty message, and styling.
9. **UPDATE `src/features/home/seller-home.tsx`**
   - Supply RequestList's callback to push `/request-details/[id]` with the selected request's ID using `router` from `expo-router`.
   - Remove the seller's old inline-message behavior through this callback wiring.
   - Preserve current welcome/name/avatar edits, search placeholder and styling, brand grid, filtering, spacing, and scroll structure.
10. **UPDATE `src/features/home/buyer-home.tsx`**
    - Move the existing card-selection state here, storing the selected request ID.
    - Supply RequestList's callback and `feedbackRequestId` so buyer View offer continues displaying its existing message.
    - Preserve buyer-scoped request data, heading, styling, and navigation behavior.
11. **ADD `src/features/requests/request-details-container.tsx`**
    - Read and validate the dynamic ID using `useLocalSearchParams` from `expo-router`.
    - Resolve the selected request and construct the presentation values for every available car specification, including formatted PKR budget.
    - Supply Back callback: `router.back()` when history exists; otherwise replace with `/home` for a direct entry.
    - Supply a safe missing-record state for an unknown or invalid ID.
    - Supply no-op Send offer behavior; never create an offer or change stats.
12. **ADD `src/features/requests/request-details-screen.tsx`**
    - Export the typed, props-only RequestDetailsScreen.
    - Layout: safe-area screen, header row outside the scroll area, flexible scrolling car content, fixed footer outside the scroll area.
    - Header has accessible Back icon button and exact title Request details.
    - Valid record shows car title and shared SpecGrid containing all eight specified values.
    - Footer has a full-width primary Send offer button. Its bottom inset is respected and scrolling content cannot sit underneath it.
    - Missing record shows Request not found with Back available and no Send offer control.
13. **ADD `src/app/request-details/[id].tsx`**
    - Add only a thin default export for RequestDetailsContainer.
    - Keep business logic, data, styles, and helper components out of the route file.
14. **UPDATE `src/app/_layout.tsx`**
    - Register `request-details/[id]` in the existing signed-in, onboarding-complete protected stack, with an additional seller-role guard.
    - Keep the root `headerShown: false`; the presentation supplies the detail header.
    - Preserve all auth, onboarding, dev gallery, and home route guards and font loading.

### Seller Offers

15. **ADD `src/features/offers/mock-data.ts`**
    - Define a minimal typed SellerOffer with ID, seller ID, and pending/accepted/rejected status.
    - Start the sent-offer fixture array empty.
    - Export a pure seller-scoped stats selector returning total, accepted, and rejected counts. Missing identity returns zero counts.
16. **ADD `src/features/offers/seller-offers-container.tsx`**
    - Read the session; preserve the existing Offers placeholder for buyer role.
    - For sellers, select only the current seller's offer stats and pass numeric values to SellerOffersScreen.
    - Keep data lookup and aggregation out of the presentation.
17. **ADD `src/features/offers/seller-offers-screen.tsx`**
    - Export typed props-only SellerOffersScreen.
    - Render Your sent offers as a content heading, followed by three stat cards.
    - Total takes 100% of the content width. Accepted/Rejected use equal `flex: 1` widths on the next row; account for the row gap rather than assigning two overflowing literal 50% widths.
    - Keep headings, counts, and labels readable with font scaling. Render nothing below the stats.
    - Use top/side safe areas; let the existing tab navigator handle the bottom bar and its inset.
18. **UPDATE `src/app/(home)/offers.tsx`**
    - Replace its direct PlaceholderScreen import/render with a thin export of SellerOffersContainer.
    - Preserve `/offers`, its tab label, and its tab position.

### Seller Inventory

19. **ADD `src/features/inventory/mock-data.ts`**
    - Define InventoryCar with ID, seller ID, title, numeric price, and typed local image sources.
    - Seed two Alex-owned demo cars; export an identity-scoped lookup that returns no other seller's records.
    - Bind images with explicit static `require` calls suitable for Metro. Do not generate asset paths at runtime.
    - Toyota photo order: `assets/inventory/car-1/car1.jpeg`, `assets/inventory/car-1/car2.jpg`, `assets/inventory/car-1/car3.jpeg`.
    - Honda photo order: `assets/inventory/car-2/car4.jpeg`, `assets/inventory/car-2/car5.jpeg`.
    - Keep all five image files unchanged. Do not replace them with remote images.
20. **ADD `src/features/inventory/seller-inventory-container.tsx`**
    - Read the session; preserve the Inventory placeholder for buyer role.
    - For sellers, select their inventory and pass items and display-only callbacks to SellerInventoryScreen.
    - Keep Add, Edit, and Delete as no-ops. Do not remove cars locally, persist changes, or navigate.
21. **ADD `src/features/inventory/seller-inventory-screen.tsx`**
    - Export typed props-only SellerInventoryScreen.
    - Render a bounded vertical FlatList, with Inventory and the primary circular plus button in its list header.
    - Render InventoryCarCard for each item, using stable IDs and appropriate content padding.
    - Provide a short empty-inventory message for no records.
    - No navigation header, back button, floating toolbar, or extra footer action.
22. **ADD `src/features/inventory/inventory-car-card.tsx`**
    - Export a props-only card accepting a car and Edit/Delete callbacks.
    - Render a horizontal strip of that car's photos using existing `expo-image`, bounded dimensions/aspect ratio, cover fit, and descriptive accessible labels.
    - Below photos, show full title, formatted PKR price, and visible text Edit/Delete buttons using shared Button variants.
    - Give action buttons car-specific accessible names. Allow text/actions to wrap on narrow devices and under font scaling.
    - Use a photo-led flat card with the design system's 14-unit corners. No extra shadows, status badges, or metadata.
23. **UPDATE `src/app/(home)/inventory.tsx`**
    - Replace its direct PlaceholderScreen import/render with a thin export of SellerInventoryContainer.
    - Preserve `/inventory`, its tab label, and its tab position.

### Focused verification and documentation

24. **ADD `tests/seller-data.test.mjs`**
    - Use Bun's built-in test runner to import the pure request/offer TypeScript selectors without adding Jest, Expo testing packages, or Bun TypeScript globals to the app.
    - Verify request IDs are unique and lookup returns the correct record; unknown IDs return undefined; existing buyer/search selectors still work.
    - Verify zero stats, mixed pending/accepted/rejected records, seller isolation, and missing seller identity. Make the stats selector accept records as an input for direct tests rather than changing global fixtures.
    - Do not import image-bearing inventory fixtures into the raw Bun runner, which does not run Metro's static asset transform. Verify inventory scoping and all image bindings in the running app.
25. **UPDATE `docs/ARCHITECTURE.md`**
    - Document the detail route outside tabs and the new offers/inventory feature modules.
    - Record the new screens' container/presentation boundary and the current fixture-data limitation.
26. **UPDATE `docs/DESIGN-IMPLEMENTATION.md`**
    - Document primary circular IconButton, explicit SpecGrid columns, the fixed detail footer, and content headings without navigation headers in bottom tabs.
    - State display-only button scope and retained token/font behavior.

## Explicit removals and unchanged files

No whole files, assets, routes, or dependencies are deleted or moved. Code removed during implementation is limited to:

- `src/features/requests/request-list.tsx`: local selection state/import and its self-managed button handler. The buyer message remains driven by props; the seller uses navigation.
- `src/app/(home)/offers.tsx`: direct PlaceholderScreen import/render, replaced with the container entry point. Buyer placeholder behavior moves into that container.
- `src/app/(home)/inventory.tsx`: direct PlaceholderScreen import/render, replaced with the container entry point. Buyer placeholder behavior moves into that container.

In particular, leave `src/app/(home)/_layout.tsx`, Account, buyer/seller legacy redirects, `src/features/home/placeholder-screen.tsx`, auth/session modules, `DESIGN.md`, design token values, `package.json`, `bun.lock`, `app.json`, native directories, and existing plans unchanged. The existing tab layout already meets the no-header rule. Shared component defaults must remain compatible with existing callers.

## Design requirements

- Follow named entries in `DESIGN.md` and current implementation guidance in `docs/DESIGN-IMPLEMENTATION.md`.
- Use shared `Heading`, `Text`, `Button`, `IconButton`, `Icon`, `Card`, `Stack`, and `SpecGrid` where applicable.
- Canvas white; ink `#222222`; body `#3f3f3f`; muted `#6a6a6a`; primary `#ff385c`; primary pressed `#e00b41`; hairlines `#dddddd`.
- Reuse the existing Figtree typography system. Page content headings use `displayMd`; detail header uses `displaySm`; labels and actions use named shared variants.
- Use spacing tokens 8/12/16/24/32 as appropriate; content has 24-unit gutters and the existing home content cap of 488. Use 14-unit card radii, 8-unit text button radii, and full radius for circles.
- Plus is a 48-unit primary circle with a white plus glyph. Back uses the neutral shared circular control. All interactive targets remain at least 48 units.
- Flat stat cards and inventory surfaces; do not introduce success green, new rejection colors, gradients, new fonts, or new elevation tiers.
- Avoid absolute footer overlays: give scrolling detail content `flex: 1` and place the footer as its sibling. Safe-area padding keeps Send offer above the home indicator.
- Preserve screen-reader headings, button labels, decorative icon semantics, keyboard focus on web, readable wrapping, and font scaling.

## Ordered implementation slices

The detailed task checklist lives in `todo.md`. This plan is the authoritative file manifest.

1. Extend icon, IconButton, and SpecGrid APIs; preview extensions in the gallery.
2. Add stable request IDs and pure lookup; start focused selector tests.
3. Add request detail container, presentation, route, and protected root-stack registration.
4. Wire seller View offer and preserve buyer inline feedback through the shared presentation contract.
5. Add seller offer data, container, presentation, and route replacement; extend selector tests.
6. Add inventory fixtures and card, then container, list screen, and route replacement.
7. Verify flows and shared defaults, update architecture/design docs, and complete checks.

Dependencies are sequential at shared API boundaries. Each slice must leave existing routes working. Checkpoints after the shared controls, request flow, and remaining seller tabs catch regressions before completion.

## Verification plan

Planning baseline checked before implementation: TypeScript passes. Expo lint exits successfully with zero errors and two existing `import/no-duplicates` warnings in `src/app/(home)/_layout.tsx` for `react-native-svg`. Keep that unrelated file unchanged. `git diff --check` also passes. These are baseline checks, not evidence that the proposed screens have been implemented or verified.

Required commands after implementation, using the repository's Bun toolchain:

```bash
bun test tests/seller-data.test.mjs
bunx --bun expo lint
bunx --bun tsc --noEmit
```

In this environment Bun is available at `/home/fawad/.bun/bin/bun` and bunx at `/home/fawad/.bun/bin/bunx`; use these absolute paths if they remain outside PATH. Use `bunx --bun expo start --web` for web preview. Do not add or upgrade dependencies for this work.

Runtime checks:

- Alex seller: search requests, tap View offer on multiple different results, confirm matching details, then Back. Search/scroll state and tab selection should survive.
- Direct detail URL: valid ID shows the matching car; unknown ID shows the missing state; Back falls back to Home when no history exists.
- Buyer, signed-out, and onboarding-incomplete sessions cannot access seller details. Existing auth/onboarding redirects remain correct.
- Detail header appears exactly once. Bottom tabs do not appear on details. Send offer stays visible while content scrolls and never overlaps the last specification.
- Offers displays exact heading and labels, zero initial counts, one full-width Total card, equal Accepted/Rejected cards, and blank space below.
- Inventory shows Alex's two sample cars and all three Toyota/two Honda photos in the correct cards. Jason's empty inventory confirms seller isolation.
- Plus, Send offer, Edit, and Delete produce no navigation, mutation, dialogs, messages, or offer count changes.
- Buyer Home keeps its current View offer feedback. Buyer Offers and Inventory retain their current placeholders. Account and other tabs still work.
- Check at roughly 320, 390, and 744 logical pixels, plus large text. Confirm long specs, titles, prices, card actions, and stats fit without horizontal page overflow.
- Check design-system gallery default icon buttons/grids alongside new variants, including pressed/focus styling.
- Verify iOS and Android safe areas, hardware/system Back, and photo scrolling if native runtimes are available. Report any unavailable native verification explicitly.

## Risks and mitigations

- **Shared RequestList regression:** update both callers together and keep buyer feedback in its existing feature boundary.
- **Detail route accidentally becoming a tab:** place it outside `(home)` and register it only in the protected root stack.
- **Duplicate headers:** retain global native-header suppression and render the custom header only in detail presentation.
- **Wrong record after filtering:** route by explicit stable ID and perform lookup in the container.
- **Mixed seller inventory or counts:** filter by session identity; missing IDs yield empty/zero data, never all records.
- **Incorrect image assumptions:** supplied photos were inspected for Toyota/Honda grouping; model years/prices remain labeled demo fixture choices. Static requires preserve file extensions exactly.
- **Footer or grid clipping:** bounded scroll region, safe-area footer, two-column override, wrapping values, narrow-width and large-text checks.
- **Expanding scope through mock actions:** all four requested action types remain no-ops; no backend, editor, submission flow, or deletion is introduced.

## Documentation checked

Local sources: `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`, `DESIGN.md`, `docs/DESIGN-IMPLEMENTATION.md`, current routes/components/session fixtures, and existing bottom-navigation plan.

Official Expo sources checked for the installed major version and routing decisions:

- [Expo SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/)
- [Expo documentation index](https://docs.expo.dev/llms.txt)
- [SDK 58 Router](https://docs.expo.dev/versions/v58.0.0/sdk/router.md)
- [Stack navigation](https://docs.expo.dev/router/advanced/stack.md)
- [Navigation and dynamic parameters](https://docs.expo.dev/router/basics/navigation.md)
- [Protected routes](https://docs.expo.dev/router/advanced/protected.md)
- [SDK 58 Image](https://docs.expo.dev/versions/v58.0.0/sdk/image.md)
- [SDK 58 safe-area context](https://docs.expo.dev/versions/v58.0.0/sdk/safe-area-context.md)

## Approval gate

The user requested a detailed plan, and `AGENTS.md` says: “Get my approval on the plan before implementing.” Only this plan and its task checklist are created now. Application implementation starts after approval of this concrete plan, including its proposed defaults.

## Implementation results

Implemented the planned shared controls, request details, seller Offers and Inventory, fixture selectors, tests, and documentation. Bun selector tests, Expo lint, TypeScript, and `git diff --check` pass. Lint retains the two baseline duplicate-import warnings in the tab layout. Web preview confirmed seller Home to request details and Back, zero offer counts, and both inventory cards with five image elements. Native device checks, the full responsive and accessibility matrix, and all role and direct-entry runtime cases were not verified in this environment.

## Follow-up

The user requested removal of all tests. The seller data test file was removed. Earlier test results above describe checks run before that removal.
