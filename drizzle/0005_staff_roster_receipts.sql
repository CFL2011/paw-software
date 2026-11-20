CREATE TABLE IF NOT EXISTS staff_roster_receipts(id TEXT PRIMARY KEY,source_sha256 TEXT NOT NULL,batch_id TEXT NOT NULL,summary_json TEXT NOT NULL,people_json TEXT NOT NULL,created_at TEXT NOT NULL);
