# Isolated calling load test

Run from repository root using Node 24+ and Locust 2.48+ (pip/uv install locust). Target binds only 127.0.0.1:4199, uses in-memory SQLite and synthetic pre-seeded authenticated sessions. No real registration, password, external API, SMS or WhatsApp is used. Do not expose this fixture server or its credentials publicly.

    PAW_LOAD_MODE=master node load-test/server.mjs
    locust -f load-test/locustfile.py --headless -H http://127.0.0.1:4199 -u 5 -r 5 -t 10s --stop-timeout 15 --csv /tmp/paw-smoke --only-summary

Only after passing smoke, choose `native` or `master`, restart target for a clean dataset, then run the required bounded envelope. The recorded runs used native: 400 VUs, ramp40/s,60s; master:400 VUs,ramp20/s,65s. These are diagnostics, not a production pass. Use `curl http://127.0.0.1:4199/__integrity` after drain. Stop both processes after use; remove /tmp/paw-load-identities.json (contains disposable local session tokens). In-memory data disappears when target exits.

Abort immediately on data-scope/integrity failures; stop on sustained >1% business errors, p95 >5s for >10s, event-loop stalls or process resource exhaustion. The initial diagnostic run did not yet enforce automated saturation aborts and breached these thresholds; it is recorded as failed. Do not use these scripts directly against production: generated sessions are local-only, and fixture endpoint is deliberately absent there. Production requires a separately reviewed target, test identities, traffic/duration budget, monitoring and cleanup authorization.
