-- CINE FRAME MEDIA — D1 Versioned Migration 0002 (Version 1.0 Production Upgrade)
PRAGMA foreign_keys = ON;

-- RBAC permissions & Forgot Password single-use reset token columns
ALTER TABLE users ADD COLUMN permissions_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE users ADD COLUMN reset_token_hash TEXT DEFAULT NULL;
ALTER TABLE users ADD COLUMN reset_expires_at TEXT DEFAULT NULL;

-- Reels Engine: 50MB R2 video upload + Instagram Reel URL embedding
ALTER TABLE reels ADD COLUMN reel_type TEXT NOT NULL DEFAULT 'video';
ALTER TABLE reels ADD COLUMN instagram_url TEXT NOT NULL DEFAULT '';
ALTER TABLE reels ADD COLUMN video_key TEXT NOT NULL DEFAULT '';

-- Inquiry CRM status workflow: New / In Progress / Closed
ALTER TABLE enquiries ADD COLUMN inquiry_status TEXT NOT NULL DEFAULT 'New';

UPDATE enquiries
SET inquiry_status = CASE
  WHEN status IN ('contacted', 'proposal_sent') THEN 'In Progress'
  WHEN status IN ('won', 'archived') THEN 'Closed'
  ELSE 'New'
END;

CREATE INDEX IF NOT EXISTS idx_users_reset_token ON users(reset_token_hash);
CREATE INDEX IF NOT EXISTS idx_reels_published ON reels(is_published, sort_order);
CREATE INDEX IF NOT EXISTS idx_enquiries_inq_status ON enquiries(inquiry_status, created_at);
