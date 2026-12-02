> Visual requirements superseded by [Airbnb design migration](../airbnb-design-migration/plan.md). Behavior requirements remain relevant.

# Plan: Authentication, onboarding, and role home screens

Status: Approved; implementation in progress. User requested no further testing during integration.
Date: 2026-12-02
Task checklist: [todo.md](./todo.md)

## 1. Outcome and scope

Create a coherent mobile entry flow for CarMatch, a buyer-led car marketplace. Buyers will eventually post car requests and receive responses from likely sellers. This phase establishes identity forms, role selection, contact details, and role-specific landing screens.

The request lists five screens, with onboarding containing two steps: six visible states. Divide these into four assignments: login, signup, onboarding, and both home screens. Keeping the two very small home screens together gives each worker a meaningful, isolated assignment.

The user confirmed frontend demo authentication now, with real authentication later. This plan includes working form validation and navigation, but no server, real accounts, credential verification, email verification, SMS verification, address lookup, or password reset service. Show a concise demo notice on authentication screens so successful validation does not imply a real account was created.

Also exclude request creation, seller matching, listings, messaging, payments, social login, fabricated statistics, and decorative dashboard controls. Preserve the requested simplicity of the home screens.

## 2. Repository evidence and initial issues

- Current branch is `main`, one commit ahead of `origin/main`.
- Stack: Expo `~58.1.0`, Expo Router `~58.0.33`, React Native `0.88.1`, React `19.3.0`, strict TypeScript, Bun lockfile.
- Existing local work adds gluestack v5 alpha, NativeWind v5 preview, Tailwind v4, CSS, provider files, and configuration. Preserve this work and build on it.
- The generated gluestack files currently live in root `components/ui/`. Project architecture places design-system files in `src/components/ui/`. Normalize this once, before workers start, and update aliases/configuration together.
- Root layout imports `GluestackUIProvider` but does not render it.
- TypeScript and Babel currently resolve `@` differently. Root CSS import already fails type checking.
- Baseline typecheck fails with `TS2882` for `@/global.css`.
- Baseline lint cannot run successfully: no ESLint configuration exists, and Expo's attempted automatic setup fails with `Error: Was there a typo in the url or port?`.
- No authentication backend, test script, or test runner is configured.
- Bun exists at `/home/fawad/.bun/bin/bun`, but its directory is absent from the current shell PATH. Implementation commands must include that directory in PATH.

Do not reset, stash away, discard, or silently overwrite existing changes. Before implementation, review the exact diff and make an explicit baseline commit containing the existing relevant gluestack setup. Stage named paths; do not use indiscriminate staging. New unrelated user changes remain outside our commits.

## 3. Design contract

### Direction

Use a clean automotive marketplace identity: neutral surfaces, strong text, restrained deep orange primary actions, clear hierarchy, and limited decoration. Buyers appear first in role selection because the product centers on their requests. Do not select a role automatically.

Use a borderless visual style throughout. Separate sections with spacing, surface fills, and subtle soft shadows. Inputs, search, buttons, and role options have no decorative borders or underlines. Prefer gently filled inputs and softly elevated white surfaces over outlined boxes. Keep shadows lightweight and consistent across platforms; avoid heavy elevation or neumorphic effects.

Use deep orange as the primary accent, preserving the user's two updated design statements. Choose the exact orange shade and foreground pairing during foundation work so text and controls pass contrast checks. Define light-mode semantic tokens centrally. Screen code uses semantic tokens, never scattered raw colors.

Support light mode only in this phase, regardless of device or browser appearance. Configure Expo appearance, the gluestack provider, navigation surfaces, system bars, and web color scheme consistently for light mode. Disable automatic dark styling in the existing CSS so a dark system preference cannot change the app. Do not add dark tokens, dark variants, or a theme switch. Align splash and other configured brand surfaces with the deep orange direction where appropriate.

Use Manrope as the proposed contemporary font, with regular, medium, and semibold static files bundled locally. Preserve its license. Load through the existing `expo-font` package; provide a system-font fallback when loading fails. Avoid runtime font downloads and unnecessary font families. Test real Android and iOS family names rather than relying on synthetic weights.

Use one consistent outline icon family through gluestack `Icon` and its supported exports. Required meanings: email, lock, show/hide password, person, car, seller/store, phone, location, back, search, and clear. Add `lucide-react-native` only if the generated component does not supply the needed icons. Do not draw replacement icons or use emoji as controls.

### Component rule

All visual controls and layout primitives come from installed gluestack-ui components. Screen route functions compose those primitives directly. Do not introduce custom `AuthLayout`, `FormField`, `RoleCard`, `SearchBar`, button, input, typography, or other reusable visual wrappers.

Generated gluestack source is expected: the official CLI copies component implementations into the app. This is installation, not permission to hand-build replacement controls. Add components once during foundation work; workers consume that shared set. Nonvisual session hooks, validation utilities, theme tokens, Expo Router layouts, and necessary native platform containers remain allowed infrastructure.

Use React Native safe-area, scrolling, and keyboard containers only for platform behavior; gluestack supplies their visible contents. This avoids inventing inaccessible controls while allowing forms to work with the keyboard.

### Layout and behavior

- Single-column screens with 24-point side spacing where width allows, reduced to 16 on narrow phones. Cap form width near 440 points on tablet/web.
- One clear primary action per step. Buttons and input controls have at least 48-point touch height. Icon buttons have equivalent touch targets.
- Visible labels remain above inputs; placeholders show examples rather than replacing labels.
- Body and input text start near 16 points. Support font scaling and wrapping. Avoid fixed-height text containers.
- Use the established spacing scale: 4, 8, 12, 16, 24, and 32 points. Use restrained corners, borderless surfaces, and soft shadows.
- Keep focused fields and primary actions reachable with the keyboard visible. Allow scrolling on small screens and with large text.
- Use native autofill hints and suitable keyboards. Email has no auto-capitalization or auto-correction. Passwords allow paste and password-manager autofill.
- Validate after blur or submit; after an error appears, update feedback as the user corrects it. Focus the first invalid field on submit.
- Show inline error text, error state, and accessible announcement. Do not communicate errors or role selection by color alone.
- Web: visible keyboard focus through a distinct surface/shadow treatment, logical Tab order, keyboard submission, and accessible radio selection. Never remove the browser focus indicator without an equally visible replacement. Native: correct labels, roles, states, and VoiceOver/TalkBack reading order.
- Use pending/disabled button states only for actual submitted operations. Avoid artificial delays or decorative loading screens.

Reference study uses gluestack Input, FormControl, Radio, and Button examples for persistent field labels, inline validation, single-choice semantics, and primary action hierarchy. Apple text-field guidance informs keyboard and autofill behavior. These patterns are adapted to CarMatch rather than copied as branded layouts.

## 4. Screen specifications and acceptance criteria

### Login — `/login`

Composition: CarMatch wordmark as text; heading “Welcome back”; short product-oriented subtitle; labeled email and password; accessible password visibility toggle; full-width “Log in” button; “New to CarMatch? Sign up” link; concise demo notice.

- Email is required and validated after trimming. Password is required and must not be trimmed or silently changed.
- Preserve email when correcting a password error. Keep password hidden initially. Toggling visibility does not clear text or lose input focus.
- Valid submission starts a demo session. A new demo session requires onboarding. Already active completed sessions are directed to their role home by the central route gate.
- No fake “Forgot password” action without a real recovery service.

### Signup — `/signup`

Composition: matching brand treatment; heading “Create your account”; full name, email, and password; password guidance and visibility toggle; “Create account” action; login link; demo notice.

- Require a nonempty full name after trimming; permit one-word names, Unicode, spaces, apostrophes, and hyphens.
- Require a plausibly valid email. Explain signup password requirements before submission: 8–128 characters; no arbitrary uppercase/symbol rules.
- Do not add confirmation password, date of birth, marketing checkboxes, social login, or legal links without destinations.
- Valid submission creates an in-memory demo identity and opens onboarding step 1. No credentials are persisted or placed in URLs.

### Onboarding step 1 — `/onboarding/role`

Composition: “Step 1 of 2”; heading “How will you use CarMatch?”; gluestack RadioGroup with two vertically arranged choices; primary “Continue” action.

- Buyer first: “I’m buying a car” and “Post what you need and connect with relevant sellers.”
- Seller second: “I’m selling cars” and “Find buyer requests that match the cars you can supply.”
- Require one explicit choice. Selected state includes the gluestack radio's filled selection indicator, a tinted surface, and text context, without an outlined container. Continue opens step 2 and keeps the selected role in memory.

### Onboarding step 2 — `/onboarding/details`

Composition: back control; “Step 2 of 2”; heading “Add your contact details”; labeled phone and multiline address; short helper text; “Finish setup” action.

- Phone accepts a complete international number including country code. Permit common input separators, normalize before saving, and validate a reasonable international digit length. Use an explicit example such as `+92 300 1234567` without locking the product to Pakistan.
- Address is one required multiline field, with country/city/street guidance. Trim outer whitespace; do not claim geocoding or address verification.
- Back returns to role selection and preserves phone/address drafts. Changing role preserves contact drafts.
- Finish validates both fields, saves the complete profile atomically, and replaces the onboarding history with the selected role home.
- Visiting details without selecting a role returns to role selection.

### Seller home — `/seller`

- Search input appears at the top within the safe area. Use gluestack Input with search icon, visible/accessibility label “Search buyer requests”, placeholder “Search buyer requests”, and clear action when nonempty.
- Below search, show exactly “Welcome seller”.
- Search text and clear work locally. With no request dataset, do not fabricate search results or imply a live search service. A short helper can explain that requests will appear here when available.
- No request feed, filters, tabs, fabricated metrics, or extra action buttons.

### Buyer home — `/buyer`

- Show exactly “Welcome buyer” with the shared typography, surface, spacing, and safe-area handling.
- No search, request composer, card grid, or additional product functionality in this phase.

## 5. Routing and shared session contract

Planned route files:

```text
src/app/
  _layout.tsx                   # provider, font readiness, navigation guards
  index.tsx                     # central entry decision
  (auth)/
    login.tsx
    signup.tsx
  (onboarding)/
    onboarding/
      role.tsx
      details.tsx
  (home)/
    buyer.tsx
    seller.tsx
```

Keep business state and utilities outside `src/app/`:

```text
src/features/auth/              # demo-session.ts, validation.ts, focused tests
src/features/onboarding/        # validation.ts, focused tests
src/components/ui/              # only installed gluestack components
src/constants/                  # theme/font constants if needed
assets/fonts/                   # bundled Manrope files and license
```

The coordinator owns one small typed in-memory session module exposing `useDemoSession` and actions. It must not require custom visual wrapper components or a new state-management dependency. Freeze these exported names and types before workers branch:

```ts
type UserRole = 'buyer' | 'seller';
type DemoIdentity = { fullName: string | null; email: string };
type ContactDetails = { phone: string; address: string };
type DemoSession = {
  identity: DemoIdentity | null;
  role: UserRole | null;
  contactDraft: ContactDetails;
  onboardingComplete: boolean;
};
```

Required actions: `startDemoSession(identity)`, `setRole(role)`, `setContactDraft(details)`, `completeOnboarding(details)`, and `resetDemoSession()` for tests/development. The hook returns current session plus these actions. Login and signup validate password locally and pass only identity to session actions. The session module never receives or stores passwords.

State transitions:

1. No demo identity: login; signup remains available.
2. Identity, no completed profile: onboarding role, then details.
3. Complete buyer profile: buyer home.
4. Complete seller profile: seller home.
5. Wrong-role home, incomplete-profile home, or unauthenticated deep link: central guard redirects to the valid destination.

Install Expo Router protected-route guards using the SDK-58-compatible documented API. The guards use both session status and role. Let workers own ordinary forward/back navigation within their assigned flow; root owns cross-flow protection and entry decisions to avoid competing redirects.

Session state survives route changes in one app runtime. Reloading/restarting clears demo identity and profile; this is deliberate and documented. No local account database, token persistence, password storage, or claim of secure authentication. Production role authorization belongs on the future backend as well as in the client.

During foundation work, create only the minimal route scaffolding needed to keep isolated branches typecheckable with typed routes. Workers replace those assigned placeholders with real screens. Do not leave placeholders in the merged app.

## 6. Foundation before parallel screen work

The coordinator completes these small sequential changes on `codex/auth-foundation`, then commits a shared foundation that all four worker branches inherit:

1. Preserve reviewed pre-existing gluestack work in a distinct baseline commit. Keep `main` unchanged during implementation.
2. Align generated UI location and Babel/TypeScript aliases with `docs/ARCHITECTURE.md`. Fix the global CSS import/type declaration without disabling strict checks.
3. Render the installed GluestackUIProvider in light mode. Set Expo appearance and web color scheme to light, disable existing automatic dark CSS overrides, and align navigation/system surfaces. Verify NativeWind styles on a real rendered screen.
4. Reuse existing button and provider. Install missing official components: `box`, `vstack`, `hstack`, `heading`, `text`, `input`, `form-control`, `radio`, `textarea`, `icon`, and `pressable`. Install `progress` only if the step indicator uses it; “Step N of 2” text is sufficient. Inspect `bunx gluestack-ui@latest add --help` before choosing multi-component/path options. Pin/report the CLI version used and review generated changes.
5. Add local fonts and centralized deep orange/light-mode semantic theme tokens, including filled surfaces and soft shadows. Override generated decorative borders consistently. Verify normal, error, focus, disabled, and selected states remain distinct without borders. Confirm the app stays light when device/browser appearance is dark.
6. Implement the shared session contract, entry/protected routing, and minimal route scaffolds. Test state transitions and role boundaries first.
7. Set up SDK-compatible ESLint plus Expo lint config and a minimal Expo-compatible test runner for meaningful validation/session/routing tests. Use SDK-specific documentation rather than remembered package versions.
8. Run lint, typecheck, focused tests, dependency compatibility checks, and a Metro/web smoke test. Fix shared configuration issues before delegating.

All dependency installation uses `bunx expo install <package>` as required by project rules. Gluestack component generation uses its official `bunx gluestack-ui ... add` command. Review any CLI dependency edits against Expo compatibility. Keep Bun as the only package manager and preserve one lockfile. Do not blindly rerun gluestack initialization over existing work, downgrade frameworks, or create/edit native `ios/` and `android/` directories.

## 7. Four worker agents and branches

Use four workers on the lower model `gpt-6-luna`, with medium reasoning for these bounded tasks. Each receives the approved plan, repository instructions, exact worktree path, shared contract, design tokens, allowed files, verification commands, and stop conditions. Each reads caveman and the relevant frontend, implementation, testing, and git skills.

Concurrency constraint: this runtime has four agent slots including the coordinator, so at most three worker agents can execute at once. Create four isolated branches, run login/signup/onboarding concurrently, and dispatch the fourth worker as soon as a slot becomes free. The first three may continue until finished; there is no global wait before the fourth begins. Four simultaneously active subagents require a host concurrency limit of at least five, which cannot be changed through available tools.

Do not present four workers as having run simultaneously when the runtime cannot do so. If the host limit later increases, start all four together from the same foundation commit.

### Worker 1: Login

- Branch: `codex/auth-login`.
- Owns: `src/app/(auth)/login.tsx`, `src/features/auth/login-validation.ts`, and its colocated tests if login-specific helpers are needed.
- Consumes: installed gluestack components, font/theme contract, shared session actions.
- Acceptance: login requirements in section 4; valid submission reaches onboarding; malformed input stays on screen with accessible feedback.
- Verification: focused validation tests, lint/typecheck, keyboard/password toggle/manual navigation checks.
- Commit: `feat: add demo login screen`.

### Worker 2: Signup

- Branch: `codex/auth-signup`.
- Owns: `src/app/(auth)/signup.tsx`, `src/features/auth/signup-validation.ts`, and its colocated tests if needed.
- Acceptance: signup requirements in section 4; valid name/email/password starts onboarding without storing password.
- Verification: focused tests for empty/Unicode names, malformed emails, password boundaries; lint/typecheck; keyboard and visibility checks.
- Commit: `feat: add demo signup screen`.

### Worker 3: Two-step onboarding

- Branch: `codex/role-onboarding`.
- Owns: both `src/app/(onboarding)/onboarding/` screen files, `src/features/onboarding/validation.ts`, and colocated tests.
- Acceptance: explicit role selection; contact validation; preserved drafts when going back; successful finish reaches correct home and cannot navigate back into onboarding.
- Verification: focused phone/address tests, both role paths, back/change-role path, lint/typecheck, radio accessibility and keyboard checks.
- Commit: `feat: add role and contact onboarding`.

### Worker 4: Buyer and seller homes

- Branch: `codex/role-homes`.
- Owns: `src/app/(home)/buyer.tsx` and `src/app/(home)/seller.tsx`.
- Acceptance: exact welcome text; seller search at top with usable input/clear; no additional marketplace features.
- Verification: lint/typecheck; search input and clear; narrow/large-text/light-mode layouts; navigation to both homes through approved session flow.
- Commit: `feat: add buyer and seller home screens`.

Workers must not change `package.json`, `bun.lock`, root layout, entry routing, shared session code, theme/CSS, aliases/configuration, generated gluestack files, or another worker's files. They send integration needs to the coordinator. Missing shared dependencies are resolved centrally and synchronized deliberately; workers do not install independently.

Use managed isolated worktrees if available. If managed creation is unavailable, use ordinary worktrees under an approved writable location such as `/tmp/carmatch-auth-worktrees/`, outside the app source tree. Never switch a shared checkout's branch beneath another agent. Install dependencies per worktree from the frozen lockfile; do not symlink writable dependency directories between active workers.

## 8. Integration, review, commits, and merge into main

1. Each worker runs its checks, reviews its exact diff, and creates its scoped commit on its own branch. Report commit SHA, files, verification evidence, and limitations. A failing branch is fixed before being marked complete.
2. Coordinator inspects every branch, including component provenance, password handling, accessibility, and scope. Follow code-review-and-quality before merging. Resolve issues on the owning branch or in an explicitly labeled integration fix.
3. After all workers finish, create `codex/auth-integration` from the shared foundation. Merge all four worker branches with separate merge commits in this order: login, signup, onboarding, homes. This keeps ownership and history visible.
4. Resolve conflicts on integration, never by blindly selecting one side. Root-only changes happen here. Run the full validation gate and both role journeys.
5. Confirm all five requested screens replace scaffolds; no orphan routes or placeholder actions remain. Update project documentation where paths or demo behavior changed, and complete the checklist.
6. Merge the validated integration branch into local `main`. This includes each worker branch's committed history. The user has requested the final merge; no separate merge approval is needed after plan approval unless new scope or destructive conflict appears.
7. Preserve unrelated working changes and any commits added to main while workers run. If main advances, integrate its current state and rerun affected checks before merging.
8. Report final main SHA, four worker SHAs, checks, and any platform verification still outstanding. No push, deployment, or PR is requested.

Retain branches/worktrees until merge verification succeeds. Then archive managed worktrees or safely remove clean ordinary worktrees. Do not force-delete branches with unmerged commits.

## 9. Verification and completion gate

Expected commands after foundation setup, with Bun on PATH:

```sh
export PATH="/home/fawad/.bun/bin:$PATH"
bun install --frozen-lockfile
bunx expo lint
bunx tsc --noEmit
bun run test -- --runInBand
bunx expo install --check
bunx expo-doctor
bunx expo export --platform web
```

The test script and exact runner configuration are added during foundation work after checking the SDK 58 testing guide. Avoid coverage targets invented for this small phase, snapshot-heavy tests, or tests that merely mirror JSX. Focus tests on validation boundaries, session completion invariants, and route decisions. Do not weaken checks, suppress type errors, skip failures, or report commands that never ran.

Manual/runtime matrix:

- Fresh launch shows login. Signup/login links work. Invalid submission focuses and announces the first error.
- Valid login and signup each reach onboarding. Passwords never appear in route parameters, logs, session objects, or persisted data.
- Buyer role, valid phone/address, finish: “Welcome buyer”. Seller equivalent: search followed by “Welcome seller”.
- Step 2 back and changed role preserve drafts and use the newly selected destination.
- Direct links to details/home without prerequisites redirect correctly. Wrong-role home cannot remain active. Completed users cannot back into authentication/onboarding.
- Reload resets the demo flow, as documented. No false persistent-login promise.
- Password toggle, keyboard next/done, scrolling with keyboard, radio selection, clear search, screen readers, and web Tab/Enter work.
- All screens use the deep orange primary accent and light surfaces. With device/browser appearance set to dark, the app, navigation, form controls, and system bars retain the intended light-mode presentation.
- Controls and surfaces have no decorative borders. Soft shadows, spacing, fills, selection indicators, and error text preserve hierarchy and usable interaction states. Verify shadows are visible and not clipped on iOS, Android, and web where available.
- Verify phone widths 320, 390, and 430 points; tablet width 768; web width 1440. Check at least one large-text setting and long name/address input.
- Capture representative screen renders for visual review. Web preview supplements native testing; it cannot certify native keyboard, safe area, or autofill behavior.

Use a connected device/emulator or development build for iOS/Android runtime checks if available. If native execution is unavailable, state that limitation explicitly; do not call untested platforms verified. Browser fallback is sufficient for visual inspection only. No local Xcode/Android Studio installation or EAS cloud build is required by this phase.

## 10. Risks and decisions needing approval

- Four literal concurrent subagents cannot fit the current slot limit. The proposed four-branch, three-active-worker schedule is the executable alternative.
- gluestack and NativeWind are already prerelease versions. Validate the installed combination before screen development; do not silently migrate to a different UI system.
- Existing setup is uncommitted and currently fails baseline checks. Preserve it in a distinct reviewed baseline, then fix foundation defects on the feature branch.
- “No custom components” is enforced for visual components. Installed gluestack source, route screens, state hooks, navigation layout, and native keyboard/safe-area infrastructure are necessary and explicitly identified here.
- Country is unspecified. Use international phone entry and a freeform address; no country-specific assumption or geolocation permission.
- Demo state is memory-only. Backend integration, real returning-account login, secure token storage, recovery, and verification are a later phase.

Approval of this plan authorizes foundation work, these four worker assignments, their commits, integration checks, and the final local merge into main. Until approval, only plan documents are written.

## 11. Official references reviewed

- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/) and [Expo documentation index](https://docs.expo.dev/llms.txt).
- [Expo Router introduction](https://docs.expo.dev/router/introduction.md) and [authentication / protected routes](https://docs.expo.dev/router/advanced/authentication.md).
- [SDK 58 Expo Font](https://docs.expo.dev/versions/v58.0.0/sdk/font.md).
- [gluestack installation](https://gluestack.io/ui/docs/home/getting-started/installation) and [CLI](https://gluestack.io/ui/docs/home/getting-started/cli).
- [gluestack Input](https://gluestack.io/ui/docs/components/input), [FormControl](https://gluestack.io/ui/docs/components/form-control), [Radio](https://gluestack.io/ui/docs/components/radio), [Button](https://gluestack.io/ui/docs/components/button), and [Icon](https://gluestack.io/ui/docs/components/icon).
- [Apple text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields.md).
- [Manrope source and license](https://github.com/google/fonts/tree/main/ofl/manrope).

Read the specific SDK 58 page again when implementing each affected Expo/React Native API. Documentation links are evidence for this proposal, not permission to assume unverified signatures.
