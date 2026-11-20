# CFL event updates

Public sources: https://coachforlife.in/upcoming-events/ and https://coachforlife.in/personality-awareness-workshop-paw/. Main PAW date is preferred over an inconsistent FAQ, with an explicit visible warning. Past dates are not upcoming. JOY ongoing daily sessions are inferred from the 1st/16th, 15-day programme and always require organiser confirmation. No announcement is treated as planned or done until an Owner or Head marks it.

The `cfl-events` D1 row is public website-derived data, separate from all private participants. Owner/Head actions store shared announcement statuses on the main state, keyed by next PAW campaign + workshop + occurrence date. Members have no event DTO or menu.

## Unattended writer

Keep the Site owner-private. Get the current Site using its exact retained project ID, confirm its access policy, and use the Sites-supported service access token in memory only, sent solely to this Site as `OAI-Sites-Authorization: Bearer ...`. Dispatch consumes service access without providing a visitor identity. Never persist or print this token. Do not change the audience, create a new Site, or republish for a routine update.

POST `/api/events/refresh` using supported service access; it fetches only the two fixed CFL source URLs and upserts only the public `cfl-events` row. Refresh is throttled to five minutes. GET `/api/events/status` through the same access and verify saved checkedAt, nextPaw, workshopCount, and checks. Failure preserves last good source data and marks it stale; missing/blocked information is never invented. Neither endpoint reads or changes participant, team, assignment, or call records.

A linked Site task should perform this daily at 05:00 Asia/Kolkata. The app also checks stale data when an Owner/Head opens it. Owner/Head reminders are visible in the app, with 60-second refresh on the Events page. This is not email/WhatsApp delivery, browser push, or a confirmed announcement schedule. Ankur needs an active Head login plus Site access to see his reminders.

Public-login rollout update (19 Nov 2026): unattended refresh reads GET /api/cfl-public-events, a fixed-source, throttled public cache feed. It then reads GET /api/events/status for persistence confirmation. Anonymous POST /api/events/refresh is denied; manual refresh requires Owner/Head login. This feed contains only official public CFL event data, never participant records. The automation must support the explicitly authorized public Site audience and retain quiet checks outside the one-month announcement window.
