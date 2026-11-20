# Member ID / password login

The Owner retains native ChatGPT/Sites identity. Member credentials are a separate, deliberately requested app login and are bound to exactly one active member and batch. Owner authenticates through /owner; member login is /member-login. Leader tags do not grant access.

- Owner creates/resets/disables an account from Login on a saved member card. Member IDs are unique; email is required for new shared-login accounts; existing trial IDs remain compatible. Random temporary passwords are returned once and are not stored in plaintext. No emails or invitations are sent automatically.
- First login requires a personal password of 12–128 characters. PBKDF2 SHA-256 uses a random salt and 100,000 iterations (Cloudflare WebCrypto limit). Password changes/reset invalidate prior sessions.
- 256-bit opaque sessions are hashed in D1. __Host- cookies are Secure, HttpOnly, SameSite=Lax, path /. Sessions expire after 12 hours. No credentials or sessions are put in localStorage. Each API request rechecks active membership, batch, role and lock.
- Custom member sessions override any browser Owner identity, never map by an account email to the Owner, and cannot call Owner APIs. The session's batch is fixed server-side. Existing call/remark gates apply to real member calls.
- Login and password change are origin checked and rate limited by username and IP. Owner reset is the recovery path.
- Temporary MEMBER_SETUP_KEY/EXPIRES/ID/BATCH runtime secrets allow a scoped, private, one-time provisioning operation, then must be removed. No setup keys are in Git.

The owner requested a shared team login on 19 November 2026. The exact Public audience change was rejected by automatic approval review and remains pending explicit approval. The authenticated app version is deployed, but the Site still has Owner-private/custom audience. The /member-login entry supports Email/password and resumes an existing session; Head, Leader and Member receive server-authorized pages. The external page is public after the native audience change; all team data requires application authentication. New login accounts are created only by Owner. The one-time setup secrets were removed before rollout. Public CFL source-cache reads use /api/cfl-public-events; unauthenticated POST /api/events/refresh is denied. Participant personal links remain independently scoped.

Tests cover actual login, password change, secure session properties, reset/disable/logout revocation, rate limits, CSRF, wrong-member reads/writes, owner-email confusion, scoped provisioning and no plaintext password persistence. The test database contains synthetic records only.

One identity may be linked to the same named person’s approved memberships in multiple batches/phases. Passwords are shared across those memberships, never across different people. The open phase and latest eligible batch determine the scope; roles are read from server roster records, never from the login form. Active call sessions retain their current member until completion. Disabled people are ineligible. Owner links are explicit and mismatched names on an existing email are rejected.

Team & roles includes an Owner-only bulk CSV email preview. Unmatched, ambiguous, duplicate-person and invalid email rows must be corrected before confirmation. Results include one-time passwords only for new identities; existing credentials are retained. Credential exports are generated in the Owner browser, not stored on the server or emailed automatically.
