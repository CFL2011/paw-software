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
SQLite backup APIs, including uploaded local_files stored in that database.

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
