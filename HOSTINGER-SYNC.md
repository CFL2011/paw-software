PAW registration sync deployment

The original local launcher still runs with npm start. For Hostinger use the
prepared deployment/paw-hostinger.zip (its npm start runs scripts/hosted.mjs).
Node 24+, build command npm run build, start command npm start.

Required server environment:
PAW_PUBLIC_ORIGIN=https://<staging-hostname> (later https://paw.coachforlife.in)
PAW_OWNER_EMAIL=<owner email>
PAW_DATA_DIR=/home/u583490152/.paw-team-hub
CFL_BASE_URL=https://dashboard.coachforlife.in
CFL_PAW_API_KEY=<same random 32+ character secret as CFLDashboard>
PAW_SETUP_TOKEN=<different random 32+ character one-time setup secret>

Keep secrets out of frontend variables, repository, ZIP and URLs. Configure
CFL_PAW_API_KEY on CFLDashboard GHCR in Coolify, then deploy that configuration.
No source database writes or public database port are required.

After deploying, open /setup and manually create the owner password with the
configured owner email and setup token. Setup rejects further attempts once
an owner credential exists. Remove PAW_SETUP_TOKEN from runtime configuration
after setup. Login at /owner-login.

Hostinger cron: every minute, run Node 24 using this site's environment file:
/opt/alt/alt-nodejs24/root/bin/node --env-file=/home/u583490152/domains/<hostname>/hbuilds/config/.env /home/u583490152/domains/<hostname>/hbuilds/current/nodejs/scripts/hosted.mjs --sync-once

Confirm actual paths in hosting before saving the cron. Test the configured
persistent data directory by restarting/redeploying and verifying that owner
login, workshop IDs and participant counts remain. Back up paw.sqlite using
SQLite backup APIs. Include local_files, local_uploads, local_parts and
workshop_files together. Keep the deployment's scripts/local-files.mjs alongside
scripts/hosted.mjs. The app creates the extra SQLite tables at startup.

Owner Materials accepts files through 4 GiB. The hosted client sends files
over 4 MiB in 4 MiB parts. Keep the page open until upload completes.
Retries of the same part are safe. Interrupted uploads that have been idle
for 24 hours are cleared when a new multipart upload starts. SQLite may
reuse the freed pages without shrinking its database file. Allow disk space
for each file, the WAL, snapshots and normal app activity. Upload writes
stop near the last 128 MiB of free space to protect other PAW operations.

Verification: owner POST /api/cfl-sync, then GET /api/cfl-sync. First successful
backfill must show PAW-30 with all 37 source registrations (or the current live
count). Repeat sync must create 0 participants. Confirm a later real registration
appears in its matching workshop through cron without opening the website.

Matching uses stable CFL workshop ID and registration ID, then normalized phone
within the same workshop's During team. Existing unique workshop names can be
linked once; ambiguous names fail closed. Synced records preserve call notes,
member allocations and assignment progress. Archived mappings fail closed.
No registrations are deleted. Invalid phones are counted as skipped for review.

Deployment verification — 2026-12-17
Production: https://paw.coachforlife.in (Hostinger Node 24).
Owner login: /owner-login; the existing SQLite owner credential was preserved.
Canonical PAW-30 workshop: 433124ca-3b06-4078-bab1-5e179f9cea34, mapped to
PAW batch main. Verified 37 contacts and 37 unique CFL registration IDs.
The complete selected feed contains 40 registrations (the other 3 are in the
separate PAW ICL Member for Batch 30 workshop). Repeated production sync:
created=0, existing=40, skipped=0. Production cron schedule: * * * * *.
Its environment and script paths now use domains/paw.coachforlife.in/hbuilds/.

The source export previously preferred the stale registration-link label PAW 29.
CFLdashboard commit ad39684fd60e6bedd2792c2f06aedd42a26a89ff now prefers the
canonical workshop master name. Its build and Coolify deployment succeeded.
The PAW importer follows source label changes while preserving owner custom labels
and existing workshop/registration identity, calling notes and assignment work.

The old PHP subdomain mapping was removed with the user's explicit approval.
Only its default.php existed in the legacy /public_html/paw folder; files remain.
Backup: /home/u583490152/.paw-migration-backups/paw-subdomain-before-node-20261217.tar.gz
The production SQLite database remains outside all domain/deployment folders at
/home/u583490152/.paw-team-hub/paw.sqlite.

Targeted sync tests and hosted-auth checks passed. The broader suite has an
unrelated pre-existing test-shared-login.mjs failure (rosterEmailRows is absent).

Owner password recovery
The hosted /owner-reset page accepts an administrator-issued one-time code.
From the authenticated Hostinger terminal, issue the code with:
/opt/alt/alt-nodejs24/root/bin/node --env-file=/home/u583490152/domains/paw.coachforlife.in/hbuilds/config/.env /home/u583490152/domains/paw.coachforlife.in/hbuilds/current/nodejs/scripts/issue-owner-reset.mjs

The code is valid for 15 minutes, is stored only as a SHA-256 hash, is scoped to
the already-configured owner account and is consumed atomically with credential
replacement and owner-session revocation. The existing password remains active
until a valid reset succeeds. Reissuing invalidates any previous reset code.
The owner must enter the code and their new 16–128 character password directly
on the HTTPS reset page. Never put codes or passwords in chat, URLs or git.
Reset/hosted-auth integration tests cover expiry, replay, CSRF, wrong owner,
body limits, concurrent use, old-session revocation and actual new-password login.

### Owner password in Hostinger
After initial Owner setup, optionally configure `PAW_OWNER_PASSWORD` (16–128 characters) in the site's server environment and redeploy. It applies only to the existing account matching `PAW_OWNER_EMAIL`. Changing it replaces the salted password hash, revokes that owner's sessions and outstanding reset codes; an unchanged value preserves sessions. It is never sent to the browser or logged. While configured, use the hosting environment and redeploy to change/recover this password; one-time reset cannot override it. Leave the variable absent/empty to keep normal password reset behavior. Hosting administrators can view this secret, so restrict hosting access.

Batch selection and daily visibility
Master Data > Upload file now offers Excel/CSV or CFL Dashboard. The owner can
select all batches in a source workshop or one stable source batch ID, and choose
an existing PAW batch or create a new one. The first explicit selection enables
selection mode: existing links keep syncing, but unseen workshops no longer create
PAW batches automatically. The same source scope can connect to multiple PAW software batches. Each destination has independent contact IDs, calling notes, allocations and assignments; repeated sync deduplicates within that destination.

The CFL source remains GET /api/v1/paw, now with workshop.batches and registration
batchId/batch/isRepeater/updatedAt. Unknown legacy batch membership is explicitly
unresolved rather than guessed across multiple batches. A single legacy workshop
without structured batches exports a stable <workshopId>:default batch. Optional
workshopId, batchId, updated_since, limit (1–5000) and numeric cursor are supported.
Records with unknown update time always remain in incremental results. PAW uses
full snapshots, not timestamps or paged deltas, so edits/removals are not missed.

During-team controls are shown only in the During workspace. The owner-only POST /api/cfl-remove-data endpoint requires the exact destination batch name, source connection and current count. It removes only that destination’s Dashboard-imported During records and disconnects its sync, preserving manual records, Mission data and other destinations. Active calls prevent removal. Root deletion and normalized activity cleanup are atomic and use a stable global revision.

Owner-only endpoints: GET /api/cfl-sources returns source metadata/counts only;
POST /api/cfl-connect atomically saves a selected connection and its backfill;
GET /api/cfl-sync?batch=<PAW id> returns status and latest 100 received contacts.
The existing minute cron imports future registrations even when the app is closed.
Master Data and Data Allocation show registered-today, imported-today, linked total,
last successful sync (IST), a five-minute stale warning, and received-record details.
Status refreshes every 30 seconds while those pages are open and no modal is open.
Refresh allocation reloads the actual allocation list. Initial legacy contacts have
no invented import date; the UI labels them Previously synced.

Source profile changes preserve local notes/assignments. A single-registration
transfer between connected scopes moves the contact and clears its former member
allocation; notes/progress are retained. Shared-registration or phone conflicts fail
closed for review. A record removed from a complete source snapshot is flagged for
review and retained in PAW. No local calling history is deleted by source removal.

Calling storage and rollback (2026-12-24)
The hosted launcher atomically installs revision/normalized-calling migrations
0012 and 0013 on startup and on cron invocations, including existing databases.
Call state, session receipts and activity now persist in calling_records,
calling_sessions and calling_activity; the root document retains profiles and
allocations. Full SQLite backups include these tables. Do not restore only the
app_state row or deploy an older release directly after new calls have occurred.

To revert to legacy code: enter maintenance, stop all application/cron writers,
ensure no active calls, then use Node 24 to run
`node scripts/materialize-calling-runtime.mjs /absolute/path/paw.sqlite`.
The tool creates a SQLite backup, atomically materializes the calling fields into
app_state and clears normalized rows; it refuses active calls. Keep the backup
and verify notes before deploying old code. Resume writers only after verification.
Normal deployments retain the external PAW_DATA_DIR database and minute cron.
