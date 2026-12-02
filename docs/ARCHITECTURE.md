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
