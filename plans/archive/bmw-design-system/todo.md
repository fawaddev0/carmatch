> Visual requirements superseded by [Airbnb design migration](../../airbnb-design-migration/plan.md). This record remains historical; behavior requirements remain relevant.

# BMW design system implementation tasks

Status: Core migration implemented. Native runtime inspection, full responsive inspection, and licensed BMW fonts remain outstanding. The user requested no tests.
Plan: [plan.md](./plan.md)

For every task, run lint and typecheck; record baseline failures separately until removed. Do not write or run tests; use lint, typecheck, and UI inspection. File lists are approximate and exclude already established test fixtures. Split any batch exceeding five production files before implementation.

## Milestone 1: Components first

### 1. Encode tokens and design decisions — small

- [x] Create immutable guide tokens with source references; record conflicting guide entries and derived state rules without editing `DESIGN.md`.
- [x] Verify all colors, typography, spacing, radii, and component metrics against source, including the 32-point button inset.

Dependencies: Approval. Files: `src/constants/design-tokens.ts`, `docs/DESIGN-SYSTEM.md`.

### 2. Establish fonts and typography — medium

- [ ] Map 300/400/700 font styles and every typography variant; record BMW asset readiness and explicit fallback status.
- [ ] Verify font-family loading, native line heights, uppercase display, tracking, and large-text wrapping; do not claim exact typography with fallback fonts.

Dependencies: 1, font decision for exact typography. Files: `src/constants/typography.ts`, `src/components/ui/bmw/text.tsx`, `src/components/ui/bmw/heading.tsx`, `src/features/design-system/font-preview.tsx`; approved font assets when available.

### 3. Add a development preview — medium

- [ ] Create a development-only route and gallery shell that can show new components independently of product session state.
- [ ] Verify preview access during development and blocked access in production, preserving existing protected routes.

Dependencies: 2. Files: `src/app/(dev)/design-system.tsx`, `src/app/_layout.tsx`, `src/features/design-system/component-gallery.tsx`.

### 4. Build layout primitives and required icons — medium

- [ ] Add token-based Box/Stack/Divider primitives and only the icons consumed by current screens, retaining source attribution.
- [ ] Verify spacing, row wrapping, icon sizing, and labels in gallery; decorative icons stay hidden from assistive technology.

Dependencies: 1–3. Files: `src/components/ui/bmw/box.tsx`, `src/components/ui/bmw/stack.tsx`, `src/components/ui/bmw/divider.tsx`, `src/components/ui/bmw/icon.tsx`, gallery.

### 5. Build buttons and links — medium

- [ ] Implement Button, IconButton, and Router-backed TextLink with documented silhouettes and token values; include disabled, busy, pressed, and keyboard focus states.
- [ ] Verify disabled/busy actions cannot fire, default height is 48, labels wrap with large text, and links navigate with correct web semantics.

Dependencies: 4. Files: `src/components/ui/bmw/button.tsx`, `src/components/ui/bmw/icon-button.tsx`, `src/components/ui/bmw/link.tsx`, gallery, UI inspection.

### 6. Build cards — small

- [ ] Add composable surface/canvas/outlined cards with optional full-bleed image content, zero radius, and no shadows.
- [ ] Verify documented padding and title variants plus wrapping and stacking at narrow/tablet/desktop widths.

Dependencies: 4. Files: `src/components/ui/bmw/card.tsx`, gallery.

### 7. Build tables and specification cells — medium

- [ ] Add a read-only table and spec grid with documented surfaces, row hairlines, headers, and loading/empty states.
- [ ] Verify web header semantics, native label/value reading order, 4/2/1 spec columns, and usable narrow-screen horizontal table scrolling.

Dependencies: 4, 6. Files: `src/components/ui/bmw/table.tsx`, `src/components/ui/bmw/table.web.tsx`, `src/components/ui/bmw/spec-grid.tsx`, gallery, fixtures.

### 8. Build text entry and field feedback — medium

- [ ] Add FormField, Input, and TextArea with associated labels/errors, password/search slots, native refs, and forwarded keyboard/autofill props.
- [ ] Verify focus, text entry, secure-text toggle, disabled/read-only behavior, error announcements, and large text without clipping.

Dependencies: 4–5. Files: `src/components/ui/bmw/form-field.tsx`, `src/components/ui/bmw/input.tsx`, `src/components/ui/bmw/textarea.tsx`, gallery, UI inspection.

### 9. Build radio selection — small

- [ ] Add controlled RadioGroup with exclusive selection, clear selected state, full-row touch target, and no automatic initial choice.
- [ ] Verify native accessibility state and web keyboard selection, including disabled choices.

Dependencies: 4, 8. Files: `src/components/ui/bmw/radio.tsx`, gallery, UI inspection.

### 10. Build selectors — medium

- [ ] Add controlled Select using appropriate native modal/web semantics, token-based choices, and no gluestack portal dependency.
- [ ] Verify selection, scrolling, dismissal, Android back, Escape, focus return, keyboard navigation, disabled trigger, and accessible selected state.

Dependencies: 5, 8. Files: `src/components/ui/bmw/select.tsx`, `src/components/ui/bmw/select.web.tsx`, gallery, UI inspection. Split platform behavior into another task if needed.

### 11. Build loaders and progress — medium

- [ ] Add Spinner, static Skeleton, Progress, and segmented StepIndicator using existing palette and accessible busy/value states.
- [ ] Verify nonduplicated announcements, determinate values, and reduced-motion behavior; no fabricated loading states on synchronous product actions.

Dependencies: 4–5. Files: `src/components/ui/bmw/spinner.tsx`, `src/components/ui/bmw/skeleton.tsx`, `src/components/ui/bmw/progress.tsx`, gallery, UI inspection.

### Checkpoint A: Library ready

- [ ] All requested component families and current-screen prerequisites appear in gallery before screen migration starts.
- [ ] Review exact defaults and explicitly derived states against the guide; record provisional fonts and any unresolved choices.
- [ ] Capture narrow/tablet/desktop renders; check large text, keyboard focus, screen-reader labels, and relevant native behavior.
- [ ] Run lint and typecheck; document pre-existing generated selector failures if still present.

## Milestone 2: Replace gluestack

### 12. Migrate login — small

- [x] Replace generated controls and utility styling; preserve validation, focus, password toggle, mock-account action, and signup link.
- [ ] Verify valid/invalid entry and navigation; resolve the existing unescaped-apostrophe lint error as part of this screen change.

Dependencies: Checkpoint A. Files: `src/app/(auth)/login.tsx`, UI inspection.

### 13. Migrate signup — small

- [x] Replace controls and styles; preserve validation timing, autofill, focus order, mock account, and login link.
- [ ] Verify name/email/password errors, password toggle, submission, and keyboard-open scrolling.

Dependencies: 12. Files: `src/app/(auth)/signup.tsx`, UI inspection.

### 14. Migrate role selection — small

- [x] Replace radio/layout/progress components while preserving selected role, no default selection, and the current error/continue flow.
- [ ] Verify both choices, blocked empty submission, retained role on back, and one accessible step announcement.

Dependencies: 13. Files: `src/app/(onboarding)/onboarding/role.tsx`, UI inspection.

### 15. Migrate contact details — medium

- [x] Replace fields/selectors/progress and styles while retaining +92, province/city dependency, Other city, normalized phone, address, and draft preservation.
- [ ] Verify field errors, selectors with keyboard and screen reader, changed province clearing city, back navigation, and both completion destinations.

Dependencies: 14. Files: `src/app/(onboarding)/onboarding/details.tsx`, UI inspection. Preserve existing validation/session utilities.

### 16. Migrate homes — small

- [x] Replace layout, headings, seller search, icons, and clear action with the new library.
- [ ] Verify both welcome screens, preserved search value/clear behavior, accessible search name, wrapping, and safe areas.

Dependencies: 15. Files: `src/app/(home)/buyer.tsx`, `src/app/(home)/seller.tsx`, UI inspection.

### Checkpoint B: Consumers migrated

- [ ] All six screens use new components and remain functional; no screen imports old UI modules.
- [ ] Verify both full account/onboarding journeys and protected deep links without changing demo-session behavior.
- [ ] Confirm component defaults are not overridden by leftover inline values or utility classes.

### 17. Apply app-wide dark appearance — medium

- [x] Remove gluestack provider from root and align navigation, safe areas, system bars, app/splash background, and web document with black canvas.
- [ ] Verify legibility at startup, navigation, selector opening, device light/dark preferences, and reload. Keep session guards intact.

Dependencies: Checkpoint B. Files: `src/app/_layout.tsx`, `src/constants/theme.ts`, `app.json`, `global.css`; at most one additional font/appearance initialization module.

### 18. Remove generated gluestack code and dependencies — split deletion batches

- [x] Audit all consumers; delete obsolete generated modules in batches of at most five production files, including unused `.web` variants and selector sheet code.
- [x] Remove the two gluestack packages; remove supporting packages only after proving no remaining consumers. Refresh Bun lockfile.
- [x] Verify no source/package references remain and existing TS2590/TS2769 selector failures disappear without suppressions.

Dependencies: 17. Files: old `src/components/ui/*` folders in small batches, `package.json`, `bun.lock`.

### 19. Remove unused styling integration — split configuration batches

- [x] Audit remaining `className`/NativeWind/Tailwind/CSS consumers, then remove unused imports, configuration, type declarations, and packages.
- [ ] Verify Metro/web export and native preview still render; preserve unrelated worklets/SVG/native packages if still needed.

Dependencies: 18. Files: Metro/PostCSS/Babel configuration, CSS declarations, TypeScript configuration, `package.json`, `bun.lock`; split into batches of at most five production files.

### 20. Document and verify completion — medium

- [ ] Document imports, variants, token mapping, typography status, state extensions, and deferred components; update architecture/conventions references.
- [ ] Pass lint, typecheck, Expo Doctor, and web export. Record available native/browser visual and accessibility evidence.
- [ ] Confirm zero gluestack references and report any unavailable native checks or accepted font limitations clearly.

Dependencies: 19. Files: `docs/DESIGN-SYSTEM.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`, this checklist.

### Checkpoint C: Complete

- [ ] Basic library demonstrated before migration, every existing consumer replaced, and gluestack removed.
- [ ] Exact documented colors, spacing, shapes, and typography verified; unresolved font substitution is never presented as an exact match.
- [ ] No regression in login/signup, both onboarding journeys, draft/back behavior, routing, or seller search.
- [ ] Required checks pass without new suppressions or lowered thresholds.
- [ ] User receives changed-file summary and honest platform verification limits.

## Verification recorded

- Lint and typecheck pass. Web export succeeds.
- Inspected gallery, login, role selection, and contact form in a desktop browser. Native and full responsive inspection remain outstanding.
- Expo Doctor could not start because Bun could not access its temporary directory.
- BMW font files are absent; system fallback remains in use.
- No tests were written or run after the user requested no tests.
