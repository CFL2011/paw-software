# Live PAW release — 25 December 2026

Deployed application source e927359 (includes eb3547d redesign v2 and 582c5a9 multi-destination CFL sync/removal) to https://paw.coachforlife.in/. Hostinger shows paw-calling-contacts.zip Completed / Current at 18:58:32 IST. Node24, npm build, output directory ., entry scripts/hosted.mjs and seven existing environment values were preserved. Archive SHA-256: b08fa3bb252a2ee0136371127be0cb2e2bb0834fe7a8e39c3c54ac5ee2cd0040.

Pre-deployment SQLite backup: /home/u583490152/.paw-team-hub/before-release-e927359-1798205252083.sqlite. integrity_check=ok. Baseline main PAW-30:41 contacts, PAW CHECK:0, all batches including archives:44.

## Live verification

- Connected the source shown in the user's screenshot (PAW-30 / All batches) to existing PAW CHECK, ID 4d6c7b59-c02d-4af0-803d-ae382fcd2cea, using the actual owner UI. Imported41 independent destination copies. Original PAW-30 remains connected to Main Batch with41. No synthetic registration or calling note was added.
- Compared every original contact ID and member/calls/notes/status/welcome/assignments/after-call remark/registration remark/next/callLog against the pre-deployment snapshot: missing0, changed calling work0. All85 contacts = original44 + new destination41. Duplicate source registration links within any PAW batch:0. Database integrity_check=ok, normalized runtime/master rows remain0 as before.
- Repeated Sync now retained41/41. Subsequent unprompted minute sync successes at19:01:07 and19:02:08 IST, result created0/existing82/skipped0, verify cron progressed and did not duplicate destination records. No cron, DNS or hosting-secret changes.
- Mission Data Allocation: zero CFL panels and zero Connect buttons. During: connection summary, Connect / view batches, received data, Sync now and Remove Dashboard data visible. Removal dialog shows selected PAW CHECK and41 records; confirmation button disabled until the exact batch name is entered. Canceled without removing live data. Actual removal/race behavior is covered by isolated SQLite tests.
- Normal owner password login200, authenticated main and PAW CHECK state APIs200, role owner,41 contacts each; CFL status200/configured=true. Credentials and session values were neither exposed nor recorded.
- ICL Desk new header renders role/name/contact, explicit Contact number not added and Not assigned yet states. Live PAW-30 currently has one head with no saved number and no leaders/members; PAW CHECK has no head/leader/member. No names or numbers were invented. Complete three-role contact display and cross-team scoping passed synthetic API/browser tests. Actual staff profiles must be configured before those details can display.
- Live redesign computed navy rgb(20,59,92), active lime rgb(166,214,58), body14px, table cells13.5px match supplied formatting. Mobile viewport390x844: document width390, no page overflow. Viewport reset after check. Daily Posts and its three PNG download controls remain present.
- Left live PAW CHECK / During / Data Allocation open for the user.

Regression/build evidence:74 tests passed before deployment; no application code changed during deployment. Production400-user load was not run in this release. Historical isolated calling load evidence remains in audit/calling-load-fix.

GitHub push remained blocked by the previously observed403 for yogeshkukadiya92-stack; local commits and full source bundle are preserved. Live deployment is complete independently of that repository permission.
