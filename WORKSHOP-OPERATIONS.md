# Workshop and role operations

## Access and navigation
Owner: all administration; Calling Data contains per-phase locks. Head: scoped Overview, team flow, and read-only calling desk. Leader: own members and work only. Members: only their assigned sheet. The same ID/password account mechanism supports Head, Leader and Member roles; Owner keeps native Sites authentication. Workshop files/content/schedules are Owner-only. Participant links open only that participant’s assignments.

## Four assignments

In Assignment Management, share the permanent link for the relevant batch and assignment. Anyone can complete Assignments 1–4 without a workshop registration. Participants enter a name and a mobile number or email. Assignment 1 calculates a personality profile. Assignments 2–4 accept typed answers or notebook photos for owner review.

Permanent links for non-archived batches are always open, including when personal links have no schedule or an expired schedule. Edits to complete questions appear on the public link. The owner can review submissions and photos marked **Public link** in Assignment Management. The public form does not add people to the calling pool or change registration counts.

Use the same browser, name and phone number to return to submitted work or pending photos. For email-only entry, use the same name and email again. A private random browser key keeps publicly entered details separate from existing workshop participants. Another device or cleared browser storage starts a separate record. Anyone sharing the same browser profile and the same details can resume that record, so participants should use their own browser profile.

Use personal links for work that should update an assigned During participant’s Done flags. Personal links work without a confirmed registration. When the owner sets a schedule, the server enforces that schedule on personal links. Reassigning a participant keeps this history.

## Private files
R2 binding FILES stores Owner workshop materials separately from participant photos. Every download is authorized; materials require Owner identity, photos require the corresponding participant session or authorized staff access. No public R2 URLs. No uploaded PPT or real assignment content was supplied in this conversation.

## Import, connection and network
Calling Data has India and International upload/allocation choices for each phase. Mission imports use normalized, staged master tables; During imports use registered contacts with first/repeater metadata. Country/group matching remains mandatory; India uploads reject explicitly non-India countries. Direct CFL dashboard sync is pending and is labelled as such under Data & connections.

Member after-call drafts and participant answer/photo drafts use device-local IndexedDB; success is never shown before the server confirms. Offline Submit/Save can be retried. This does not guarantee fully offline calling, initial page loading without internet, or 100% network uptime. Core data is hosted in D1/R2 and does not require the Owner’s computer to remain on.

## Reminders
Announcement opportunities/reminders only appear from one calendar month before the announced PAW date through its first date. The existing source-refresh automation checks quietly outside that window. It never contacts third parties or marks an announcement done. Currently advertised 13 Feb 2027 means 13 Jan 2027 window start; date changes recompute the window.

## Verification and rollout
Automated tests use synthetic contacts and cover role isolation, private file routes, publishing/session/date gates, invalid/missing options, typed/photo submissions, cross-participant file rejection, close dates, repeat submission handling, automatic member-sheet Done, grouped international allocation and the separate staff login flow. Real participant files and question content were not seeded. The owner requested shared staff login on 19 November 2026; automatic approval review rejected changing the Site audience to Public, so external entry remains pending explicit audience approval. The public entry shell has no team records; role and participant APIs retain server-side authorization. The native audience change is performed only after the authenticated version is deployed.
