# PAW weekly release — 24 December 2026

Functional release deployed to https://paw.coachforlife.in at 17:21:04 IST, Hostinger status Completed / Current, ZIP paw-weekly-stability.zip (6,813,672 bytes). Source integrates PAW remote main 76db8d2 and CFL/hosted runtime branch 14c08d3, with software-only batch cleanup and scoped call writes. No production load traffic was generated.

## Completed and verified

- Daily Posts: all-role navigation retained; three cards; Gujarati/Hindi/English quote translations; refresh changes headlines/body/portrait set; IST day rollover covered by tests. All three downloaded live PNGs are 1080×1350; independent ZXing decoding returned the exact official PAW-30 registration URL. Evidence: qr-verification.json. Live browser confirmed translated poster text and changed all three quotes after Refresh.
- Multiple placements: latest member-auth, roster UI and placement selector retained. API tests cover same email across phases/leader placements, canonical name, duplicate prevention, member/head placement selection and scope isolation. Obsolete rosterEmailRows test replaced with tests of the current imported-roster API; member-auth placement coverage retained.
- Actual production Owner credentials verified through normal HTTPS login before and after deployment: HTTP 200; state role owner. Values/session cookie never printed. Verification session logged out after use.
- PAW-30 live root has 40 actual registrations, 0 today / 0 imported today, no missing/unresolved records. Source Main Batch remains connected. Top application batch list contains only PAW - 30. Auto sync observed succeeding at 17:26:10 IST, 60-second interval. Existing archived Dashboard-only batches retain their records.
- Backup created before deployment: /home/u583490152/.paw-team-hub/before-weekly-release-1798112882253.sqlite. Persistent DB and hosting environment retained.
- Call updates now compare the specific contact and caller's active session, not the global root revision. SQL updates preserve unrelated callers and root fields; normalized Mission records/root session update commit together. Stale same-participant writes reject; remark receipt replay does not increment call count twice. Legacy clients require a current global revision; new UI sends contact version and session ID.
- Functional concurrency: 400 different contacts at one initial global revision, 400/400 call starts and 400/400 remarks first-attempt successful; durable notes/call counts/logs verified. Wrong-owner, stale-version and wrong-session requests rejected. Full automated suite: 56 passed, 0 failed.

## Load result — NOT READY at the 400-user target

Local Mac, Node v26.4.0, in-memory SQLite, Locust 2.48.0. This is not Hostinger Node 24 capacity evidence. Each account was a distinct pre-seeded authenticated member session; 10,000 entirely synthetic contacts, 400 members, 25 contacts/member; no real records, messaging or remote providers. Each journey fetched its sheet, started a call, fetched active call, saved remark, then re-read the sheet; think time 3–5 seconds. Accounts/notes were scope checked. No request retries were counted as success.

| Mode | Load | HTTP requests / failures | Start / remark successes | p95 start / remark / read | p99 start / remark / read |
|---|---|---|---|---|---|
| Native During | 400 VUs, ramp 40/s, 60s + drain | 2407 / 877 read connection errors | 306 / 306, 0 write conflicts | 3.5s / 3.4s / 56s | 5.6s / 5.4s / 80s |
| Normalized Mission | 400 VUs, ramp 20/s, 65s + drain | 17573 / 3 read connection errors | 3514 / 3514, 0 write conflicts | 1.2s / 1.2s / 1.2s | 1.7s / 1.8s / 2.2s |

Five-user smoke runs passed with no HTTP errors. All 400 Mission members completed at least one call. Final SQL readback (including smoke/drain) found 3529 Mission calls/logs, valid member-specific notes and zero active calls; native readback found 319 calls/logs and zero active calls. Native mode reached only 164 distinct contacts. No lost or double-counted persisted writes were detected. Counts in HTTP CSV exclude initial smoke and may differ from final integrity totals because drain/readback includes completed in-flight work. See raw CSV/log and integrity files for exact counts.

Measured backend event-loop p95/max: native 227ms/4593ms, Mission 106ms/1907ms. Final RSS approximately 353MB native / 301MB Mission. Native root stores the full contact collection in one JSON document, so every authentication/state read and JSON call patch processes the collection. Sustained native read throughput and transport failures remain unresolved. Read errors are reported as failures, never reclassified as success. The generator and target ran on the same Mac; generator CPU/headroom and production DB/IO capacity were not measured. No frontend-under-load cohort, sustained longer soak or production load was run, so neither mode establishes production readiness.

Remaining: profile and reduce full-root native reads/writes (or normalize During storage with a tested migration), repeat representative 300/400-user load with backend/generator monitoring and then staging/Hostinger-equivalent infrastructure. Only after a passing staging envelope should a specifically authorized production test be scheduled. Rollback is the previous Hostinger deployment; no destructive schema migration was made.

## Source API follow-up

Batch list, selected batch IDs, bearer access, registrations, full snapshot and cursor/update query contract are implemented. PAW-30 sync is already operational, so do not request the whole API again. Production API probe returned HTTP 200, confirmed country field absent and REG-38068 test registration absent. Current source export lacks explicit country; India is inferred only from a valid +91 number and international country remains unknown. Reliable international country and guaranteed updatedAt should be requested; draft is in YOGESH-API-FOLLOWUP.md. Existing full snapshot avoids losing records with unknown updatedAt.

Git commit: 2ca157d (merge). GitHub branch push was rejected with HTTP 403 for yogeshkukadiya92-stack against CFL2011/paw-software. Live Hostinger deployment succeeded independently. Full source/history saved as paw-weekly-stability.bundle alongside the deployed ZIP; do not deploy the old remote main over these integration changes.

Post-load recovery: five-member HTTP workload rerun after the 400-user diagnostic; see paw-master-recovery CSV/log and SQL integrity readback.
