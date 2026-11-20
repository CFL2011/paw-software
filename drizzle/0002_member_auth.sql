CREATE TABLE IF NOT EXISTS member_accounts (id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE, email TEXT UNIQUE COLLATE NOCASE, batch_id TEXT NOT NULL, member_id TEXT NOT NULL, password_hash TEXT NOT NULL, salt TEXT NOT NULL, iterations INTEGER NOT NULL DEFAULT 100000, must_change INTEGER NOT NULL DEFAULT 1, disabled INTEGER NOT NULL DEFAULT 0, version INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, UNIQUE(batch_id,member_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS member_sessions (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL, account_version INTEGER NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS member_sessions_account ON member_sessions(account_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS member_auth_limits (key TEXT PRIMARY KEY, attempts INTEGER NOT NULL, window_start INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS member_auth_bootstraps (id TEXT PRIMARY KEY, account_id TEXT NOT NULL, created_at TEXT NOT NULL);
