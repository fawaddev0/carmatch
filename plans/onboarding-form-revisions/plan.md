# Authentication and onboarding form revisions

Status: Approved; implementation complete without verification. The user's instruction not to test remains in effect.

## Changes

1. Update login, signup, and contact forms to show persistent labels inside taller input surfaces. Retain accessible input names, existing validation, password visibility controls, keyboard behavior, and error messages. Center the signup content and account link together while preserving scrolling on smaller screens.
2. Apply the requested login and signup copy removals and change the login link prompt to “Don't have an account?”.
3. Replace the step text on both onboarding screens with two separated progress segments. Convey the current step to assistive technology. Simplify role choices to “Buyer” and “Seller”, remove their descriptions and shadows, and preserve explicit radio selection.
4. Replace the contact form's international number with a separate, fixed +92 country-code field and a local phone field. Store the normalized complete number. Replace the address field with province, dependent city, and free-text address fields. Offer Sindh, Punjab, Balochistan, and KPK; maintain a local, clearly scoped list of cities for each province. Reset the selected city when its province changes and preserve all drafts when navigating back. Validate required fields and save province, city, and address in the in-memory profile.
5. Remove the visible “Search buyer requests” wording from seller home while keeping search and clear controls accessible by name.
6. Update the session types, validation, and relevant documentation to match the new contact fields. Keep the existing memory-only demo behavior.

## Constraints and verification

Use existing gluestack controls and shared theme. Keep forms usable on small screens and with keyboards; no new backend or address verification. A finite local city list will not cover every Pakistani locality, so include an “Other” option with a free-text city field to avoid blocking users outside the listed cities.

Per the user's instruction, do not run tests, lint, typecheck, builds, or runtime checks. Report that changes are unverified. Do not merge into main while the earlier integration remains unverified.
