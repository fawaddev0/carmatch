# Offer card timeline plan

## Scope

Revise seller offer cards to show a larger car title, variant/year/transmission, offered price, and a status timeline. Keep the existing search, filters, seller scoping, and buyer placeholder.

## Implementation

1. Split mock vehicle details into a car title, variant, year, and transmission in `src/features/offers/mock-data.ts`. Preserve buyer, price, sent date, status, and seller ownership. Update search to match the car details and buyer.
2. Update `OfferCard` in `src/features/offers/seller-offers-screen.tsx` using existing typography, colors, and spacing tokens. Show the car title in a larger type variant, followed by variant, year, transmission, and a clearly labeled offer price. Retain buyer and sent date as supporting context.
3. Add a compact, accessible three-step timeline within each card. “Offer sent” is complete for every record. For pending offers, “Awaiting response” is current and the final outcome remains pending. For accepted or rejected offers, show the matching outcome as the final step. Use text as well as visual treatment to communicate progress; avoid inventing response dates.
4. Check long labels, mobile wrapping, the three statuses, and existing search/filter behavior. Run Expo lint and TypeScript. Report any runtime or native checks that cannot be performed.

## Acceptance criteria

- Every card displays a larger car title and separate variant, year, transmission, and offered price.
- Timeline accurately distinguishes pending, accepted, and rejected records without claiming a response for pending offers.
- Search and filter continue to work; fixtures stay scoped to their seller.
- Lint and typecheck pass.

## Approval

Approved and implemented. Expo lint, TypeScript, and git diff --check pass. Runtime and native device checks were not performed.
