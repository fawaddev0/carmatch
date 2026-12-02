# Folder structure
carmatch/
├── src/
│   ├── app/                  # Expo Router — All routes live here
│   │   ├── _layout.tsx
│   │   ├── index.tsx         # Home screen
│   │   ├── (tabs)/           # Grouped routes
│   │   ├── profile/
│   │   └── settings.tsx
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # Design System (Button, Card, Input...)
│   │   └── common/           # Generic components
│   ├── features/             # Feature-based modules (Crucial for scaling)
│   │   ├── auth/
│   │   ├── feed/
│   │   └── profile/
│   ├── hooks/                # Global custom hooks
│   ├── lib/                  # API clients, utils, third-party configs
│   ├── store/                # Global state management
│   ├── types/                # Global TypeScript definitions
│   ├── constants/            # Theme, metrics, config constants
│   └── utils/                # Helper functions
├── assets/
├── scripts/
├── app.json
├── eas.json
├── package.json
└── tsconfig.json

## Demo authentication

Authentication and onboarding use the in-memory session in `src/features/auth/`.
A restart or reload clears the demo identity and profile. Passwords are validated
locally and are never stored in that session. Protected routes are a navigation
aid only; real authentication and authorization require a backend.

Contact profiles include a Pakistan country code, province, city, and free-text
address. Province and city options are local and do not verify an address.

## Design system

Reusable BMW-guide controls live in `src/components/ui/bmw/`; design tokens and typography live in `src/constants/`. The development-only `/design-system` route previews the controls. See `docs/DESIGN-SYSTEM.md` for component usage, font status, and guide interpretation.
