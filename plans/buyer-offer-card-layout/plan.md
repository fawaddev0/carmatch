# Buyer offer card layout

## Goal
Make buyer offer cards photo-first, with one full-width photo visible at a time and vehicle details beneath it.

## Implementation
1. Update the buyer offer card to use the existing inventory carousel pattern: measure the available width, page one photo at a time, and overlay an active photo indicator at the bottom of the photo. Preserve an accessible empty state when photos are missing.
2. Place the vehicle title and status below the photos. Show model, variant, and year on the next line, separated by dots. The current offer data has `vehicle` (make and model combined), but no separate model field; use that existing value for the model label without guessing or altering unrelated offer data.
3. Keep price comparison and offer actions intact. Avoid repeating variant and year in expanded details; retain transmission and offer date.

## Verification
- Check photo paging and indicator updates for multiple photos, plus single-photo and empty states, at mobile and web widths.
- Check title, details, status, price comparison, and expanded offer content.
- Run project lint and TypeScript typecheck.

## Files
- `src/features/offers/buyer-offer-card.tsx`
- Additional files only if required to support verification or preserve existing shared behavior.
