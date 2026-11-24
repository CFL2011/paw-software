CREATE TABLE IF NOT EXISTS assignment_submission_history (
  batch_id TEXT NOT NULL,
  contact_id TEXT NOT NULL,
  assignment INTEGER NOT NULL,
  language TEXT NOT NULL,
  answers_json TEXT NOT NULL,
  files_json TEXT NOT NULL,
  submitted_at TEXT NOT NULL,
  revision INTEGER NOT NULL,
  PRIMARY KEY(batch_id,contact_id,assignment,revision)
);
