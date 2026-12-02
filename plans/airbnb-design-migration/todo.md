# Airbnb design migration implementation checklist

Status: Implemented; required lint and typecheck passed using the installed local CLIs and bundled Node because Bun is unavailable. Light mode only; remove dark appearance and do not introduce a dark palette, toggle, or system-following mode. Follow `plan.md` for exact values, mappings, preservation rules, and deletion conditions.

## Phase 1: Retire BMW references and structure

- [x] **1. Establish the migration baseline.** Preserve the user-edited `DESIGN.md`, record the working-tree state, confirm Expo major version, and read the matching documentation before API changes. Acceptance: source precedence and preserved behavior are explicit. Dependency: approval. Files: `DESIGN.md`, `package.json`, migration documents.
- [x] **2. Move action, icon, text, and layout modules.** Move `button.tsx`, `icon.tsx`, `text.tsx`, and `layout.tsx` from `ui/bmw/` into `ui/`. Acceptance: these modules have neutral locations with intact relative imports. Dependency: 1.
- [x] **3. Move form, screen, and feedback modules.** Move `input.tsx`, `screen.tsx`, and `feedback.tsx`. Acceptance: component contracts remain available at neutral paths. Dependency: 2.
- [x] **4. Move choice modules and browser variants.** Move `radio.tsx`, `radio.web.tsx`, `select.tsx`, and `select.web.tsx`. Acceptance: platform filename resolution remains intact. Dependency: 3.
- [x] **5. Move data-display modules.** Move `table.tsx`, `table.web.tsx`, and `spec-grid.tsx`. Acceptance: relative exports and browser table resolution remain intact. Dependency: 4.
- [x] **6. Update authentication/onboarding imports.** Replace old module paths in login, signup, role, and contact-details routes. Acceptance: none of these four screens imports `ui/bmw`. Dependency: 2–5.
- [x] **7. Update feature/gallery imports.** Replace old paths in buyer home, seller home, placeholder screen, request list, and component gallery. Acceptance: zero application consumers of the old namespace. Dependency: 6.
- [x] **8. Retire active BMW instructions.** Update `AGENTS.md` and `docs/DESIGN-IMPLEMENTATION.md`; fix the nonexistent guide link; record replacement values and planned removals. Acceptance: active design instructions point to the root Airbnb guide and neutral UI path. Dependency: 1.

Checkpoint: all fourteen component moves are accounted for, all import consumers use neutral paths, and active documentation names the new source. Do not leave migration shims.

## Phase 2: Install the Airbnb foundation

- [x] **9. Replace palette and geometry.** Update `design-tokens.ts` with the complete guide palette, spacing, radii, semantic metrics, elevation, and breakpoints. Acceptance: exact source values exist; old exports are scheduled for removal after their consumers migrate. Dependency: 8.
- [x] **10. Replace typography and document fallback.** Update all eighteen type variants and line heights; remove BMW commentary; retain system font fallback; record absent Cereal/Circular assets. Acceptance: the table in `plan.md` is fully represented, including sentence case and weight 400 body text. Dependency: 9. Files: `typography.ts`, implementation guide.
- [x] **11. Compose the actual light theme.** Replace the unused theme object with the typed composition used by app/navigation appearance. Acceptance: one source of theme values, no duplicate dark palette or unused theme wrapper. Dependency: 9–10. File: `theme.ts`.
- [x] **12. Update app appearance.** Apply white stack background, dark status foreground, light app appearance, white splash/adaptive colors, and conditional light-compatible assets. Remove any dark appearance overrides or switching logic. Acceptance: configured native surfaces remain light regardless of device appearance; route guards remain intact. Dependency: 11. Files: root layout, `app.json`, conditionally splash/adaptive background images.

Checkpoint: the new foundation is complete. Intermediate visual mismatches remain confined to the migration branch until all consumers below are converted.

## Phase 3: Update existing UI components and consumers

- [x] **13. Migrate text and base surfaces.** Update `text.tsx` and `layout.tsx`. Acceptance: sentence-case ink headings, new type variants, deliberate Stack spacing, rounded white cards, and light dividers. Dependency: 9–10.
- [x] **14. Migrate actions and icons.** Update `button.tsx` and `icon.tsx`. Acceptance: primary/secondary/tertiary/pill states, new button type, semantic icon colors, circle controls, visible focus, and retained busy/disabled behavior. Dependency: 13.
- [x] **15. Migrate fields and form container.** Update `input.tsx` and `screen.tsx`. Acceptance: rounded 56px fields, sentence-case labels, error/focus/disabled treatments, aligned slots, scrollable light forms. Dependency: 13–14.
- [x] **16. Migrate native/browser radios.** Update `radio.tsx` and `radio.web.tsx`. Acceptance: matched light/selected/disabled styling and preserved controlled radio semantics. Dependency: 13–15.
- [x] **17. Migrate native/browser selects.** Update `select.tsx` and `select.web.tsx`. Acceptance: matched field dimensions, ink content, explicit errors/focus, 50% backdrop, rounded white native sheet, preserved dismissal and selection behavior. Dependency: 15.
- [x] **18. Migrate feedback.** Update `feedback.tsx`. Acceptance: visible primary spinner/progress, neutral skeletons, rounded tracks, and retained accessible progress values. Dependency: 9, 13.
- [x] **19. Migrate tables/specifications.** Update `table.tsx`, `table.web.tsx`, and `spec-grid.tsx`. Acceptance: new header/body type, sentence-case labels, light borders/surfaces, documented responsive boundaries, preserved data semantics. Dependency: 13.
- [x] **20. Migrate authentication screens.** Update login and signup. Acceptance: new imports, foregrounds, spacing, action variants, fields, and password controls with existing behavior retained. Dependency: 14–15.
- [x] **21. Migrate onboarding screens.** Update role and contact details. Acceptance: new choices/progress/errors/actions, aligned phone/code controls, and preserved draft/location/normalization behavior. Dependency: 15–18.
- [x] **22. Migrate request cards.** Update `request-list.tsx`. Acceptance: rounded outlined cards, neutral status, soft budget block, updated typography, primary offer action, no orange or old elevated-surface override. Dependency: 13–14.
- [x] **23. Migrate seller home.** Update `seller-home.tsx`. Acceptance: gradient/imports removed, light header, pill search, rounded brand tiles, ink icons, preserved filtering and all vehicle makes. Dependency: 15, 22.
- [x] **24. Migrate buyer home and placeholders.** Update `buyer-home.tsx` and `placeholder-screen.tsx`. Acceptance: updated type/spacing/surfaces, retained buyer filtering and destination copy, no duplicate bottom inset. Dependency: 22.
- [x] **25. Migrate bottom tabs.** Update home layout and shared icon module if glyphs move. Acceptance: white navigation, Rausch active/muted inactive states, 13px labels, non-color selected cue, same four destinations and hidden redirects. Dependency: 11, 14, 24.
- [x] **26. Replace the development gallery.** Update component gallery. Acceptance: all implemented variants and adaptations are represented using CarMatch content and honest font-fallback information. Dependency: 13–25. Preserve the existing protected route.

Checkpoint: shared components, three platform variants, all current screen surfaces, and bottom tabs use the same light theme. No feature expansion is introduced.

## Phase 4: Complete removals and documentation

- [x] **27. Delete obsolete exports and old directory.** Remove all retired palette/type/metric exports and old action variants; remove empty `ui/bmw/`. Acceptance: no consumer or compatibility alias remains. Dependency: 13–26. Files: constants modules and action module; old directory.
- [x] **28. Remove unused font assets.** Confirm no code/config references Manrope, then remove its three fonts and license; remove an empty font directory. Acceptance: no unused substitute font is bundled or documented as active. Dependency: 10.
- [x] **29. Archive BMW implementation records.** Move the old plan/checklist to `plans/archive/bmw-design-system/`; add superseded notices without rewriting history or falsely completing old tasks. Acceptance: old visual direction cannot be mistaken for current requirements. Dependency: 8.
- [x] **30. Mark other old visual plans superseded.** Update status notes in auth-onboarding plan/checklist, bottom-navigation plan, and mock-accounts plan. Acceptance: Manrope/orange/BMW instructions are historical, with links to this migration; behavior requirements remain available. Dependency: 29.
- [x] **31. Finalize architecture and usage documentation.** Update `docs/ARCHITECTURE.md`, `docs/DESIGN-IMPLEMENTATION.md`, `AGENTS.md`, and the README design entry. Acceptance: documented paths, tokens, variants, source precedence, platform adaptations, fallback status, and gallery instructions match the implementation. Dependency: 27–30.
- [x] **32. Complete static checks and removal inventory.** Run required lint and TypeScript checks; review the full changed-file inventory and reference search against the exceptions in `plan.md`. Acceptance: zero active BMW design-system imports/instructions, zero retired export consumers, no unaccounted deletions, and no overwritten user work. Dependency: 31.

Final deliverable: one CarMatch UI library driven by the Airbnb reference, a consistent light application, current documentation, and an explicit record of any font/asset limitation.

## Implementation notes

- Cereal and Circular are unavailable; native and web use system fallbacks.
- The white splash mark was recolored ink for legibility. The adaptive background image was removed from configuration because it overrides the white background; other icon assets remain unchanged.
- The existing user-edited root `DESIGN.md` was preserved.
