# Master calling data

The owner-authorized source is the Google Sheet recorded in SOURCE-DATA-AUDIT.md. Keep raw names, raw phone values and source row/serial identifiers. India is explicitly owner-declared; no gender or first/repeater status is inferred. English display spellings for non-Latin names are proposed aliases flagged for owner review. Invalid Indian mobile formats are retained with phone_review=1 and are never allocated.

Normalized D1 tables: master_imports, master_people, master_import_chunks, master_assignments, master_allocation_log. No full pool or assigned master contact payload is serialized into app_state. Member GETs select only their assignments; owner pool listing is paginated at 50 rows.

## Controlled one-time import

The /api/master/ingest service route requires the private Site gate plus the expiring MASTER_IMPORT_KEY header. Configure the key and expiry as runtime secrets; never commit or print them, expose them to browser code, or store participant files in the Git repository. Source preparation files belong outside the checkout with restrictive permissions. This key is not a Member login password.

Initialize the source import, POST <=500 rows per idempotent chunk, then complete only after exact expected/received/stored counts match. GET import-status readback verifies counts and assigned=0. Chunk retries are idempotent. Keep incomplete imports in uploading status; allocation requires completed imports. Never silently discard held rows or overwrite originals.

Owner /api/master/list shows every row, including assigned and held rows. /api/master/action accepts owner review and explicit allocation only. Allocation validates active Mission member, calling group and availability, then atomically advances the legacy revision and creates globally unique master assignments with an allocation log. Concurrent allocation cannot assign one master person to two members. General call saves and explicit transfers use a root revision/nonce guard and persist managed contact records separately.

The current public sign-in boundary is still owner-private ChatGPT Sites authentication. The Owner's Try member view action is a fresh-assignment synthetic trial: all initial calls are Pending, and after-call/registration/general remarks are blank. The local Demo call simulator exercises the mandatory outcome/remark flow without dialing, sending API mutations, or changing live contacts. Mission allocation has no First time / Repeater filter; that classification belongs only to During PAW. A separate self-service Email + Password flow with owner-authorized membership is not implemented by this import feature.
