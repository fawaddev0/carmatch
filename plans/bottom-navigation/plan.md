> Visual requirements superseded by [Airbnb design migration](../airbnb-design-migration/plan.md). Behavior requirements remain relevant.

# Bottom navigation

## Goal

Add persistent bottom navigation for signed-in buyers and sellers, with Home, Offers, Inventory, and Account destinations. Use the supplied screenshot as a reference for the four equally spaced icon-and-label items.

## Implementation

1. Check the Expo SDK 58 Router documentation and current routing behavior before selecting the tab layout. Keep authentication and onboarding outside the tabs, and retain the correct buyer or seller home content and session guards.
2. Add a shared bottom navigation using the project's BMW design tokens and typography: a flat dark surface, hairline divider, square geometry, and clear active and inactive icon-and-label states. Respect safe-area insets, accessible names and selected states, and comfortable touch targets.
3. Connect Home to the existing role-specific home screen. Add separate Offers, Inventory, and Account routes with clearly labeled, design-system-consistent placeholder states until their functionality is defined. Preserve existing deep links where practical and avoid introducing new dependencies.
4. Verify navigation for both roles, selected states, safe areas, and small screens. Run the required lint and TypeScript checks; report any limitations.
