import { Context } from 'hono';
import { AuthUser, Env, PermissionKey, SessionContext, UserPermissions } from '../types';

const PBKDF2_ITERATIONS = 100000;
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
export const MAX_REEL_VIDEO_BYTES = 50 * 1024 * 1024; // 52,428,800 bytes (50 MB)

export const ALL_PERMISSIONS_TRUE: UserPermissions = {
  can_manage_inquiries: true,
  can_manage_reels: true,
  can_manage_portfolio: true,
  can_manage_team: true,
  can_manage_seo: true,
  can_manage_users: true,
  can_manage_content: true,
  can_manage_projects: true,
  can_manage_certificates: true
};

export const DEFAULT_PERMISSIONS_FALSE: UserPermissions = {
  can_manage_inquiries: false,
  can_manage_reels: false,
  can_manage_portfolio: false,
  can_manage_team: false,
  can_manage_seo: false,
  can_manage_users: false,
  can_manage_content: false,
  can_manage_projects: false,
  can_manage_certificates: false
};

export function parseUserPermissions(rawJson: string | null | undefined, isOwner: number): UserPermissions {
  if (isOwner === 1) return { ...ALL_PERMISSIONS_TRUE };
  if (!rawJson) return { ...DEFAULT_PERMISSIONS_FALSE };
  try {
    const parsed = JSON.parse(rawJson) as Partial<UserPermissions>;
    return {
      can_manage_inquiries: Boolean(parsed.can_manage_inquiries),
      can_manage_reels: Boolean(parsed.can_manage_reels),
      can_manage_portfolio: Boolean(parsed.can_manage_portfolio),
      can_manage_team: Boolean(parsed.can_manage_team),
      can_manage_seo: Boolean(parsed.can_manage_seo),
      can_manage_users: Boolean(parsed.can_manage_users),
      can_manage_content: Boolean(parsed.can_manage_content),
      can_manage_projects: Boolean(parsed.can_manage_projects),
      can_manage_certificates: Boolean(parsed.can_manage_certificates)
    };
  } catch {
    return { ...DEFAULT_PERMISSIONS_FALSE };
  }
}

export function hasPermission(user: AuthUser, perm: PermissionKey): boolean {
  if (user.is_owner === 1) return true;
  return Boolean(user.permissions && user.permissions[perm]);
}

export function hasAnyAdminPermission(user: AuthUser): boolean {
  if (user.is_owner === 1) return true;
  return Object.values(user.permissions || {}).some(Boolean);
}

export function escHtml(str: unknown): string {
  return String(str ?? '').replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] || ch)
  );
}

export function sanitizeSafeUrl(raw: unknown, allowRelative = true): string {
  const val = String(raw ?? '').trim();
  if (!val) return '';
  const lower = val.toLowerCase().replace(/[\u0000-\u001f\s]+/g, '');
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return '';
  }
  if (allowRelative && val.startsWith('/') && !val.startsWith('//')) {
    return val;
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return val;
    }
  } catch {}
  return '';
}

export function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || 'file';
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function randomHex(bytes = 24): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return [...arr].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

// PBKDF2-SHA256 via Web Crypto
export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    key,
    256
  );
  const saltHex = [...salt].map((b) => b.toString(16).padStart(2, '0')).join('');
  const hashHex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `pbkdf2$${PBKDF2_ITERATIONS}$${saltHex}$${hashHex}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
  const iterations = parseInt(parts[1], 10);
  const saltHex = parts[2];
  const expectedHex = parts[3];
  const salt = new Uint8Array(saltHex.match(/.{2}/g)?.map((h) => parseInt(h, 16)) || []);
  if (salt.length !== 16) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  const actualHex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return constantTimeEqual(actualHex, expectedHex);
}

// RFC 6238 TOTP (Base32 secret, 30s step, 6 digits, +-1 window)
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function generateTotpSecret(): string {
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  let out = '';
  let buffer = 0;
  let bitsLeft = 0;
  for (const b of bytes) {
    buffer = (buffer << 8) | b;
    bitsLeft += 8;
    while (bitsLeft >= 5) {
      out += BASE32_ALPHABET[(buffer >> (bitsLeft - 5)) & 31];
      bitsLeft -= 5;
    }
  }
  if (bitsLeft > 0) out += BASE32_ALPHABET[(buffer << (5 - bitsLeft)) & 31];
  return out;
}

function base32Decode(str: string): Uint8Array {
  const clean = str.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let buffer = 0;
  let bitsLeft = 0;
  const bytes: number[] = [];
  for (const ch of clean) {
    const val = BASE32_ALPHABET.indexOf(ch);
    if (val === -1) continue;
    buffer = (buffer << 5) | val;
    bitsLeft += 5;
    if (bitsLeft >= 8) {
      bytes.push((buffer >> (bitsLeft - 8)) & 0xff);
      bitsLeft -= 8;
    }
  }
  return new Uint8Array(bytes);
}

export async function generateTotpCode(secret: string, counterOffset = 0): Promise<string> {
  const keyBytes = base32Decode(secret);
  const counter = Math.floor(Date.now() / 1000 / 30) + counterOffset;
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  view.setUint32(4, counter >>> 0, false);
  view.setUint32(0, Math.floor(counter / 0x100000000), false);
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, buf));
  const offset = sig[sig.length - 1] & 0x0f;
  const binCode =
    ((sig[offset] & 0x7f) << 24) |
    ((sig[offset + 1] & 0xff) << 16) |
    ((sig[offset + 2] & 0xff) << 8) |
    (sig[offset + 3] & 0xff);
  return String(binCode % 1000000).padStart(6, '0');
}

export async function verifyTotp(secret: string, code: string): Promise<boolean> {
  const clean = code.replace(/\s+/g, '');
  if (!/^\d{6}$/.test(clean)) return false;
  for (const offset of [-1, 0, 1]) {
    if ((await generateTotpCode(secret, offset)) === clean) return true;
  }
  return false;
}

// Atomic D1 Rate Limiter (with KV fallback for isolated unit tests)
export async function checkRateLimit(
  store: D1Database | KVNamespace,
  key: string,
  maxRequests: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number }> {
  const nowSec = Math.floor(Date.now() / 1000);
  if (store && typeof (store as D1Database).prepare === 'function') {
    const db = store as D1Database;
    const nextExp = nowSec + windowSeconds;
    try {
      const row = await db
        .prepare(
          `INSERT INTO rate_limits (rl_key, count, expires_at)
           VALUES (?, 1, ?)
           ON CONFLICT(rl_key) DO UPDATE SET
             count = CASE WHEN rate_limits.expires_at <= ? THEN 1 ELSE rate_limits.count + 1 END,
             expires_at = CASE WHEN rate_limits.expires_at <= ? THEN ? ELSE rate_limits.expires_at END
           RETURNING count`
        )
        .bind(`rl:${key}`, nextExp, nowSec, nowSec, nextExp)
        .first<{ count: number }>();
      const count = row?.count ?? maxRequests + 1;
      return {
        allowed: count <= maxRequests,
        remaining: Math.max(0, maxRequests - count)
      };
    } catch {
      // Fail closed on rate-limit DB error
      return { allowed: false, remaining: 0 };
    }
  }

  const kv = store as KVNamespace;
  const now = Date.now();
  const windowStart = now - windowSeconds * 1000;
  const raw = await kv.get(`rl:${key}`);
  let timestamps: number[] = [];
  if (raw) {
    try {
      timestamps = JSON.parse(raw).filter((t: number) => t > windowStart);
    } catch {
      timestamps = [];
    }
  }
  if (timestamps.length >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }
  timestamps.push(now);
  await kv.put(`rl:${key}`, JSON.stringify(timestamps), { expirationTtl: windowSeconds + 60 });
  return { allowed: true, remaining: Math.max(0, maxRequests - timestamps.length) };
}

export async function getClientIpHash(req: Request): Promise<string> {
  const ip = req.headers.get('CF-Connecting-IP') || req.headers.get('X-Forwarded-For') || '127.0.0.1';
  return sha256Hex(ip);
}

// Turnstile verification (skips only if TURNSTILE_SECRET_KEY is not configured in local dev)
export async function verifyTurnstile(env: Env, token: string, req: Request): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
    remoteip: ip
  });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

function isIsoBaseMediaBox(b: Uint8Array): boolean {
  if (b.length < 12) return false;
  const box = String.fromCharCode(b[4], b[5], b[6], b[7]);
  return box === 'ftyp' || box === 'moov' || box === 'mdat' || box === 'wide' || box === 'free';
}

// Magic-Byte & MIME validation for image, document, and 50MB video uploads
const ALLOWED_UPLOAD_TYPES: Record<string, { ext: string; magic: (b: Uint8Array) => boolean }> = {
  'image/webp': {
    ext: 'webp',
    magic: (b) => b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  },
  'image/png': {
    ext: 'png',
    magic: (b) => b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47
  },
  'image/jpeg': {
    ext: 'jpg',
    magic: (b) => b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff
  },
  'image/avif': {
    ext: 'avif',
    magic: (b) => b.length >= 12 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70
  },
  'video/mp4': {
    ext: 'mp4',
    magic: isIsoBaseMediaBox
  },
  'video/quicktime': {
    ext: 'mov',
    magic: isIsoBaseMediaBox
  },
  'video/webm': {
    ext: 'webm',
    magic: (b) => b.length >= 4 && b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3
  },
  'application/pdf': {
    ext: 'pdf',
    magic: (b) => b.length >= 4 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46
  },
  'application/zip': {
    ext: 'zip',
    magic: (b) => b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04
  },
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': {
    ext: 'docx',
    magic: (b) => b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04
  },
  'application/msword': {
    ext: 'doc',
    magic: (b) => b.length >= 4 && b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0
  }
};

export function validateUploadedBytes(mimeType: string, bytes: Uint8Array, maxBytes: number): { ok: boolean; error?: string; ext?: string } {
  if (bytes.byteLength === 0) return { ok: false, error: 'Empty file.' };
  if (bytes.byteLength > maxBytes) return { ok: false, error: `File exceeds ${Math.round(maxBytes / (1024 * 1024))}MB limit.` };
  const rule = ALLOWED_UPLOAD_TYPES[mimeType];
  if (!rule) return { ok: false, error: 'Unsupported file type.' };
  if (!rule.magic(bytes)) return { ok: false, error: 'File content does not match declared MIME type.' };
  return { ok: true, ext: rule.ext };
}

function resolvePreviewSecret(env: Env): string {
  const secret = env.PREVIEW_SIGNING_SECRET || env.SESSION_SIGNING_SECRET || env.ADMIN_BOOTSTRAP_SECRET || '';
  if (secret) return secret;
  const site = (env.SITE_URL || '').toLowerCase();
  if (site.includes('localhost') || site.includes('127.0.0.1')) {
    return 'cf-local-ephemeral-dev-only';
  }
  return '';
}

// Signed Preview Token (HMAC-SHA256, fails closed when secret is absent in production)
export async function signPreviewToken(env: Env, expSeconds = 3600): Promise<string> {
  const secret = resolvePreviewSecret(env);
  if (!secret) throw new Error('PREVIEW_SIGNING_SECRET is not configured.');
  const exp = Math.floor(Date.now() / 1000) + expSeconds;
  const payload = `preview:${exp}`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
  const sigHex = [...sig].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${exp}.${sigHex}`;
}

export async function verifyPreviewToken(env: Env, token: string): Promise<boolean> {
  const [expStr, sigHex] = token.split('.');
  const exp = parseInt(expStr || '0', 10);
  if (!exp || exp < Math.floor(Date.now() / 1000) || !sigHex) return false;
  const secret = resolvePreviewSecret(env);
  if (!secret) return false;
  const payload = `preview:${exp}`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
  const expectedHex = [...sig].map((b) => b.toString(16).padStart(2, '0')).join('');
  return constantTimeEqual(sigHex, expectedHex);
}

// Session Cookies & CSRF
export function parseCookie(header: string | undefined, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

export function buildSessionCookie(sessionId: string, isHttps: boolean): string {
  const attrs = [
    `cf_sid=${encodeURIComponent(sessionId)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export function buildClearSessionCookie(isHttps: boolean): string {
  const attrs = ['cf_sid=', 'Path=/', 'HttpOnly', 'SameSite=Strict', 'Max-Age=0'];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export async function createSession(env: Env, userId: string, req: Request): Promise<{ sessionId: string; csrfToken: string }> {
  const sessionId = randomHex(24);
  const csrfToken = randomHex(24);
  const ipHash = await getClientIpHash(req);
  const ua = (req.headers.get('User-Agent') || '').slice(0, 200);
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();
  await env.DB.prepare(
    `INSERT INTO sessions (id, user_id, csrf_token, ip_hash, user_agent, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(sessionId, userId, csrfToken, ipHash, ua, expiresAt, now).run();
  return { sessionId, csrfToken };
}

export async function getSessionContext<E extends { Bindings: Env }>(c: Context<E>): Promise<SessionContext | null> {
  const sid = parseCookie(c.req.header('Cookie'), 'cf_sid');
  if (!sid) return null;
  let row: {
    session_id: string; csrf_token: string; expires_at: string; revoked_at: string | null;
    id: string; email: string; name: string; role: AuthUser['role'];
    is_owner: number; totp_enabled: number; is_active: number; permissions_json?: string;
  } | null = null;

  try {
    row = await c.env.DB.prepare(
      `SELECT s.id AS session_id, s.csrf_token, s.expires_at, s.revoked_at,
              u.id, u.email, u.name, u.role, u.is_owner, u.totp_enabled, u.is_active, u.permissions_json
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.id = ?`
    ).bind(sid).first();
  } catch {
    row = await c.env.DB.prepare(
      `SELECT s.id AS session_id, s.csrf_token, s.expires_at, s.revoked_at,
              u.id, u.email, u.name, u.role, u.is_owner, u.totp_enabled, u.is_active
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.id = ?`
    ).bind(sid).first();
  }

  if (!row || row.revoked_at || !row.is_active) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) return null;
  return {
    sessionId: row.session_id,
    csrfToken: row.csrf_token,
    user: {
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role,
      is_owner: row.is_owner,
      totp_enabled: row.totp_enabled,
      permissions: parseUserPermissions(row.permissions_json, row.is_owner)
    }
  };
}

export function verifyCsrf<E extends { Bindings: Env }>(c: Context<E>, session: SessionContext): boolean {
  const method = c.req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return true;
  const token = c.req.header('X-CSRF-Token') || '';
  return Boolean(token && constantTimeEqual(token, session.csrfToken));
}

export async function writeAuditLog(
  env: Env,
  actorId: string,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId: string,
  details: Record<string, unknown>,
  ipHash = ''
): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO audit_logs (id, actor_id, actor_email, action, entity_type, entity_id, details_json, ip_hash, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    randomHex(12),
    actorId,
    actorEmail,
    action,
    entityType,
    entityId,
    JSON.stringify(details),
    ipHash,
    new Date().toISOString()
  ).run();
}

export async function generateBackupCodes(count = 8): Promise<{ plain: string[]; hashes: string[] }> {
  const plain: string[] = [];
  const hashes: string[] = [];
  for (let i = 0; i < count; i++) {
    const raw = randomHex(4).toUpperCase();
    const code = `${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
    plain.push(code);
    hashes.push(await sha256Hex(code));
  }
  return { plain, hashes };
}

export async function verifyAndConsumeBackupCode(
  storedHashesJson: string | null | undefined,
  candidate: string
): Promise<{ matched: boolean; remainingJson: string }> {
  let hashes: string[] = [];
  try {
    hashes = JSON.parse(storedHashesJson || '[]');
    if (!Array.isArray(hashes)) hashes = [];
  } catch {
    hashes = [];
  }
  const clean = candidate.trim().toUpperCase();
  if (!clean || hashes.length === 0) return { matched: false, remainingJson: JSON.stringify(hashes) };
  const candHash = await sha256Hex(clean);
  const idx = hashes.findIndex((h) => constantTimeEqual(h, candHash));
  if (idx === -1) return { matched: false, remainingJson: JSON.stringify(hashes) };
  const next = hashes.filter((_, i) => i !== idx);
  return { matched: true, remainingJson: JSON.stringify(next) };
}

export async function logSecurityEvent(
  env: Env,
  params: {
    eventType: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    path: string;
    method?: string;
    ipHash?: string;
    country?: string;
    userAgent?: string;
    details?: string;
  }
): Promise<void> {
  try {
    await env.DB.prepare(
      `INSERT INTO security_events (id, event_type, severity, path, method, ip_hash, country, user_agent, details, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        randomHex(12),
        params.eventType.slice(0, 64),
        params.severity,
        params.path.slice(0, 240),
        (params.method || 'GET').slice(0, 12),
        (params.ipHash || '').slice(0, 80),
        (params.country || 'unknown').slice(0, 16),
        (params.userAgent || '').slice(0, 200),
        (params.details || '').slice(0, 500),
        new Date().toISOString()
      )
      .run();
  } catch {
    // Non-blocking security telemetry
  }
}
