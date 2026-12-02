> Visual requirements superseded by [Airbnb design migration](../airbnb-design-migration/plan.md). Behavior requirements remain relevant.

# Authentication and onboarding implementation checklist

Status: Implementation in progress. User approved the plan, then requested no further testing. Integration is not ready to merge because browser inspection found broken styling.

## Approval

- [x] Inspect architecture, conventions, current routes, dependencies, and git state.
- [x] Confirm frontend demo authentication with the user.
- [x] Record baseline lint/typecheck failures and existing local gluestack work.
- [x] Define screen behavior, design contract, shared state, ownership, and merge sequence.
- [x] User approves plan and acknowledges the runtime concurrency limit.

## Foundation — coordinator, `codex/auth-foundation`

- [ ] Review and preserve relevant pre-existing changes in an explicit baseline commit.
- [ ] Align UI source location and Babel/TypeScript aliases; repair CSS declarations.
- [ ] Render the existing gluestack provider in light mode, align Expo/web appearance, disable automatic dark CSS, and verify generated styles.
- [ ] Install required official gluestack components centrally.
- [ ] Bundle licensed Manrope font files and define accessible deep orange/light-mode tokens.
- [ ] Define borderless filled surfaces and soft shadows; override generated decorative borders while preserving visible focus and selection.
- [ ] Add the nonvisual typed demo session contract and focused invariant tests.
- [ ] Add entry/protected routing and minimal typed-route scaffolds.
- [ ] Configure SDK-compatible lint and meaningful test tooling.
- [ ] Pass lint, typecheck, tests, dependency checks, and rendered smoke check.
- [ ] Commit shared foundation; record SHA before branching workers.

## Worker 1 — login, `codex/auth-login`

- [ ] Create isolated worktree from shared foundation.
- [ ] Compose gluestack login screen with accessible fields/password toggle.
- [ ] Add validation and connect the frozen demo session contract.
- [ ] Verify invalid/valid submission, signup link, keyboard, and focus.
- [ ] Pass checks; review scoped diff; commit and report SHA.

## Worker 2 — signup, `codex/auth-signup`

- [ ] Create isolated worktree from shared foundation.
- [ ] Compose gluestack signup screen with name/email/password guidance.
- [ ] Add validation and connect the frozen demo session contract.
- [ ] Verify name/password boundaries, navigation, keyboard, and focus.
- [ ] Pass checks; review scoped diff; commit and report SHA.

## Worker 3 — onboarding, `codex/role-onboarding`

- [ ] Create isolated worktree from shared foundation.
- [ ] Compose accessible buyer/seller radio selection and step indicator.
- [ ] Compose contact fields with phone/address validation.
- [ ] Verify preserved drafts, changed role, and both completion destinations.
- [ ] Pass checks; review scoped diff; commit and report SHA.

## Worker 4 — homes, `codex/role-homes`

- [ ] Dispatch fourth worker as soon as one of the first three releases its slot.
- [ ] Create isolated worktree from the same shared foundation.
- [ ] Compose minimal buyer home with exact welcome text.
- [ ] Compose seller home with search input/clear and exact welcome text.
- [ ] Verify layouts and interactions; pass checks; commit and report SHA.

## Integration — coordinator, `codex/auth-integration`

- [ ] Receive all four committed worker results and inspect their diffs.
- [ ] Review accessibility, gluestack provenance, state boundaries, and scope.
- [ ] Merge login, signup, onboarding, and homes with separate merge commits.
- [ ] Resolve integration issues; remove all route scaffolds.
- [ ] Pass lint, strict typecheck, focused tests, dependency checks, and web export.
- [ ] Verify signup/login, both role journeys, back behavior, and deep-link guards.
- [ ] Review narrow/tablet/web, large-text, light-mode, and error-state renders.
- [ ] Confirm the app stays light when device/browser appearance is dark; verify deep orange primary actions and contrast.
- [ ] Verify borderless styling, subtle unclipped shadows, and visible focus/error/selection states across available platforms.
- [ ] Verify native runtime where available; record any untested platform behavior.
- [ ] Update architecture/demo behavior documentation.
- [ ] Merge validated integration branch into local main while preserving unrelated work.
- [ ] Verify final main; record main SHA and four worker SHAs.
- [ ] Archive/remove safe clean worktrees after final verification.

## Evidence to record during implementation

- Baseline preservation commit: `4d7845a`.
- Foundation commit: `929b5b4`; shared fixes `b6c7441` and `c93093a`.
- Login commit: `ee54e80`; worker typecheck, lint, and focused tests passed before the request to stop testing.
- Signup commit: `38baf6c`; worker typecheck, lint, and tests passed before the request to stop testing.
- Onboarding commit: `a767df5`; worker typecheck, lint, and tests passed before the request to stop testing.
- Homes commit: `b870b48`; checks not run after the request to stop testing.
- Integration commit and final checks: pending.
- Main commit: pending.
- Browser inspection found missing styling; native runtime and screen-reader checks remain unverified. No further checks were run after the user requested no testing.
