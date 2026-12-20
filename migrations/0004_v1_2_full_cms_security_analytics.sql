-- CINE FRAME MEDIA — D1 Versioned Migration 0004 (v1.2 Full CMS, Security Monitor & Traffic Attribution)
PRAGMA foreign_keys = ON;

-- 3D Studio Wall items managed from Owner Studio
CREATE TABLE IF NOT EXISTS wall_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Studio',
  img_url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

-- Security & Attack Monitoring events
CREATE TABLE IF NOT EXISTS security_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK(severity IN ('low', 'medium', 'high', 'critical')),
  path TEXT NOT NULL,
  method TEXT NOT NULL DEFAULT 'GET',
  ip_hash TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT 'unknown',
  user_agent TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sec_events_created ON security_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sec_events_sev ON security_events(severity, event_type, created_at DESC);

-- Cookieless Traffic & Lead Attribution Analytics
CREATE TABLE IF NOT EXISTS page_views (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  referrer_host TEXT NOT NULL DEFAULT 'direct',
  utm_source TEXT NOT NULL DEFAULT '',
  utm_medium TEXT NOT NULL DEFAULT '',
  utm_campaign TEXT NOT NULL DEFAULT '',
  device_type TEXT NOT NULL DEFAULT 'desktop',
  country TEXT NOT NULL DEFAULT 'unknown',
  session_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_page_views_created ON page_views(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_path ON page_views(path, created_at DESC);

-- Atomic D1 counters for Resend daily quota & rate limiting
CREATE TABLE IF NOT EXISTS resend_quota (
  day_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  rl_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL
);

-- 2FA recovery/backup codes
ALTER TABLE users ADD COLUMN totp_backup_codes TEXT NOT NULL DEFAULT '[]';

-- Lead attribution on Enquiries, Newsletter & Career Applications
ALTER TABLE enquiries ADD COLUMN referrer_host TEXT NOT NULL DEFAULT 'direct';
ALTER TABLE enquiries ADD COLUMN utm_source TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN utm_medium TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN utm_campaign TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN landing_path TEXT NOT NULL DEFAULT '/';
ALTER TABLE enquiries ADD COLUMN form_source TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN country TEXT NOT NULL DEFAULT 'unknown';

ALTER TABLE newsletter_subscribers ADD COLUMN referrer_host TEXT NOT NULL DEFAULT 'direct';
ALTER TABLE newsletter_subscribers ADD COLUMN utm_source TEXT NOT NULL DEFAULT '';
ALTER TABLE newsletter_subscribers ADD COLUMN utm_medium TEXT NOT NULL DEFAULT '';
ALTER TABLE newsletter_subscribers ADD COLUMN utm_campaign TEXT NOT NULL DEFAULT '';
ALTER TABLE newsletter_subscribers ADD COLUMN landing_path TEXT NOT NULL DEFAULT '/';

ALTER TABLE career_applications ADD COLUMN referrer_host TEXT NOT NULL DEFAULT 'direct';
ALTER TABLE career_applications ADD COLUMN utm_source TEXT NOT NULL DEFAULT '';
ALTER TABLE career_applications ADD COLUMN landing_path TEXT NOT NULL DEFAULT '/';
