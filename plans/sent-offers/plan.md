# Sent Offers screen plan

## Scope

Update the seller Offers tab with a larger “Sent Offers” heading, populated mock statistics, and a list of sent offers. Preserve the buyer placeholder and the existing tab navigation.

## Implementation

1. Extend the existing seller offer fixture with fictional vehicle, buyer, price, date, and status details. Seed records for the existing Alex and Jason demo sellers. Filter records by the signed-in seller; derive Total, Accepted, and Rejected from the same filtered records so cards match the list. A seller without records sees zero counts and an empty state.
2. Pass the filtered records and statistics from the seller container to the presentation screen. Increase the heading using an existing larger typography variant. Keep the current Total, Accepted, and Rejected card arrangement.
3. Add a vertically scrolling list beneath the cards. Each offer shows its vehicle, buyer, offered price, date, and status. Use existing shared controls, design tokens, spacing, and accessible text. The list is display-only; no unrequested actions or backend are added.
4. Check narrow screens and text wrapping, seller isolation, empty state, and buyer placeholder. Run Expo lint and TypeScript as required. Consult Expo SDK 58 documentation before implementation and report any unavailable runtime checks.

## Likely files

- `src/features/offers/mock-data.ts`
- `src/features/offers/seller-offers-container.tsx`
- `src/features/offers/seller-offers-screen.tsx`

## Acceptance criteria

- Heading reads “Sent Offers” and is larger than the existing heading.
- Mock stats match the visible seller's offers, including pending offers in Total.
- List shows only the signed-in seller's mock offers; missing records produce a useful empty state.
- Layout scrolls and remains readable on mobile and web; buyer behavior stays unchanged.
- Lint and typecheck pass, with any existing warnings reported.

## Approval

Approved by the user and implemented. Expo lint, TypeScript, and git diff --check pass. Runtime and native device checks were not performed.
