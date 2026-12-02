# CarMatch design system

`DESIGN.md` is the visual source. `src/constants/design-tokens.ts` and `typography.ts` translate its values to React Native logical units. Named component entries take precedence when the prose gives a conflicting value. Line-height ratios are multiplied by font size.

BMW Type Next Latin font files are not available in this repository. Text currently uses the system fallback specified in the guide, so typography is provisional and cannot be considered an exact font match. Do not redistribute BMW fonts without permission.

The guide does not specify all interaction states. Disabled, focus, selection, loading and validation states use its existing text, border and surface colors. Errors include text and do not rely on color alone. The M colors remain reserved for identity, never actions.

## Components

Import components directly from `@/components/ui/bmw/`. `text` exposes guide typography variants; `layout` provides Stack, Divider, and Card. `button` provides Button, IconButton, and Router TextLink. `input` provides FormField, Input, and TextArea; `radio` and `select` provide controlled choice controls. `feedback` provides Spinner, Skeleton, Progress, and StepIndicator. `table` provides a read-only Table and responsive SpecGrid.

The development-only `/design-system` route previews these components. Forms own their validation and pass errors to FormField; inputs retain native keyboard, autofill, and focus props. Select uses a native modal and a browser select on web. Generic tables scroll on small screens; specification cells stack at mobile widths.

The guide specifies 24-point padding for named cards and spec cells in its component entries, although prose elsewhere says 40. It specifies 96-point hero padding in the component entry and 64 in the prose. It also differs on several card title variants. Named entries are authoritative for defaults; breakpoint-specific text controls responsive behavior.
