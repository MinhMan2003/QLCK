CREATE TABLE IF NOT EXISTS reminder_profiles (
  chat_id TEXT PRIMARY KEY,
  next_period TEXT NOT NULL,
  reminder_days INTEGER NOT NULL DEFAULT 3,
  reminder_time TEXT NOT NULL DEFAULT '09:00',
  timezone TEXT NOT NULL DEFAULT 'UTC',
  last_sent_key TEXT,
  last_sent_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
