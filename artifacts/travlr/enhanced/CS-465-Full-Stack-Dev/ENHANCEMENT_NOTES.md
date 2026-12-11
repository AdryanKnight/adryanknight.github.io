# CS 499 Milestone Two — Software Design and Engineering

Original project: CS 465 Travlr full-stack application. This directory is the enhanced copy; the original is included separately in the submission ZIP.

## Changes
- Added `app_api/utils/trip-validation.js` with a reusable allowlist and validation for trip create/update requests.
- Refactored trip controller to use centralized validation, consistent HTTP responses, partial updates, duplicate handling, and non-disclosing server errors.
- Removed the default JWT signing secret. Set `JWT_SECRET` before running registration/login and authenticated routes.
- Verify JWT header declares `HS256` and `JWT` before signature verification.
- Prevented raw error text from being interpolated into HTML error pages; API errors return JSON.
- Enforced a unique trip-code index at the schema level (existing duplicates must be resolved before index creation).
- Added `.env.example`, `.gitignore`, and dependency-free validation tests.

## Running
1. Install project dependencies with `npm install` (requires network access).
2. Start MongoDB, set `JWT_SECRET` to a long random value, and optionally set `DB_HOST`.
3. Start the Express server with `npm start`; the Angular admin app remains a separate project in `app_admin`.
4. Run `npm test` for pure JavaScript input validation tests (does not require MongoDB).

## Compatibility considerations
- Existing signed-in users must sign in again if the JWT secret changes.
- The API no longer accepts arbitrary trip properties, invalid trip codes, or changes to the code on update.
- The original app's trip `start` field is stored as a date, so create/update accepts ISO-like date strings.
- No production MongoDB integration or browser end-to-end test was performed in this offline workspace.
