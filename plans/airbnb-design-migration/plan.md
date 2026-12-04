# BMW to Airbnb design migration

Status: Implemented. The user approved implementation in the request to complete this plan.

## 1. Objective and boundaries

Replace the existing BMW visual system with the Airbnb visual language in the root `DESIGN.md`, across every current screen, shared control, navigation surface, and platform-specific implementation. Preserve CarMatch's identity, automotive content, existing navigation, demo sessions, validation, search, and onboarding behavior.

This is a design migration, not an Airbnb product clone. Do not introduce Homes/Experiences/Services navigation, travel copy, reservations, maps, review features, a new backend, or Airbnb logos. Keep the existing Home, Offers, Inventory, and Account tabs. Keep the current placeholder destinations as placeholders.

**Appearance requirement: light mode only.** Remove forced dark appearance, BMW dark surfaces, and any dark-theme configuration or switching logic encountered during implementation. Do not add a dark palette, a dark-mode toggle, an automatic appearance setting, or system-theme following. Dark ink, scrims, and selected control fills are ordinary contrast colors within the light theme, not an alternate mode.

This document and `todo.md` record the implementation scope.

## 2. Current implementation inventory

- The user has already replaced `DESIGN.md` with `Airbnb-design-analysis`. Preserve that work.
- Fourteen component files remain under `src/components/ui/bmw/`, including three browser implementations.
- `src/constants/design-tokens.ts` still defines the black canvas, BMW accent colors, orange overrides, sharp radii, and older spacing scale.
- `src/constants/typography.ts` still defines large BMW headlines, 300-weight body text, uppercase label styles, and BMW font commentary.
- `src/constants/theme.ts` exports only a background value and currently has no consumers.
- The root navigator has a black content background and a light status bar. `app.json` forces dark appearance and black splash/adaptive-icon backgrounds.
- Four authentication/onboarding screens, three home feature screens, the request list, the component gallery, and the tab layout consume the old controls or styling.
- The seller screen includes an orange-to-black SVG gradient, square brand tiles, and white SVG strokes. Request cards include green status text, an elevated dark budget block, and an orange button override.
- Three unused Manrope files and their license remain in `assets/fonts/`. There is no Cereal, Circular, or Inter font asset or font-loading implementation.
- `AGENTS.md` and `docs/DESIGN-IMPLEMENTATION.md` still describe BMW. `AGENTS.md` points to a nonexistent `docs/DESIGN.md`; the real source is `/DESIGN.md`.
- `plans/bmw-design-system/` contains historical migration records. Other historical plans also mention BMW or older Manrope/orange decisions.
- The existing bottom-navigation implementation is already committed in `518a574`. The pending user modification at planning time is `DESIGN.md`.

## 3. Sequence and cutover strategy

Follow the requested sequence in three phases:

1. **Retire BMW references and structure:** move controls to a neutral namespace, update consumer import paths, replace active documentation, and identify obsolete exports and assets.
2. **Install the Airbnb foundation:** replace the token and typography definitions, define the light theme and component metrics, and update app appearance.
3. **Migrate existing UI:** restyle primitives, platform variants, all screens, navigation, feature cards, and the development gallery; then remove unused legacy definitions and files.

Do not physically delete an exported token before its last consumer has been updated. Record removals in phase 1, provide the replacement in phase 2, and finish deletion in phase 3. Keep this migration on one development branch until the complete cutover is ready. Do not ship a mixed light-token/dark-component intermediate state. No runtime theme switch, permanent compatibility aliases, or duplicate BMW/Airbnb libraries are needed.

Before implementation changes any Expo or React Native API, re-read the installed Expo major version from `package.json` (currently 58), fetch its versioned documentation, and use the Expo documentation index for the specific font, appearance, splash, and Router APIs involved. Do not change SDK versions or dependencies for this visual migration.

## 4. Authoritative design decisions

### Source precedence

Use named YAML token/component entries in `DESIGN.md` as the source of numeric values. Use prose for behavior and context. Document the following conflicts in `docs/DESIGN-IMPLEMENTATION.md`:

- Cards use `rounded.md = 14`, despite the opening description calling approximately 14px `rounded.lg`. `rounded.lg` is 20.
- Primary and secondary buttons use `rounded.sm = 8`, despite introductory prose mentioning 32px button radii.
- The spacing table is authoritative, including 2px and 4px steps. Do not reduce it to a blanket 8px grid.
- Use the exact listed typography weights, including 700 for `displayXl` and `displayMd`; do not impose a universal 500/600 display rule.
- Preserve fractional line heights calculated from font size × ratio. Do not retain BMW line heights when only font size changes.
- Existing form widths remain bounded for readability. The guide's 744/1128/1440 breakpoints apply to responsive layouts; they do not require turning login forms into desktop marketplace grids.
- The guide does not define mobile bottom tabs, radios, general tables, progress indicators, or full error/loading states. Define these as documented CarMatch adaptations using the supplied palette and shape language.

### Component namespace

Move reusable controls to `src/components/ui/`. Use a neutral location rather than `ui/airbnb/` so application imports do not depend on a reference brand. Airbnb remains the named visual source in documentation and theme metadata.

Retain focused modules and current component names where useful. Do not reintroduce gluestack, NativeWind, generated wrappers, a CSS framework, or a second styling engine. Keep existing React Native primitives, SVG support, and browser-native controls.

### Font policy

Use the guide's system fallback initially. On native platforms, use the platform system family rather than a comma-separated CSS family string. On web, provide the documented system stack through the typography/theme styles. Cereal and Circular are not available in the repository, so do not claim an exact font match or fetch proprietary files.

Remove unused Manrope files and their license once the repository-wide asset-reference inventory confirms they have no consumer. Do not silently substitute Manrope. Inter remains an explicitly documented future alternative; adding Inter assets and its adjusted line heights is a separate font decision, not a dependency of this migration. Keep installed `expo-font` unless a separate dependency-cleanup request establishes it should be removed.

## 5. Foundation replacement specification

### Colors: `src/constants/design-tokens.ts`

Replace the existing palette with the following camelCase exports translated directly from `DESIGN.md`:

| Export | Value | Usage |
| --- | --- | --- |
| `primary` | `#ff385c` | Primary actions and active bottom-tab accent |
| `primaryActive` | `#e00b41` | Primary pressed state |
| `primaryDisabled` | `#ffd1da` | Disabled primary background |
| `primaryErrorText` | `#c13515` | Errors and invalid borders |
| `primaryErrorTextHover` | `#b32505` | Source token; do not invent additional interaction requirements |
| `luxe` | `#460479` | Source token only; no CarMatch sub-brand usage |
| `plus` | `#92174d` | Source token only; no CarMatch sub-brand usage |
| `ink` | `#222222` | Headings, primary content, neutral icons |
| `body` | `#3f3f3f` | Running text |
| `muted` | `#6a6a6a` | Secondary text and inactive tabs |
| `mutedSoft` | `#929292` | Disabled text |
| `hairline` | `#dddddd` | Default borders |
| `hairlineSoft` | `#ebebeb` | Subtle separators |
| `borderStrong` | `#c1c1c1` | Stronger neutral/disabled outline treatment |
| `canvas` | `#ffffff` | App floor |
| `surfaceSoft` | `#f7f7f7` | Disabled fields, quiet blocks |
| `surfaceCard` | `#ffffff` | Cards |
| `surfaceStrong` | `#f2f2f2` | Icon-button surfaces and skeletons |
| `onPrimary` | `#ffffff` | Primary action content |
| `onDark` | `#ffffff` | Content on deliberately dark selected controls only |
| `legalLink` | `#428bff` | Legal text links only |
| `starRating` | `#222222` | Source rating token; no new rating feature |
| `scrim` | `#000000` | Modal backdrop at 50% opacity |

Remove `bodyStrong`, `hairlineStrong`, `surfaceElevated`, `mBlueLight`, `mBlueDark`, `mRed`, `bmwBlue`, `electricBlue`, `carbonGray`, `headerOrange`, `offerOrange`, `warning`, and `success` after migrating consumers. Do not retain removed tokens as aliases. The request status badge becomes neutral ink on a soft surface; it does not require a new green success token.

Migrate normal `onDark` consumers individually to `ink`, `body`, or `muted`. Keep `onDark` white as specified by the new guide. `onPrimary` changes from black to white. Never globally remap either token to dark text.

### Spacing, radii, dimensions, elevation, and breakpoints

Replace the spacing scale with `xxs: 2`, `xs: 4`, `sm: 8`, `md: 12`, `base: 16`, `lg: 24`, `xl: 32`, `xxl: 48`, `section: 64`.

Review every spacing consumer by intent. To retain an existing physical gap during the import move, old `xxs/xs/sm/md/lg/xl/xxl/section` correspond to new `xs/sm/md/base/lg`, followed by redesign of the former 40/64/96 values. The final design should deliberately use 32/48/64 where appropriate, rather than preserve obsolete 40/96 values by adding new tokens. Nested form spacing generally uses 8/12/16/24; page gutters remain 16 or 24; section spacing uses 32/48/64 according to context.

Replace radii with `none: 0`, `xs: 4`, `sm: 8`, `md: 14`, `lg: 20`, `xl: 32`, `full: 9999`.

Replace the single overloaded control height with explicit component metrics:

- Primary/secondary button minimum height 48; horizontal padding 24; primary vertical padding 14; secondary padding 13 × 23 with its outline.
- Input/select minimum height 56; horizontal padding 12; vertical padding 14. Allow height growth for enlarged text and multiline content.
- Search pill minimum height 64; search-orb diameter 48; pill radius `full`.
- Icon-button visual diameters 32 and 40, with a minimum 48 touch container. Trailing input controls must not overrun the field.
- Card radius 14 and default internal padding 24; compact content/metadata padding 16 where applicable.
- Divider width 1; focus/selected outline width 2; progress thickness 4 retained as a documented adaptation.
- Touch target minimum 48; modal scrim opacity 0.5; bottom-sheet upper corners 20 as a documented adaptation.
- Responsive boundaries 744, 1128, and 1440. Specification grids use one/two/four columns at the first two boundaries; existing form max-width 440 and content max-width 488 remain deliberate constraints.
- Bottom-tab label uses `captionSm` at 13px; tab icon diameter 24 and minimum item height 48 remain intentional mobile adaptations.

Remove `stripeHeight`, the old global `iconButtonSize`, and obsolete shared input/button padding values when consumers use the replacement metrics. Define the guide's single shadow tier centrally: 1px spread at 0.02 black, 2px/6px at 0.04 black, and 4px/8px at 0.1 black. Apply it to the search surface and relevant sheets/dropdowns only; normal request cards remain flat. Keep a platform-appropriate implementation under one semantic elevation token; do not add several shadow levels.

### Typography: `src/constants/typography.ts`

Replace all values and font commentary. Use these variants, with native line height shown in logical units:

| Variant | Size | Weight | Line height | Tracking |
| --- | ---: | ---: | ---: | ---: |
| `displayXl` | 28 | 700 | 40.04 | 0 |
| `displayLg` | 22 | 500 | 25.96 | -0.44 |
| `displayMd` | 21 | 700 | 30.03 | 0 |
| `displaySm` | 20 | 600 | 24 | -0.18 |
| `titleMd` | 16 | 600 | 20 | 0 |
| `titleSm` | 16 | 500 | 20 | 0 |
| `ratingDisplay` | 64 | 700 | 70.4 | -1 |
| `bodyMd` | 16 | 400 | 24 | 0 |
| `bodySm` | 14 | 400 | 20.02 | 0 |
| `caption` | 14 | 500 | 18.06 | 0 |
| `captionSm` | 13 | 400 | 15.99 | 0 |
| `badge` | 11 | 600 | 12.98 | 0 |
| `microLabel` | 12 | 700 | 15.96 | 0 |
| `uppercaseTag` | 8 | 700 | 10 | 0.32 |
| `buttonMd` | 16 | 500 | 20 | 0 |
| `buttonSm` | 14 | 500 | 18.06 | 0 |
| `link` | 14 | 400 | 20.02 | 0 |
| `navLink` | 16 | 600 | 20 | 0 |

Only `uppercaseTag` applies uppercase transformation. Preserve font scaling.

Delete `titleLg`, `label`, and `button` after replacing their consumers. Map gallery section headings to `displaySm`, CarMatch branding to `displayXl`, seller section titles to `displayMd`, budget values to `displayMd`, button labels to `buttonMd`, table headers to `titleSm`, and specification labels to `caption`/`bodySm`. Do not create aliases that silently retain BMW semantics.

### Theme: `src/constants/theme.ts`

Replace the unused one-property object with the exported, typed CarMatch light theme composed from colors, typography, spacing, radii, metrics, elevation, and breakpoints. Label its reference source as Airbnb in documentation. Consume it in root/navigation appearance instead of adding an unused parallel theme. Primitive modules can import the focused constant modules directly. A single static light theme does not need a provider, global state, runtime toggle, or duplicated dark palette.

## 6. Shared component changes

Every file below moves from `src/components/ui/bmw/<file>` to `src/components/ui/<file>`. Preserve `.web.tsx` resolution and relative imports.

| File | Required changes |
| --- | --- |
| `text.tsx` | Default body to 16/400 and `body`; headings to `ink` and appropriate new display variants. Remove unconditional uppercase. Preserve native text props and heading accessibility roles. |
| `button.tsx` | Replace variants with `primary`, `secondary`, `tertiary`, and `pill`. Map every existing `outline` caller to `secondary`, `ghost` to `tertiary`; delete unused `onLight`. Implement Rausch default/active/disabled backgrounds, white primary text, ink secondary outline/text, transparent tertiary, 8px button corners, and full pill corners. Remove uppercase/1.5 tracking and blanket opacity dimming for primary states. Preserve disabled/busy behavior, loading spinner, callbacks, style composition, and focus visibility. Use `buttonMd`/`buttonSm`. Restyle TextLink with `link` typography and ink rather than all-caps white. Provide explicit icon-button surface/outline treatment with 32/40 visuals and 48 targets. |
| `icon.tsx` | Default strokes to `ink`; support typed semantic color/size overrides for primary surfaces and muted/active navigation. Keep decorative SVGs hidden from assistive technology. Retain existing search/close/password glyphs. |
| `input.tsx` | White background, 56 minimum height, 8px corners, 12px horizontal padding, 16/400 content, muted placeholders. Persistent labels use muted `caption` and sentence case. Errors use `primaryErrorText` with text plus invalid semantics. Focus uses a 2px ink border without moving content; invalid state keeps an error border and clear focus affordance. Disabled/read-only fields use `surfaceSoft` with appropriate text and no blanket loss of legibility. Preserve refs, keyboard/autofill props, error IDs, leading/trailing slots, and multiline behavior. Allocate slot widths within the field; do not style only the TextInput while leaving an old wrapper. |
| `layout.tsx` | Keep Stack composition but apply the new spacing scale deliberately. Dividers use light hairlines. Cards use 14px corners, white surfaces, optional light outline, token padding, and flat elevation. Do not clip all card children automatically; apply image clipping only to image regions when needed. |
| `screen.tsx` | White form canvas, deliberate 16/24 gutters, bounded readable width, safe areas, vertical scrolling, and keyboard avoidance. Retain centered forms when space allows; permit growth without fixed-height clipping. |
| `radio.tsx` | Rounded 8px white option rows, ink labels, light borders, selected 2px ink border/ink radio indicator, soft disabled/pressed surfaces. Maintain dimensions across selection. Keep radio roles, labels, controlled value, disabled options, and 48 minimum targets. |
| `radio.web.tsx` | Same visual tokens and typography as native, including font family and radii. Retain actual fieldset/radio elements, group names, browser keyboard behavior, and visible focus. Use ink accent rather than white. |
| `select.tsx` | Trigger matches 56px inputs with rounded white surface, ink selection, muted placeholder, error border, and explicit disabled surface. Replace `#000000bb` with a 50% scrim layer without fading the sheet. Use a white sheet with rounded upper corners, safe-area padding, ink heading/options, hairline separators, and selected checkmark. Keep dismissal, Android back, scrolling, accessible selected state, and trigger focus restoration. |
| `select.web.tsx` | Retain browser select semantics; apply 56px minimum height, 8px corners, 12px padding, shared family/16px type, white/soft disabled surfaces, ink values, error borders, and explicit keyboard focus treatment. Remove old zero radius and white text. |
| `feedback.tsx` | Spinner uses primary or an explicit contextual color. Skeleton uses `surfaceStrong` with soft corners. Progress and setup segments use primary fills on a quiet neutral track with rounded ends. Preserve announced progress values, hidden decorative skeleton semantics, and loading labels. Document these as guide adaptations rather than extracted Airbnb states. |
| `table.tsx` | Preserve read-only horizontally scrollable data; use sentence-case ink headers, new `titleSm`, body text, and light separators. Remove BMW label typography. Do not add travel columns or data operations. |
| `table.web.tsx` | Preserve semantic table/header scopes and scroll wrapper. Apply the shared font family, type values, neutral colors, and padding to DOM elements. Remove hardcoded 700/1.5 tracking. Keep the current empty-data message. |
| `spec-grid.tsx` | Replace dark technical cells with soft neutral rounded groups, ink values and muted sentence-case labels. Remove all-caps transforms and forced 700 overrides; choose new display/title styles. Use 744/1128 boundaries, retain horizontal mode, and retain accessible label/value pairs. |

Primary button label contrast, disabled appearance, tiny guide badge text, and short label line heights are properties of the supplied reference. Do not silently alter source colors or lock text containers to fixed heights; document any accessibility-driven adaptation before changing a canonical value.

## 7. Consumer and screen changes

### Authentication

`src/app/(auth)/login.tsx` and `signup.tsx`:

- Replace all BMW import paths with neutral module paths.
- Replace CarMatch's explicit white text with `ink`; use sentence-case headings with the new display scale.
- Re-map form/header/link gaps against the new spacing scale. Keep max-width 440 and the centered/scrollable composition.
- Use rounded Rausch primary actions and ink outlined secondary mock-account actions; replace every `outline` variant.
- Adopt the new field labels, error color, input metrics, and neutral password visibility controls.
- Preserve the existing copy, password visibility/focus behavior, submit behavior, validation, account links, and mock-account actions.

### Onboarding

`src/app/(onboarding)/onboarding/role.tsx`:

- Migrate imports and heading/spacing styles; adopt the rounded selection rows and new progress segments.
- Use the error color for the role-required message while retaining its alert semantics.
- Update secondary mock action styling without changing role selection or route behavior.

`src/app/(onboarding)/onboarding/details.tsx`:

- Migrate imports, secondary and back-action variants, spacing, fields, and progress appearance.
- Keep the fixed +92 country code and local phone input; ensure the 56px fields align in their horizontal row.
- Keep the code field read-only on a soft surface. Retain its width unless the redesigned typography requires a shared, documented width adjustment.
- Apply matched label/error spacing to province, city, Other city, and address controls on both platforms.
- Preserve all location options, dependent-city reset, contact draft persistence, normalization, focus routing, and mock completion behavior.

### Root appearance and navigation

`src/app/_layout.tsx`:

- Consume the light theme for stack background.
- Change the status bar to dark foreground content on the white canvas.
- Keep session provider placement, protected routes, development-only gallery access, and onboarding guards.

`src/app/(home)/_layout.tsx`:

- White tab bar, light top separator, Rausch active icon/label, muted inactive icon/label, and `captionSm` labels without tracking.
- Keep Home, Offers, Inventory, Account order, icons, safe-area sizing, and accessible selected states.
- Add a visible non-color selected cue using active label weight or an icon treatment while retaining Router's semantic selected state.
- Replace the old explicit white icon colors. Centralize the four navigation glyphs in the shared icon module if that makes their color/size contract consistent; do not add an icon library.
- Keep hidden `/buyer` and `/seller` redirect routes. Do not expose them as extra tabs.

`app.json`:

- Change `userInterfaceStyle` from `dark` to `light` and keep light appearance fixed even when the device uses dark mode. Remove any separate dark splash overrides, dark navigation theme, appearance listener, or theme toggle if introduced before implementation; none is needed for this migration.
- Change the splash background and Android adaptive-icon background from black to white where those configured colors are visible.
- Ensure an adaptive background image does not visually override the new configured background. If the referenced image contains a baked dark background, update that image to a light CarMatch-compatible version.
- Keep bundle identity, scheme, Router configuration, icons, image widths, platform settings, and experiments otherwise unchanged.
- The splash and application icon are separate assets. Use a light-compatible CarMatch or existing neutral mark; do not insert Airbnb branding. Do not hand-edit generated `ios/` or `android/` directories.

### Home screens and request cards

`src/features/home/seller-home.tsx`:

- Remove the orange-to-black gradient view, its SVG gradient definitions, and now-unused `Defs`, `LinearGradient`, `Rect`, and `Stop` imports. Keep SVG elements still needed by fallback vehicle icons.
- Use a white header with an ink CarMatch title; replace `titleLg` with the selected new display variant. Remove the redundant inline 20px override on the Buyer requests heading.
- Restyle the existing search as a pill using guide search metrics and the shared input slots. Keep it as an editable search, with neutral search glyph and clear action. Do not add a nonfunctional Rausch submit orb because filtering already happens while typing.
- Preserve the current filter behavior and accessible search/clear labels.
- Restyle the two-row horizontal brand collection with soft rounded tile surfaces and ink fallback vehicle glyphs. Retain every automotive brand, including BMW as a vehicle make.
- Keep image assets and their content-fit behavior. Use white/soft surfaces behind marks so the logos remain legible.
- Re-map tile spacing and page gutters explicitly. Keep search width 440 and content width 488 unless shared container metrics centralize those values.

`src/features/home/buyer-home.tsx`:

- Replace imports, white foreground assumptions, heading styles, and spacing.
- Retain identity-based greeting, buyer-specific request filtering, and empty message.
- Use safe-area edges that avoid adding bottom space twice above the tab bar.

`src/features/requests/request-list.tsx`:

- Replace imports and migrate each request wrapper to the rounded shared Card with a light outline so white cards remain distinct on the white canvas.
- Use ink vehicle titles with the new `displaySm`/`titleMd` scale; remove the inline size override and uppercase inheritance.
- Replace green Active status with a neutral pill using `badge`, ink, and `surfaceSoft`. Keep the visible status text.
- Restyle the budget panel with `surfaceSoft`, rounded corners, muted label, and ink `displayMd` value; delete `surfaceElevated`/`titleLg` usage.
- Use muted field labels and ink right-aligned values. Keep long-value wrapping and PKR formatting.
- Remove the `offerOrange` button/background/border override; use the standard Rausch primary action.
- Preserve request identity keys, posted-age logic, selected-request state, empty message, and current offer-details placeholder behavior.

`src/features/home/placeholder-screen.tsx`:

- Migrate imports, heading scale, light palette, and spacing for all three placeholder destinations.
- Keep existing titles and coming-soon text. No offer, inventory, or account business functionality is added.

### Development gallery

`src/features/design-system/component-gallery.tsx`:

- Replace every BMW import and font explanation.
- Replace removed typography and button variants. Show the current font fallback honestly.
- Show the light palette, full type scale, spacing/radii examples, primary/secondary/tertiary/pill actions, icon-button sizes, card shapes, search treatment, form focus/error/disabled examples, choices, modal select, loading/progress, tables, and specifications.
- Use CarMatch content. Remove BMW-specific guidance and dark/uppercase demonstrations.
- Keep the route development-only and retain existing interactive demo state.

`src/app/(dev)/design-system.tsx` retains its route and protection. Its implementation needs no change unless gallery export naming changes.

## 8. File additions, moves, updates, and removals

### New locations created by moves

Move all fourteen files, then remove the empty `bmw/` directory:

```text
src/components/ui/bmw/button.tsx       -> src/components/ui/button.tsx
src/components/ui/bmw/feedback.tsx     -> src/components/ui/feedback.tsx
src/components/ui/bmw/icon.tsx         -> src/components/ui/icon.tsx
src/components/ui/bmw/input.tsx        -> src/components/ui/input.tsx
src/components/ui/bmw/layout.tsx       -> src/components/ui/layout.tsx
src/components/ui/bmw/radio.tsx        -> src/components/ui/radio.tsx
src/components/ui/bmw/radio.web.tsx    -> src/components/ui/radio.web.tsx
src/components/ui/bmw/screen.tsx       -> src/components/ui/screen.tsx
src/components/ui/bmw/select.tsx       -> src/components/ui/select.tsx
src/components/ui/bmw/select.web.tsx   -> src/components/ui/select.web.tsx
src/components/ui/bmw/spec-grid.tsx    -> src/components/ui/spec-grid.tsx
src/components/ui/bmw/table.tsx        -> src/components/ui/table.tsx
src/components/ui/bmw/table.web.tsx    -> src/components/ui/table.web.tsx
src/components/ui/bmw/text.tsx         -> src/components/ui/text.tsx
```

The directory contains fourteen files: eleven base modules and three browser variants. The explicit list above covers every file.

### Update in place

- `src/constants/design-tokens.ts`, `src/constants/typography.ts`, `src/constants/theme.ts`.
- `src/app/_layout.tsx`, `src/app/(home)/_layout.tsx`.
- `src/app/(auth)/login.tsx`, `src/app/(auth)/signup.tsx`.
- `src/app/(onboarding)/onboarding/role.tsx`, `src/app/(onboarding)/onboarding/details.tsx`.
- `src/features/home/buyer-home.tsx`, `src/features/home/seller-home.tsx`, `src/features/home/placeholder-screen.tsx`.
- `src/features/requests/request-list.tsx`, `src/features/design-system/component-gallery.tsx`.
- `app.json`, `AGENTS.md`, `docs/DESIGN-IMPLEMENTATION.md`, `docs/ARCHITECTURE.md`.
- Add a concise design-system entry to `README.md` with the authoritative guide, component path, gallery route, and fallback-font status. Do not rewrite unrelated starter instructions in this migration.
- Update the status of `plans/bottom-navigation/plan.md` and `plans/mock-accounts/plan.md` to clarify that their older visual directions are superseded, while behavior remains relevant.

### Remove after consumer migration

- Old `src/components/ui/bmw/` file paths and directory; no compatibility re-export files.
- Obsolete color, typography, and metric exports listed above; no dead aliases.
- BMW font comments, uppercase transformations, industrial spacing/outline rules, M-stripe guidance, and BMW import examples in active docs.
- Orange header gradient markup/imports, `headerOrange`, and `offerOrange` styling.
- `assets/fonts/Manrope-regular.ttf`, `Manrope-medium.ttf`, `Manrope-semibold.ttf`, and `OFL.txt`, once confirmed unused. Remove the directory if empty.
- No gluestack configuration or dependencies exist in the current package manifest; do not invent removal work for an absent dependency.

### Historical plan policy

Keep old plans as historical records rather than destroying prior decisions. Move `plans/bmw-design-system/plan.md` and `todo.md` to `plans/archive/bmw-design-system/` and add a short superseded notice linking to this migration. Do not mark outstanding historical tasks complete; mark their visual requirements superseded. Add the same superseded notice to `plans/auth-onboarding/plan.md` and `todo.md` for their Manrope/orange visual tasks. Preserve their behavior requirements and original record.

The final reference rule is **zero active BMW design-system references**, not zero occurrences of the word BMW. Historical records can retain their original context, and `BMW` in the car-brand collection is valid domain content. If a literal removal of historical documents is later requested, that is a separate deletion decision.

### Conditional asset work

Inspect referenced raster assets before changing them. Update `assets/images/splash-icon.png` only if its foreground is illegible on white. Update `assets/images/android-icon-background.png` only if it overrides the intended light background. Keep `icon.png`, foreground/monochrome icons, favicon, and the `assets/expo.icon/` bundle unless an actual visual incompatibility is identified. The existing iOS icon bundle is Expo artwork, not BMW artwork; a complete app-icon redesign is not required to remove BMW themes.

### Files with no expected code changes

Keep `src/app/index.tsx`, `src/app/(home)/home.tsx`, `buyer.tsx`, `seller.tsx`, `offers.tsx`, `inventory.tsx`, and `account.tsx` routing behavior. The placeholder routes inherit the shared screen migration.

Keep auth/session reducers, mock accounts, validation modules, onboarding locations, request mock data, `package.json`, `bun.lock`, Babel/Metro/TypeScript configuration, `.env`, and automotive logo assets. Do not change credentials or add dependencies. Generated `.expo/`, `dist/`, native directories, and caches are not source migration targets.

## 9. Documentation changes

`AGENTS.md`: replace the BMW control path with `src/components/ui/`, name the Airbnb-based CarMatch system, point visual values to root `DESIGN.md`, and point implementation details to `docs/DESIGN-IMPLEMENTATION.md`. Keep mobile-first and Expo requirements.

`docs/DESIGN-IMPLEMENTATION.md`: replace the BMW interpretation with the source precedence, exact palette/type/radius/spacing mapping, light-theme policy, font fallback, direct imports, variant examples, platform differences, search/bottom-tab adaptations, missing-state decisions, and scoped elevation usage. Remove the M-color restriction, BMW font disclaimer, square-card defaults, and obsolete 96/64 hero interpretation.

`docs/ARCHITECTURE.md`: update the illustrative tree to reflect real `(auth)`, `(onboarding)`, `(home)`, `(dev)` groups, neutral UI module location, design constants, home/request features, and the archived-plan location. Do not move non-route code into `src/app/`.

`README.md`: link the current source and implementation guide and describe `/design-system` as development-only. Do not advertise Cereal as bundled.

## 10. Completion criteria and static checks

- All current screens and shared platform variants use the Airbnb-derived light palette, rounded geometry, type scale, and deliberate spacing.
- Every import resolves through `src/components/ui/`; no old compatibility namespace remains.
- No obsolete token or variant has a remaining consumer. White foreground tokens appear only on contrasting intentional surfaces.
- No orange gradient or action override remains. Automotive BMW data and explicitly archived records remain valid exceptions.
- Status bar, navigator, splash configuration, adaptive background, and page surfaces agree on fixed light appearance. No dark-mode configuration, palette, toggle, or system-following logic remains.
- Every planned file addition, move, update, and deletion is accounted for in the implementation diff; no pending user work is overwritten.
- Current routes, fields, data handling, and feature behavior remain within the preservation boundaries above.
- Run only the project's required lint and TypeScript static checks: `bunx expo lint` and `bunx tsc --noEmit`. If Bun is unavailable, use the installed local CLI scripts through the available Node runtime without changing lockfiles or installing tools.
- Record any unavailable proprietary font asset or conditional image change explicitly. Do not claim pixel-identical Cereal typography with system fonts.

## 11. Risks and implementation notes

1. **White-on-white controls:** `onDark` intentionally stays white. Migrate foreground usages by surface instead of changing its value.
2. **Collapsed spacing:** shared spacing names change physical values. Audit every consumer and preserve intent rather than bulk-replacing definitions alone.
3. **Variant incompatibility:** remove `titleLg`, `label`, `button`, `outline`, `ghost`, and `onLight` only after all callers are migrated in the same completed cutover.
4. **Native/web drift:** radios, selects, and tables have separate DOM implementations; each must receive the same typography and state decisions.
5. **Asset background overrides:** changing JSON colors alone may not change images that contain baked backgrounds or white-only marks.
6. **Guide gaps:** document the chosen CarMatch adaptations for bottom tabs, errors, choices, progress, loading, and search; do not represent them as source-extracted specifications.
7. **Historical instructions:** old plans are superseded design records. They must not override the new guide during implementation.

No implementation decision is blocked on new business requirements. The system-font fallback and conditional asset rules allow the migration to proceed after approval.
