-- Certificate Verification System (Internship, Freelance, Project & Employment)
CREATE TABLE IF NOT EXISTS certificates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cert_code TEXT NOT NULL UNIQUE,
  recipient_name TEXT NOT NULL,
  role_or_work TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  work_type TEXT NOT NULL DEFAULT 'Internship',
  start_date TEXT NOT NULL DEFAULT '',
  end_date TEXT NOT NULL DEFAULT '',
  issued_at TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  issuer_name TEXT NOT NULL DEFAULT 'Jafarali Khan, Founder — CINE FRAME MEDIA',
  status TEXT NOT NULL DEFAULT 'valid',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_certificates_code ON certificates(cert_code);
CREATE INDEX IF NOT EXISTS idx_certificates_status ON certificates(status, issued_at DESC);
