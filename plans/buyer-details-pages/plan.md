# Buyer request and offer details

## Scope

Add buyer-facing request and offer detail pages using the existing mobile design system and local demo data. Preserve current uncommitted work.

## Tasks

1. **Buyer request details**
   - Connect each buyer Home request card to the existing request details route.
   - Reuse the seller request details presentation, showing the same request fields and budget. Allow buyers to view only their own requests; keep the seller-only Send offer action for sellers.
   - Verify navigation, ownership restrictions, missing requests, and seller behavior.

2. **Buyer offer details**
   - Connect View offer to a protected offer details route, resolving only offers linked to the signed-in buyer and their requests.
   - Display a full-width main image and up to four equal-width photo tiles, with a clear empty state when photos are unavailable. Show the car title, seller price, and a comparison checklist for available shared specifications. Mark mismatches and unavailable data accurately.
   - Show Accept and Reject buttons on one row. Store decisions in session-scoped offer state, update buyer cards and seller offer lists consistently, and prevent repeat decisions for resolved offers. Existing fixtures reset when the app session resets.
   - Verify photo counts, comparisons, ownership restrictions, missing offers, and decision state across navigation.

3. **Validation and documentation**
   - Check mobile and web layouts and accessibility labels where practical; run focused checks for comparison and decision behavior.
   - Run project lint and TypeScript checks, and update architecture documentation for new routes and session state.

## Implementation notes

- Request details currently has a seller-only route guard and seller-specific offer action. Reuse its presentation while separating role-specific behavior.
- Offer fixtures currently have no shared mutable state, and some offers lack photos or specification fields. Do not infer missing values or claim they match.
- Follow Expo SDK 58 versioned documentation before implementation, as required by project instructions.
