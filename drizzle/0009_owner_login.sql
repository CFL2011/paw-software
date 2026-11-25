CREATE TABLE IF NOT EXISTS owner_credentials (
 email TEXT PRIMARY KEY COLLATE NOCASE,
 password_hash TEXT NOT NULL,
 salt TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS owner_sessions (
 token_hash TEXT PRIMARY KEY,
 email TEXT NOT NULL,
 credential_salt TEXT NOT NULL,
 expires_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS owner_sessions_email ON owner_sessions(email);
