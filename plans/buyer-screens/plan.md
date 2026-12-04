# Buyer screens plan

## Goal

Add a buyer home, car request form, and buyer-specific bottom navigation while preserving seller flows and the shared Account screen.

## Current state

- Buyer Home shows buyer-scoped request fixtures with an unavailable-offer message.
- Account is already shared by both roles.
- The seller inventory form collects make, model, variant, year, transmission, fuel type, price, color, and photos.
- Requests are static fixtures. Seller offers are seller-scoped fixtures and do not identify a buyer or request; the seller's offer confirmation is display-only.
- Expo SDK 58 and Expo Router are installed. No backend or durable request storage exists.

## Proposed behavior

1. Show the seller-style welcome, current user's name, and avatar on Buyer Home. Add a hero with **Find me a car**, followed by featured active request cards and an offers section. Use existing design tokens and shared controls; give both sections useful empty states.
2. Reuse the existing Account screen unchanged for buyers.
3. Add a buyer-only **Request car** tab. The hero button opens the same tab. It shows the inventory form's make, model, variant, year, transmission, fuel type, price, and color controls, without photos. Label price as maximum budget. Validate required fields and numeric values consistently with the inventory form. Successful submission adds a request and returns to Home, where it appears in active requests.
4. Store new requests in an in-memory provider for the current app session, scoped by buyer identity. Preserve existing fixtures and make new requests available to seller search and request details during the same session. No backend or persistence is implied.
5. Display buyer offers only when records can be associated with that buyer and request. Extend local offer fixtures with explicit buyer/request associations if suitable, and provide an empty state otherwise. Existing seller offer display and counts remain intact. Do not imply that the display-only seller confirmation creates an offer.
6. Buyer tabs are **Home**, **Request car**, and **Account**. Seller tabs remain **Home**, **Offers**, **Inventory**, and **Account**. Tab screens have no navigation header.

## Implementation

- Keep route files thin and place screen and data behavior under feature modules. Share form controls where practical without changing seller behavior.
- Introduce request state and selectors with stable IDs and strict types; scope buyer data by signed-in identity. Integrate with existing seller Home and detail lookup.
- Build buyer home sections and request form using `DESIGN.md`, existing typography, spacing, colors, and accessible controls. Handle safe areas, narrow widths, keyboard interaction, and empty states.
- Update architecture documentation to describe request state, role-specific tabs, offers, and session-only limitations.
- Before implementation, consult Expo SDK 58 documentation and the linked relevant Router and React Native API references required by project instructions. Add no dependency unless required.

## Verification

- Run Expo lint and TypeScript typecheck using Bun tooling. Run focused existing checks where relevant.
- Verify buyer navigation from hero and tab, form validation and submission, buyer isolation, request visibility on Home, and seller search/details for newly created requests.
- Verify offers are scoped correctly, empty states work, Account remains shared, and seller navigation and inventory form remain unchanged.
- Check narrow mobile layouts, text scaling, keyboard and safe-area behavior. Report native platforms that cannot be checked.

## Approval

`AGENTS.md` requires approval of a plan before implementing any non-trivial feature. The user approved implementation.
