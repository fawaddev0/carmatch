# Architecture

Expo Router routes and layouts stay in `src/app/`; implementation belongs outside the route tree.

```text
src/
  app/
    (auth)/              Login and signup routes
    (onboarding)/        Role and contact details routes
    (home)/              Tabs and destinations
    (dev)/               Development-only design gallery
  components/ui/         Shared cross-platform controls, including .web variants
  constants/             Design tokens, typography, static light theme
  features/
    auth/                Session and authentication logic
    onboarding/          Location and validation logic
    home/                Home and placeholder screens
    requests/            Request data and presentation
plans/archive/           Superseded historical plans
```

Keep feature behavior in its feature module and reusable UI in `components/ui`. Avoid placing helpers in `app`, where Expo Router treats files as routes.

Screens that can be accessed from bottom nav should never have a header

Seller request details use the protected root-stack route `request-details/[id]`, outside the tab navigator. The requests, offers, and inventory features separate containers (session, selection, and navigation) from props-only screen presentations. Their data currently comes from local fixtures; offers and inventory are scoped to the signed-in seller. Buyer navigation contains Home, Request car, and Account; sellers retain their existing tabs.

Buyer request fixtures and newly submitted requests are held in an in-memory provider for the current app session. Requests are scoped to buyer identity on Home and are available to seller search and request details. Buyer offers require explicit buyer and request associations; linked demo offers and request viewer initials appear for selected fixture requests. Seller-only offer fixtures do not appear to buyers. Viewer data is illustrative and is not tracked. Account is shared across roles.

Inventory fixtures and newly added cars are held in an in-memory provider for the current app session and filtered by seller identity. The protected `add-inventory` root route uses Expo ImagePicker for local photo selection; data is not persisted across app restarts. Request details reads the same seller inventory for its display-only offer confirmation.
