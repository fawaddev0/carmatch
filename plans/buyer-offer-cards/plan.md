# Buyer offer card redesign

## Scope

- Add a soft shadow to the existing buyer offers search field without changing search behavior or filters.
- Redesign buyer offer cards with the offer status beside the vehicle title, car images, a side-by-side comparison of buyer maximum budget and seller offer price, and a secondary View offer button with a right arrow matching View request.
- Keep the existing buyer-scoped offer selection, status colors, search, filters, and seller screens intact.

## Data and interaction

- Match each buyer offer to its existing request ID and use that request's budget as the buyer price. Show a clear unavailable state if a request is missing, rather than inventing a value.
- Provide explicit photo associations for demo offers using existing local Toyota inventory images where appropriate. Existing assets do not include a Honda City; show an honest no-photo state for offers without a matching image. Do not use another model's image as though it were the offered car.
- Render available car photos as a horizontal, accessible photo strip. Keep each card readable at mobile widths and with larger text.
- No buyer offer-details screen exists. View offer will expand the card to reveal the existing offer's vehicle details and status; it will not create or accept an offer. This matches the current View request interaction.
- Existing records are demo fixtures and remain in-memory only. No backend or new dependency is required.

## Implementation and verification

1. Add typed, explicit demo photo mappings in the offers feature, outside the route tree, reusing existing static assets and `expo-image`.
2. Implement a focused buyer offer card presentation with image strip, responsive price columns, right-aligned status, and expandable secondary action. Keep identity filtering and search in Buyer Home.
3. Apply the existing soft shadow style to the search field. Preserve keyboard behavior and accessible labels.
4. Update architecture documentation if the offer data presentation boundary changes.
5. Run Expo lint, TypeScript typecheck, and `git diff --check`; verify buyer offer filtering, price association, image and no-image cases, and narrow layouts where runtime is available. Report any unverified platforms.

## Approval

Project instructions require approval of a plan before implementing non-trivial features. The user approved implementation.

## Implementation results

Implemented the search shadow, buyer offer cards, demo photo mapping, linked budget comparison, and expandable offer details. Expo lint, TypeScript, and `git diff --check` pass. Native and visual runtime checks were not performed.
