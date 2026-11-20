# Workshop and role operations

## Access and navigation
Owner: all administration; Calling Data contains per-phase locks. Head: scoped Overview, team flow, and read-only calling desk. Leader: own members and work only. Members: only their assigned sheet. The same ID/password account mechanism supports Head, Leader and Member roles; Owner keeps native Sites authentication. Workshop files/content/schedules are Owner-only. Participant links open only that participant’s assignments.

## Four assignments
Add original questions in Workshop (gu/hi/en), configure four session end times and each assignment’s start/end in IST. A1 is four-option profile input; A2–4 accept typed answers or up to eight notebook photos (JPG/PNG/WebP or typed-answer PDF, 8 MB each). No separate completion Google Form. Complete questions/options are required before publishing. By default A1 has no session gate, A2 after Session 1, A3 after Session 2, A4 after Session 3; Owner can change all gates. End date defaults to four days after the last configured session and can be changed to three or another chosen date. Nothing is published until the Owner sets it.

Assignment dates/session gates are enforced server-side. Each successful submission transaction updates the same During contact’s four Done flags and stores answers/file IDs separately. Reassigning a contact/member does not break completion tracking. During staff can review their scoped submissions. Profile scoring rules have not been supplied, so no personality scores are invented.

## Private files
R2 binding FILES stores Owner workshop materials separately from participant photos. Every download is authorized; materials require Owner identity, photos require the personal participant link or scoped staff access. No public R2 URLs. No uploaded PPT or real assignment content was supplied in this conversation.

## Import, connection and network
Calling Data has India and International upload/allocation choices for each phase. Mission imports use normalized, staged master tables; During imports use registered contacts with first/repeater metadata. Country/group matching remains mandatory; India uploads reject explicitly non-India countries. Direct CFL dashboard sync is pending and is labelled as such under Data & connections.

Member after-call drafts and participant answer/photo drafts use device-local IndexedDB; success is never shown before the server confirms. Offline Submit/Save can be retried. This does not guarantee fully offline calling, initial page loading without internet, or 100% network uptime. Core data is hosted in D1/R2 and does not require the Owner’s computer to remain on.

## Reminders
Announcement opportunities/reminders only appear from one calendar month before the announced PAW date through its first date. The existing source-refresh automation checks quietly outside that window. It never contacts third parties or marks an announcement done. Currently advertised 13 Feb 2027 means 13 Jan 2027 window start; date changes recompute the window.

## Verification and rollout
Automated tests use synthetic contacts and cover role isolation, private file routes, publishing/session/date gates, invalid/missing options, typed/photo submissions, cross-participant file rejection, close dates, repeat submission handling, automatic member-sheet Done, grouped international allocation and the separate staff login flow. Real participant files and question content were not seeded. The owner requested shared staff login on 19 November 2026; automatic approval review rejected changing the Site audience to Public, so external entry remains pending explicit audience approval. The public entry shell has no team records; role and participant APIs retain server-side authorization. The native audience change is performed only after the authenticated version is deployed.
