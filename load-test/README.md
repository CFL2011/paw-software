# Isolated calling load test

Use Node 24.24.0 and Locust 2.48.0 from repository root. Build first. The target
binds only 127.0.0.1:4199 and creates a disposable **on-disk** SQLite WAL database
with 10,000 synthetic contacts, 400 separate authenticated member sessions and 25
contacts per member. It imports the compiled release worker and hosted SQLite/gate
adapters. No production records, Dashboard API, telephone, SMS or WhatsApp calls.
Do not expose this fixture or /tmp/paw-load-identities.json publicly.

```sh
node build.mjs
PAW_LOAD_MODE=native node load-test/server.mjs
# In another shell, with Locust installed in a virtual environment:
PAW_LOCUST=/path/to/venv/bin/locust PAW_LOAD_PREFIX=/tmp/paw-native python3 load-test/run-envelope.py
```

The runner executes smoke5/10s, 300/45s, 400/630s, recovery5/12s in sequence,
with ramp40/s for the capacity stages. Repeat on a freshly restarted target with
`PAW_LOAD_MODE=master` and `PAW_LOAD_HOLD400=90` for the secondary normalized
Mission/master path. The 2026-12-24 native run held 400 users for over 610 seconds;
master held 400 for over 74 seconds. See audit/calling-load-fix/STATUS.md.

Each first journey barriers all users at Call Start and again at Remark; subsequent
journeys repeat with 3–5s think time. Every workflow loads state, starts a call,
loads its session, saves a remark and reloads to verify its own receipt/note/count.
There are no retries that could conceal errors. HTTP engine is Locust, not a custom
concurrent requester. The Python runner only sequences subprocesses/readback.

Abort immediately on isolation or integrity failures, recent 10s business errors
above 1% or HTTP p95 above 5s; drain in-flight writes for up to 30s. Unexplained
unfinished workflows, interrupted writes, missing initial identities or SQL/receipt
mismatch fail the runner. Read cancellations before writes at planned shutdown are
reported separately. JOURNEY metrics sum five request durations (excluding think)
and are not extra HTTP requests. An aborted run cannot establish a capacity pass.

During native load, optional fixture-only background writers can run one at a time:

```sh
node load-test/background-owner.mjs /tmp/paw-load-durable-XXXXX/paw.sqlite
node load-test/background-cfl.mjs /tmp/paw-load-durable-XXXXX/paw.sqlite
```

Use the actual path printed by the target. These exercise cron startup migrations,
metadata/profile updates and the real CFL importer with a synthetic feed. They
refuse paths outside the disposable fixture. Do not overlap independent HTTP load
generators above the 400 aggregate limit.

After drain, GET /__integrity; stop target via SIGTERM (checkpoints/closes DB), then
use an independent read-only SQLite connection to confirm durable call totals,
version=2*calls, notes scoped to member, bounded logs and no active calls. Remove
/tmp/paw-load-identities.json. Keep only non-secret CSV/JSON evidence. Fixture DBs
may remain under /tmp for inspection; they contain synthetic records only.

The fixture endpoints and sessions are never packaged for deployment. Production
capacity is **not verified** by the local result. A production load run needs a
specific approved envelope, identities, resource monitoring and cleanup plan.
