> Visual requirements superseded by [Airbnb design migration](../../airbnb-design-migration/plan.md). This record remains historical; behavior requirements remain relevant.

# BMW design system and gluestack migration

Status: Implementation in progress; core migration is implemented. Native inspection and licensed BMW fonts remain outstanding. The user requested no tests.
Date: 2026-12-02
Task checklist: [todo.md](./todo.md)

## Outcome

Build a small, reusable CarMatch component library that follows the existing `DESIGN.md`, then replace every current gluestack component with that library. Complete and demonstrate the basic components before migrating product screens. Keep `DESIGN.md` unchanged as the design authority.

This request supersedes the older plans' gluestack-only, orange/light-surface, borderless, and Manrope design decisions for this work. Preserve current screen behavior, copy, demo session logic, and onboarding data rules. Older plans and unfinished checklists remain historical records; do not overwrite them.

## Repository findings

- Expo `~58.1.0`, React Native `0.88.1`, React `19.3.0`, Expo Router, strict TypeScript, Bun, and Jest are installed.
- `src/components/ui/` contains 30 generated source files. Fourteen UI folders are imported by routes: provider, box, button, form-control, heading, hstack, icon, input, link, text, vstack, progress, select, and radio. Other generated files, including textarea and pressable, also require a final dependency audit.
- Six screens use these components: login, signup, role selection, contact details, buyer home, and seller home. The root layout also mounts `GluestackUIProvider`.
- Styling currently combines gluestack, NativeWind 5 preview, Tailwind 4, `global.css`, and direct native styles. Theme, route canvas, system bars, and app configuration currently specify light appearance.
- Only Manrope regular, medium, and semibold files are bundled. BMW Type Next Latin and Inter are absent.
- Existing uncommitted work includes all six screens, root layout, theme/configuration, `DESIGN.md`, and new link/progress/select files. Preserve these edits and use their current behavior as the migration baseline.
- Planning baseline: `bunx expo lint` fails with one unescaped apostrophe in login and 36 generated-code warnings. `bunx tsc --noEmit` fails with TS2590 and TS2769 in `select/select-actionsheet.tsx`. These failures predate this plan; record them rather than claiming green checks.

## Design contract

### Exact values

Copy every color, typography style, spacing token, radius, and component metric from `DESIGN.md` into typed tokens. Do not approximate values or import a replacement library's defaults.

- Canvas `#000000`; card `#1a1a1a`; elevated surface `#262626`; soft surface `#0d0d0d`.
- Primary text `#ffffff`; body `#bbbbbb`; strong body `#e6e6e6`; muted `#7e7e7e`; hairlines `#3c3c3c` and `#262626`.
- Spacing: 4, 8, 12, 16, 24, 40, 64, and 96. Component-specific values such as 32-point button horizontal padding remain explicit component metrics, not invented spacing tokens.
- Zero radius for buttons, inputs, cards, and table cells. Circular standalone icon buttons use the documented 48-by-48 size.
- Primary buttons use a black/transparent surface, white outline, and uppercase 14-point / 700 labels with 1.5-point tracking. Primary actions never use blue, red, or tricolor fills.
- Body uses weight 300; display uses 700. Title, caption, and navigation variants retain their individually documented weights and spacing.
- No drop shadows, decorative gradients, or new brand colors. Preserve tricolor exclusively for the guide's brand-identity uses.
- Use the guide's responsive rules, including a 48-point mobile hero headline, and column changes at 768 and 1024. Do not shrink every desktop token proportionally.

Native dimensions use React Native logical units; web uses equivalent CSS pixels. Convert typography line-height ratios into native numeric line heights without changing the intended ratio. Preserve system text scaling.

### Ambiguities and missing specifications

The guide is an analysis with known gaps, not a complete interactive component specification. Exact compliance requires distinguishing documented styling from necessary extensions.

1. **Fonts:** Exact typography requires authorized BMW Type Next Latin files for the required 300, 400, and 700 styles. Do not download proprietary assets from arbitrary sites or silently keep Manrope. If those files are unavailable, use the guide's explicit system fallback for functional progress and mark typography provisional. Inter is a documented substitute, but adopting it requires the user's selection and the guide's -0.5-point display tracking adjustment. Do not call fallback typography an exact match.
2. **Conflicting descriptions:** YAML and prose disagree on some card title styles, spec-cell padding (24 versus 40), and hero spacing (64 versus 96). Use YAML component entries for named component defaults; use dedicated responsive prose for breakpoint behavior. Record each conflict in the token mapping. This precedence is proposed as part of plan approval, rather than changing the source guide.
3. **Control sizing:** Preserve documented 48-point default outer control height. Account for borders, padding, and label line height within that box. When accessibility text scaling requires more space, allow growth instead of clipping; record this accessibility exception.
4. **Missing states:** Disabled, busy, validation, radio, selector, skeleton, and generic table details are not fully specified. Document minimal extensions using existing surfaces, text, and borders. Use explicit error text and an indicator; do not assign M red to errors or introduce a new error palette. Keep default and pressed/active states consistent with the guide; preserve visible keyboard focus.
5. **Missing photography:** This phase builds controls and migrates existing forms and simple home screens. Full marketing photo bands, BMW logos, car photography, and replacement app icons are outside scope. Cards support edge-to-edge image content without requiring invented image assets.

The component showcase must label provisional typography and derived states. Any unresolved ambiguity that changes the approved visual contract returns to the user before dependent styling proceeds.

## Implementation architecture

Create new components under `src/components/ui/bmw/`, alongside existing generated folders. This allows construction and review without changing existing controls prematurely. Keep this namespace as the permanent library location; no second move is necessary after migration.

- `src/constants/design-tokens.ts`: immutable source tokens and component metrics.
- `src/constants/typography.ts`: font-family mapping and native typography styles.
- `src/components/ui/bmw/`: small, typed components built from React Native primitives and `StyleSheet`.
- `src/features/design-system/`: development showcase content and fixtures.
- `src/app/(dev)/design-system.tsx`: development-only preview route; deny access in production and bypass product session guards only in development.

Use direct component imports and native prop/ref types. Forward input focus, blur, accessibility, keyboard, autofill, and event props. Avoid copying gluestack's creator/context machinery or preserving its entire API. Components handle presentation and control interactions; screens retain validation, routing, and session logic.

Use Expo Router links for navigation. Retain the installed SVG renderer and reuse only the icon shapes needed by current screens, preserving applicable attribution. Do not rebuild the entire generated icon catalogue. Add platform-specific files only where native and web behavior differ, particularly selectors and table semantics.

New components use native styles immediately. Existing screens can keep NativeWind until their migration. After every consumer moves, remove NativeWind/Tailwind and related configuration only when the repository audit proves nothing still depends on them. This prevents two competing token systems in the finished app.

Before implementation, re-read the current diff. Do not reset, discard, auto-stage, or commit unrelated work. This plan does not request commits, pushes, merges, or deployment.

## Milestone 1: Complete the basic library

Build in this order, with focused verification after each task:

1. **Tokens and mapping:** Encode all guide values; record source sections, conflicts, state extensions, and font readiness.
2. **Typography:** Add the font-loading boundary and exact text/heading variants, with a clearly identified fallback if font assets remain unavailable.
3. **Preview shell:** Provide a development-only gallery for all forthcoming component families and states.
4. **Layout and icons:** Add only the required Box/Stack/Divider equivalents and current screen icons. Spacing props accept named guide tokens.
5. **Actions:** Button, IconButton, and navigation TextLink. Include documented primary, outline, and on-light appearances; busy and disabled behavior; pressed state; visible focus.
6. **Cards:** Flat surface, canvas, and outlined cards with composable content and optional full-bleed image slots.
7. **Tables:** A basic read-only table plus specification cells. Support headers, row separators, empty/loading states, and accessible label/value relationships. Spec grids collapse 4/2/1 as documented. Generic tabular data scrolls horizontally when needed to preserve column relationships. No sorting, filtering, editing, or pagination framework.
8. **Text entry:** FormField labels/help/errors, Input, password/search slots, and TextArea. Use native refs, keyboard/autofill props, and visible focus. Multiline height may grow; single-line defaults stay 48 points.
9. **Choices:** RadioGroup for buyer/seller; Select for province/city. Implement selection, disabled state, dismissal, focus return, Android back, and web keyboard behavior without gluestack portals.
10. **Feedback:** Spinner, static Skeleton, Progress, and segmented StepIndicator. Announce busy/progress state once. Keep motion minimal and respect reduced motion; no animation dependency is required.
11. **Library checkpoint:** Verify every family and state in the gallery before touching product screen composition. Capture representative screenshots. Exact-match claims remain blocked if font assets or visual ambiguities remain unresolved.

Checkboxes, switches, date pickers, advanced data grids, dialogs/toasts as public components, photo heroes, carousels, and full navigation components are deferred until a product screen needs them. A selector's internal modal is necessary infrastructure, not a new general modal framework.

## Milestone 2: Replace existing consumers

12. **Login:** Replace gluestack text, layout, form, actions, icons, and links. Preserve validation timing, first-error focus, password visibility behavior, mock-account action, and signup navigation.
13. **Signup:** Apply the same library while preserving name/email/password validation, focus order, password visibility, mock account, and login navigation.
14. **Role selection:** Replace generated radios and progress segments. Preserve no automatic selection, current draft role, inline error, and continuation behavior.
15. **Contact details:** Replace fields and selector sheets. Preserve fixed +92, phone normalization, province-dependent city reset, Other city entry, address, drafts on back navigation, errors, and both completion destinations.
16. **Homes:** Replace buyer text/layout and seller search/clear controls. Keep both screens minimal and retain search's accessible name.
17. **App appearance:** Once all six consumers are ready, remove the gluestack provider and apply the black canvas consistently to root navigation, safe areas, web document, native appearance, splash background, and system bars. Keep session provider and protected-route logic intact. Do not redesign app icon artwork.
18. **Remove gluestack:** Audit every source/config consumer, then delete obsolete generated components and remove `@gluestack-ui/core` and `@gluestack-ui/utils`. Remove related packages only if now unused, including potential `@legendapp/motion`, `@expo/html-elements`, `react-aria`, `react-stately`, and `tailwind-variants`. Update the Bun lockfile.
19. **Remove styling leftovers:** After auditing all `className` consumers, remove unused NativeWind/Tailwind/react-native-css integration and associated Metro/PostCSS/Babel/type configuration. Keep any unrelated native dependencies still in use. Split this cleanup into small configuration batches.
20. **Final verification and documentation:** Confirm zero gluestack source/package references, document the new library, and verify complete user journeys and visual fidelity.

Do not delete the old library until every consumer and replacement selector is verified. Each migration task leaves the app runnable with the two libraries temporarily coexisting. The global appearance change happens together after screen migration to avoid unreadable white-on-white combinations.

## Verification and completion criteria

Run `bunx expo lint` and `bunx tsc --noEmit` after each slice. Track initial failures separately during coexistence; neither initial failure may remain at completion. Do not suppress errors or lower configuration thresholds to get green.

The user requested no tests. Verify behavior through UI inspection: disabled/busy actions, input focus, field errors, radio selection, selector dismissal and focus, and accessible progress values.

At each milestone, inspect actual renders at widths 320, 390, 430, 768, 1024, and 1440. Include large text, long labels, invalid fields, keyboard-open forms, selected/disabled choices, and narrow tables. Compare against explicit guide values rather than subjective resemblance. Check that M colors never become action fills.

At completion run:

```sh
bunx expo lint
bunx tsc --noEmit
bunx expo-doctor
bunx expo export --platform web
```

If Bun is absent from PATH, prefix commands with `PATH=/home/fawad/.bun/bin:$PATH`.

Verify login/signup, both role journeys, contact draft/back behavior, country/province/city rules, protected deep links, reload resetting the demo, password controls, and seller search clearing. Use VoiceOver/TalkBack on available devices and web keyboard/screen-reader checks. A web preview does not prove native keyboard, safe-area, modal, or font behavior. Report unavailable runtime checks explicitly rather than claiming those platforms passed.

Done means the basic library exists and is demonstrated, all six screens use it, no gluestack dependency remains, checks pass, and remaining font/platform limitations are explicitly resolved or accepted.

## Risks and containment

- **Missing BMW font assets:** Layout work can proceed with the documented fallback; exact typography sign-off cannot.
- **Incomplete guide states:** Record minimal token-based extensions and review them in the gallery; do not claim they were extracted from BMW.
- **Accessible selector replacement:** Build and test dismissal/focus/keyboard behavior before migrating the contact form or removing portals.
- **Existing unfinished integration:** Preserve all current edits and behavioral tests; migrate screens one at a time.
- **Token/configuration drift:** Keep one native token source and remove obsolete CSS variables after all consumers move.
- **Native appearance changes:** Configuration changes may require a rebuilt development client. Re-read the SDK 58 docs before changing affected APIs; never hand-edit generated native projects.

## References reviewed

- Local authority: `DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`, and `AGENTS.md`.
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/) and [Expo documentation index](https://docs.expo.dev/llms.txt).
- [SDK 58 fonts](https://docs.expo.dev/versions/v58.0.0/sdk/font.md): existing Expo Font supports native and web font loading.
- [SDK 58 Router links](https://docs.expo.dev/versions/v58.0.0/sdk/router/link.md): preserve Router navigation and web link semantics.
- [Expo color themes](https://docs.expo.dev/develop/user-interface/color-themes.md): coordinate configured appearance and existing system UI support.

Approval authorizes this staged library build, screen migration, dependency cleanup, and verification. It does not resolve unavailable font files or authorize an undisclosed visual substitute.
