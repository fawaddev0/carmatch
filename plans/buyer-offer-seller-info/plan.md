# Buyer offer prices and seller information

## Changes
1. Replace the two shaded price boxes with two equal columns and a vertical divider, matching the existing Viewed by / Offers section. Retain budget and seller price labels and values.
2. Add a seller row below the prices with a circular initials avatar, seller name, and city. Resolve the existing demo seller accounts by seller ID; their fixture addresses contain city names. Display a neutral fallback when seller information is unavailable and never expose a full street address as a city.
3. Keep the existing offer actions and photo carousel unchanged.

## Verification
- Check both demo sellers, missing seller data, long values, and narrow mobile widths.
- Run lint and TypeScript typecheck.

## Likely files
- `src/features/offers/buyer-offer-card.tsx`
- `src/features/home/buyer-home.tsx` if seller data is passed through the screen.
