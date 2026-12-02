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

