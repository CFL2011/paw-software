CREATE TABLE team_join_requests (
 email TEXT PRIMARY KEY,
 name TEXT NOT NULL,
 phone TEXT NOT NULL,
 requested_role TEXT NOT NULL CHECK(requested_role IN ('member','leader')),
 status TEXT NOT NULL DEFAULT 'pending',
 created_at TEXT NOT NULL
);
CREATE TABLE team_join_sessions (
 token_hash TEXT PRIMARY KEY,
 email TEXT NOT NULL,
 expires_at INTEGER NOT NULL
);
