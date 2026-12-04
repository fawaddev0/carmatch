> Visual requirements superseded by [Airbnb design migration](../airbnb-design-migration/plan.md). Behavior requirements remain relevant.

# Mock accounts and buyer requests

## Goal
Provide four selectable demo identities and seven locally defined buyer requests: five owned by Williams and two by Newton.

## Implementation
1. Define stable IDs, names, roles, and demo profile details for Alex and Jason (sellers) and Williams and Newton (buyers). Define seven typed requests with the requested fields and matching buyer IDs. Keep data in feature modules outside the route directory.
2. Extend the in-memory session with an atomic mock-account sign-in that sets the identity, role, and completed profile. Replace the login screen's single mock button with four named buttons. Keep normal login and signup flows intact.
3. Show each buyer their own requests on the buyer home screen. Show all seven requests on the seller home screen, and make its existing search filter the displayed requests. Use existing BMW components and design tokens, with scrollable mobile layouts.
4. Add focused tests for mock session initialization, ownership counts, request shape, and filtering. Run the relevant tests, `bunx expo lint`, and `bunx tsc --noEmit`.

## Acceptance criteria
- Each login button opens the correct role's home screen with the selected identity.
- Williams sees five requests; Newton sees two. Sellers can see and search all seven.
- Each request has make, model, variant, year, budget, transmission, fuel_type, color, is_urgent, and buyer_id.
- Demo data and session remain local and reset on app reload, consistent with existing architecture.
- Normal authentication and onboarding behavior remains unchanged.
