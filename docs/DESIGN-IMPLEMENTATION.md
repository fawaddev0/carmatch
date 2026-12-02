# CarMatch design implementation

Root [DESIGN.md](../DESIGN.md) is the Airbnb visual reference. Named YAML entries take precedence over introductory prose: cards use radius 14 (`md`), buttons use radius 8 (`sm`), and spacing includes 2 and 4. Display weights and fractional line heights follow the token table, including 700 for `displayXl` and `displayMd`. Forms remain bounded at 440; home content remains bounded at 488. The 744, 1128 and 1440 breakpoints describe responsive layouts, not a requirement to widen forms.

The app uses a single fixed light theme. `src/constants/design-tokens.ts` defines the palette, 2/4/8/12/16/24/32/48/64 spacing, 0/4/8/14/20/32/full radii, metrics, breakpoints and search elevation. `src/constants/typography.ts` defines the 18 type variants. `src/constants/theme.ts` composes these values for navigation. Primary is #ff385c, ink #222222, body #3f3f3f, canvas white and borders #dddddd. Errors use #c13515. White foreground is reserved for contrasting filled controls.

CarMatch uses the bundled Figtree variable font on native and web. It loads through `expo-font` with system fonts as a fallback if loading fails. Figtree is distributed under the SIL Open Font License; see `assets/fonts/OFL.txt`. Cereal and Circular are not bundled, so this is not an exact font match. Font scaling stays enabled.

Import directly, for example `import { Button } from '@/components/ui/button'`. Buttons support `primary`, `secondary`, `tertiary` and `pill`; fields, cards, radios, selects, feedback, tables and specifications share the same tokens. Web uses native form elements and semantic tables; native select uses a white sheet and 50% scrim. Bottom tabs, radio choices, error and loading states, 4px progress, bottom sheet corners and editable search are CarMatch adaptations where the reference does not specify those patterns. Tab selection uses color and icon stroke weight. Search uses the single shadow tier; ordinary cards remain flat. The development-only `/design-system` route previews controls.

Seller screens use the primary 48-unit circular `IconButton` and the optional `SpecGrid` column override. Request details uses a scrolling content area with a separate safe-area footer. Offers and Inventory use content headings without navigation headers. Add opens the inventory form, and Send offer opens a car selection sheet. Edit and Delete remain display-only.

Inventory cards use a full-width snapping photo pager with position dots, followed by the title and a year-and-price line. Compact subtle and danger buttons retain 48-unit touch targets. Request details presents specifications as vertical label/value rows, followed by the budget and buyer fixture information.

The Add inventory item form uses the existing input and button controls, an image picker, and a color action sheet. Request details presents a single-choice inventory carousel in an action sheet; Confirm displays a three-second loading state and does not create an offer.
