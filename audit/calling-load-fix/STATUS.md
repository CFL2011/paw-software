# Calling sheet load and concurrent saves — 24 December 2026

**Verified for the stated isolated envelope.** Fixes deployed to
https://paw.coachforlife.in at 22:01:09 IST; Hostinger shows Completed / Current.
Local 300- and 400-member calling workloads passed for both calling storage paths.
Hostinger production capacity at 400 concurrent callers is **not yet verified**:
no heavy traffic or synthetic records were sent to the live service.

## Release and environment

Application revision: `d9b0129` on `codex/calling-load-errors`, based on `a0560c9`.
Release archive SHA-256:
`eb075d029ec322adc3a095ea603ee988c188b4952690c6c12372d9294711edc8`.
Tests: 68 passed, zero failed, with Node 24.24.0; build and diff checks passed.
Raw evidence is adjacent to this report; derived phase metrics are in
[MEASUREMENTS.json](MEASUREMENTS.json).

Generator and backend shared a local MacBookPro18,3, 8 logical CPUs, 16 GiB RAM.
Locust 2.48.0 supplied the HTTP concurrency. Node 24.24.0 ran the compiled release
worker with hosted SQLite and request-gate adapters. SQLite used an on-disk WAL
database, FULL durability, 10,000 initial synthetic contacts and 400 separate
member sessions, each owning 25 contacts. The native run added nine synthetic
source records through background writers. No real provider or telephone call.
This is an application/SQLite lab result, not a Hostinger hardware benchmark.

## Workload and acceptance

Each member loads its own sheet, starts a call, reloads the active session, saves
its own remark and reloads to check receipt, note, count and ownership. Initial
journeys barrier all 300/400 users at Start and separately at Remark. Repeated
journeys use 3–5 second think time. Five HTTP requests per completed workflow;
custom JOURNEY metrics are not additional requests. No business retries.

Stop conditions stayed fixed: immediate integrity/isolation failure, recent 10s
HTTP/business error rate >1%, or HTTP p95 >5 seconds. In-flight writes drain for
up to 30 seconds. Planned pre-write read cancellations are separately counted;
any interrupted write or unexplained unfinished journey fails verification.
Backend and generator sampled every two seconds; steady phase requires all
initial journeys finished and the full requested active user count.

| Mode / phase | VUs | Planned duration | Completed / durable call delta | HTTP requests | HTTP errors | Pre-write read cancellations |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Native smoke | 5 | 10s | 14 | 70 | 0 | 0 |
| Native capacity | 300 | 45s | 1,518 | 7,590 | 0 | 4 |
| Native sustained | 400 | 630s | 27,076 | 135,380 | 0 | 2 |
| Native recovery | 5 | 12s | 18 | 90 | 0 | 0 |
| Mission/master smoke | 5 | 10s | 15 | 75 | 0 | 0 |
| Mission/master capacity | 300 | 45s | 2,353 | 11,765 | 0 | 37 |
| Mission/master secondary hold | 400 | 90s | 5,649 | 28,245 | 0 | 1 |
| Mission/master recovery | 5 | 12s | 15 | 75 | 0 | 0 |

All stages observed every required distinct initial member. Failed workflows,
interrupted writes, unexplained unfinished work and automatic aborts: zero.
Native 400 steady observations span **610.56s** (292 samples); Mission/master
400 steady observations span **74.48s** (37 samples). These are HTTP virtual users,
not 400 full browser processes. Master was a shorter secondary path check.

Steady phase latencies in milliseconds, from per-phase response histograms:

| Mode / route | Samples | p50 | p95 | p99 |
| --- | ---: | ---: | ---: | ---: |
| Native sheet GET | 79,616 | 1,029 | 1,304 | 1,686 |
| Native Call Start | 26,590 | 1,032 | 1,293 | 1,682 |
| Native Remark save | 26,486 | 1,034 | 1,315 | 1,694 |
| Native workflow (sum of five requests) | 26,439 | 5,196 | 6,233 | 7,143 |
| Master sheet GET | 15,579 | 214 | 1,100 | 1,979 |
| Master Call Start | 5,215 | 216 | 1,164 | 2,064 |
| Master Remark save | 5,173 | 216 | 1,002 | 1,999 |
| Master workflow (sum of five requests) | 5,152 | 1,099 | 6,266 | 6,923 |

Native 400 whole phase delivered about 42.8 workflows/s (213.9 HTTP requests/s);
master about 62.6 workflows/s (313.1 HTTP requests/s). The native HTTP maximum was
2.513s; workflow metrics exclude think time and sum elapsed request durations.
Phase assignment occurs when a request completes, so route sample counts at a
phase boundary do not exactly equal five times the phase workflow count.

Generator peak steady CPU was 26.3% of one core native / 38.2% master, RSS about
129/127 MiB. Backend peak steady RSS was 382/240 MiB. Native backend CPU used
about one core during its steady hold; this does not establish large additional
single-process headroom. Request gate peak queue was 396 native / 392 master,
limit 1,024, active limit eight; zero rejected requests. At recovery end both
active and queued were zero. Native SQL max measured statement 779ms, master
123ms. Cumulative event-loop p95 46.9/39.5ms, max 851/686ms. Backend/database and
generator shared hardware; no remote network, slow/mobile device, login storm,
all-day soak or production host resource ceiling was measured.

## Findings and fixes

| Before / finding | Change | Evidence / result |
| --- | --- | --- |
| Whole root JSON parsing/copying on each member read; unrelated root revisions caused contention | Revision-checked internal cache, per-member bounded snapshots and contact indexes | Own 25 contacts only in browser; load workflows check ownership on every read |
| Full document writes for each call; connection resets under synchronous SQLite load | Atomic normalized call/session/activity transactions, per-contact guards and receipts; fair bounded HTTP gate and keepalive | Both 300/400 phases: zero HTTP errors, durable SQL delta equals completed workflows |
| Minute startup/profile trigger work repeatedly reparsed 10k records and stalled calling | Materialized JSONB guard batches; skip guard rebuild for metadata-only updates | Earlier 400 attempt aborted on latency; final hold passed with concurrent background work |
| Call-only revision churn could exhaust sync retries | Canonical root-value CAS for ordinary imports, global revision CAS retained for cross-batch transfers | Real importer with synthetic feed progressed during 400 hold; transfer race regression test fails safely |
| Owner poll timer could read null application state | Guard missing state before polling sync | Embedded script parse and regression suite pass |

Earlier failed diagnostics remain failures. The `paw-confirmed-native` 400 run
saved 14,656 workflows without write errors but **aborted** on recent HTTP p95
above five seconds while the older background trigger took 3–4s. It is not a
capacity pass. Its summary/histograms and slow-background timing are retained.
Earlier cache-only/reset diagnostics are described in the preceding weekly audit;
they were superseded by the fair gate, normalized transactions and trigger fix.

Six fixture owner/source-like updates ran during the final native workload,
including startup migration installation and adding an unassigned registration:
916, 619, 733, 643, 620, 609ms. A separate process invoked the actual CFL importer
with a synthetic feed three times: 754, 728, 696ms, creating one record each.
The first two actual-importer ticks overlapped the 400 hold; the third followed
the load. Source network access was stubbed. Cached member views detected root
changes; no notes were lost. This covers import/metadata contention, not every
possible owner operation at peak.

After target exit and checkpoint, independent read-only connections confirmed:
Native 10,009 contacts, 28,626 calls; master 10,000 contacts, 8,032 calls.
`PRAGMA integrity_check=ok`, all note/member matches, `callVersion=2*calls`,
log length=min(calls,50), and zero active calls for both. See `*-after-exit.json`.
Local test servers were stopped and disposable authentication-token file removed.

Browser checks under load in the local fixture showed scoped member login and
only its 25 records; filter showed only that member's completed records. This was
a small browser cohort, not a full-browser performance benchmark. LCP/INP/CLS were
not measured. Production owner Calling Desk loads the actual list; calls are
correctly disabled for the owner/unassigned records.

## Production checks and recovery

Hostinger deployment Current / Completed: `paw-calling-load-fix.zip`, Node24.
Normal owner password login 200, authenticated state 200 with 41 contacts,
CFL status 200. New calling tables installed; database integrity_check ok,
active calls zero. Pre-deployment backup had 41 records; post-deployment comparison
found all 41 IDs retained, zero duplicates and no REG-38068 test record. No test
registration/member/remark was added to production in this work.

UI verified only software PAW-30 batch appears, Today registered/imported=1,
Total linked=41. Last automatic success advanced from 22:02:10 to 22:04:06 IST
without pressing Sync now. Existing per-minute live-domain cron and hosting
environment were retained. Daily Posts remains present. No DNS/domain changes.

Production SQLite backup before deployment:
`/home/u583490152/.paw-team-hub/before-calling-load-fix-1798128243988.sqlite`.
**Rollback caveat:** do not simply deploy old code after new calls; normalized
notes would not appear to the old reader. Stop app/cron writers in maintenance,
finish active calls, run `scripts/materialize-calling-runtime.mjs` with Node24
against the absolute database path (it creates another backup), verify notes,
then deploy old code and resume writers. This conversion is tested and atomic.

Runnable workload/cleanup: [load-test README](../../load-test/README.md).
Production 400-user capacity still requires a separately approved live/staging
host envelope with representative host resources and monitoring. No unlimited
capacity or all-day reliability guarantee is made.

GitHub upstream push is unavailable to the connected account (403 on this repo).
The deployed source is committed locally and preserved in a complete git bundle
alongside the release ZIP and this report under the user's deployment folder.
