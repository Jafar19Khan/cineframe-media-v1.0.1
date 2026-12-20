import { Hono } from 'hono';
import { Env } from '../types';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  checkRateLimit,
  createSession,
  generateBackupCodes,
  generateTotpSecret,
  logSecurityEvent,
  getClientIpHash,
  getSessionContext,
  hashPassword,
  parseUserPermissions,
  randomHex,
  sha256Hex,
  verifyCsrf,
  verifyPassword,
  verifyAndConsumeBackupCode,
  verifyTotp,
  writeAuditLog
} from '../services/security';
import { sendPasswordResetEmail } from '../services/email';

export const authRoutes = new Hono<{ Bindings: Env }>();

authRoutes.post('/api/auth/login', async (c) => {
  let body: { email?: string; password?: string; totp_code?: string } = {};
  try {
    body = await c.req.json();
  } catch {
    return c.json({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const ipHash = await getClientIpHash(c.req.raw);
  const country = (c.req.raw.headers.get('CF-IPCountry') || 'unknown').slice(0, 16);
  const ua = c.req.raw.headers.get('User-Agent') || '';
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const totpCode = String(body.totp_code || '').trim();

  const rlIp = await checkRateLimit(c.env.DB, `login:${ipHash}`, 10, 900);
  const rlEmail = email ? await checkRateLimit(c.env.DB, `login_email:${await sha256Hex(email)}`, 8, 900) : { allowed: true };
  if (!rlIp.allowed || !rlEmail.allowed) {
    await logSecurityEvent(c.env, {
      eventType: 'rate_limited_429',
      severity: 'high',
      path: '/api/auth/login',
      method: 'POST',
      ipHash,
      country,
      userAgent: ua,
      details: !rlEmail.allowed ? 'Per-email login rate limit exceeded' : 'Per-IP login rate limit exceeded'
    });
    return c.json({ ok: false, error: 'Too many login attempts. Please wait 15 minutes.' }, 429);
  }

  if (!email || !password) {
    return c.json({ ok: false, error: 'Email and password are required.' }, 400);
  }

  let user: {
    id: string;
    email: string;
    name: string;
    role: string;
    is_owner: number;
    password_hash: string;
    totp_secret: string | null;
    totp_enabled: number;
    totp_backup_codes?: string;
    is_active: number;
    permissions_json?: string;
  } | null = null;

  try {
    user = await c.env.DB.prepare(
      `SELECT id, email, name, role, is_owner, password_hash, totp_secret, totp_enabled, totp_backup_codes, is_active, permissions_json
       FROM users WHERE email = ?`
    ).bind(email).first();
  } catch {
    user = await c.env.DB.prepare(
      `SELECT id, email, name, role, is_owner, password_hash, totp_secret, totp_enabled, is_active
       FROM users WHERE email = ?`
    ).bind(email).first();
  }

  if (!user || !user.is_active) {
    await logSecurityEvent(c.env, {
      eventType: 'failed_login',
      severity: 'medium',
      path: '/api/auth/login',
      method: 'POST',
      ipHash,
      country,
      userAgent: ua,
      details: 'Unknown or inactive account login attempt'
    });
    return c.json({ ok: false, error: 'Invalid credentials.' }, 401);
  }

  const passOk = await verifyPassword(password, user.password_hash);
  if (!passOk) {
    await writeAuditLog(c.env, user.id, user.email, 'login_failed', 'session', user.id, { reason: 'bad_password' }, ipHash);
    await logSecurityEvent(c.env, {
      eventType: 'failed_login',
      severity: 'medium',
      path: '/api/auth/login',
      method: 'POST',
      ipHash,
      country,
      userAgent: ua,
      details: `Bad password for ${user.email}`
    });
    return c.json({ ok: false, error: 'Invalid credentials.' }, 401);
  }

  if (user.totp_enabled && user.totp_secret) {
    if (!totpCode) {
      return c.json({ ok: false, requires_2fa: true, error: 'Enter your 6-digit 2FA code or a recovery backup code.' }, 200);
    }
    let totpOk = await verifyTotp(user.totp_secret, totpCode);
    if (!totpOk && user.totp_backup_codes) {
      const backup = await verifyAndConsumeBackupCode(user.totp_backup_codes, totpCode);
      if (backup.matched) {
        totpOk = true;
        await c.env.DB.prepare('UPDATE users SET totp_backup_codes = ? WHERE id = ?')
          .bind(backup.remainingJson, user.id).run();
      }
    }
    if (!totpOk) {
      await writeAuditLog(c.env, user.id, user.email, 'login_failed', 'session', user.id, { reason: 'bad_totp' }, ipHash);
      await logSecurityEvent(c.env, {
        eventType: 'invalid_2fa',
        severity: 'high',
        path: '/api/auth/login',
        method: 'POST',
        ipHash,
        country,
        userAgent: ua,
        details: `Invalid 2FA code for ${user.email}`
      });
      return c.json({ ok: false, requires_2fa: true, error: 'Invalid 2FA code.' }, 401);
    }
  }

  const { sessionId, csrfToken } = await createSession(c.env, user.id, c.req.raw);
  await writeAuditLog(c.env, user.id, user.email, 'login_success', 'session', sessionId, { role: user.role }, ipHash);

  const isHttps = c.req.url.startsWith('https://');
  c.header('Set-Cookie', buildSessionCookie(sessionId, isHttps));

  return c.json({
    ok: true,
    csrfToken,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      is_owner: user.is_owner,
      totp_enabled: user.totp_enabled,
      permissions: parseUserPermissions(user.permissions_json, user.is_owner)
    }
  });
});

authRoutes.post('/api/auth/forgot-password', async (c) => {
  const ipHash = await getClientIpHash(c.req.raw);
  const rl = await checkRateLimit(c.env.DB, `forgot_pw:${ipHash}`, 5, 900);
  if (!rl.allowed) {
    return c.json({ ok: false, error: 'Too many reset requests. Please wait 15 minutes.' }, 429);
  }

  const body = (await c.req.json().catch(() => ({}))) as { email?: string; portal?: string };
  const email = String(body.email || '').trim().toLowerCase();
  if (!email) {
    return c.json({ ok: false, error: 'Email address is required.' }, 400);
  }

  const genericOk = {
    ok: true,
    message: 'If an active account matches that email, a password reset link (valid for 15 minutes) has been sent.'
  };

  const user = await c.env.DB.prepare(
    'SELECT id, email, name, is_owner, is_active FROM users WHERE email = ?'
  ).bind(email).first<{ id: string; email: string; name: string; is_owner: number; is_active: number }>();

  if (!user || !user.is_active) {
    return c.json(genericOk);
  }

  const rawToken = randomHex(32);
  const tokenHash = await sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  await c.env.DB.prepare(
    'UPDATE users SET reset_token_hash = ?, reset_expires_at = ? WHERE id = ?'
  ).bind(tokenHash, expiresAt, user.id).run();

  const siteUrl = (c.env.SITE_URL || new URL(c.req.url).origin).replace(/\/$/, '');
  const portalPath = body.portal === 'team'
    ? (c.env.TEAM_PORTAL_PATH || '/cf-studio-team-4m2p')
    : (c.env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k');
  const resetUrl = `${siteUrl}${portalPath}?reset_token=${encodeURIComponent(rawToken)}`;

  await sendPasswordResetEmail(c.env, user.email, user.name, resetUrl);
  await writeAuditLog(c.env, user.id, user.email, 'password_reset_requested', 'user', user.id, {}, ipHash);

  return c.json(genericOk);
});

authRoutes.post('/api/auth/reset-password', async (c) => {
  const ipHash = await getClientIpHash(c.req.raw);
  const rl = await checkRateLimit(c.env.DB, `reset_pw:${ipHash}`, 8, 900);
  if (!rl.allowed) {
    return c.json({ ok: false, error: 'Too many attempts. Please wait 15 minutes.' }, 429);
  }

  const body = (await c.req.json().catch(() => ({}))) as { token?: string; new_password?: string };
  const rawToken = String(body.token || '').trim();
  const nextPassword = String(body.new_password || '');

  if (!rawToken || rawToken.length < 32) {
    return c.json({ ok: false, error: 'Invalid or expired reset token.' }, 400);
  }
  if (nextPassword.length < 10) {
    return c.json({ ok: false, error: 'New password must be at least 10 characters.' }, 400);
  }

  const tokenHash = await sha256Hex(rawToken);
  const user = await c.env.DB.prepare(
    'SELECT id, email, reset_expires_at, is_active FROM users WHERE reset_token_hash = ?'
  ).bind(tokenHash).first<{ id: string; email: string; reset_expires_at: string | null; is_active: number }>();

  if (!user || !user.is_active || !user.reset_expires_at || new Date(user.reset_expires_at).getTime() < Date.now()) {
    return c.json({ ok: false, error: 'Reset link is invalid or has expired.' }, 400);
  }

  const newHash = await hashPassword(nextPassword);
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    'UPDATE users SET password_hash = ?, reset_token_hash = NULL, reset_expires_at = NULL WHERE id = ?'
  ).bind(newHash, user.id).run();

  // Revoke all existing sessions for security
  await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL')
    .bind(now, user.id)
    .run();

  await writeAuditLog(c.env, user.id, user.email, 'password_reset_completed', 'user', user.id, {}, ipHash);
  return c.json({ ok: true, message: 'Password updated. You can now sign in.' });
});

authRoutes.post('/api/auth/logout', async (c) => {
  const session = await getSessionContext(c);
  if (session) {
    if (!verifyCsrf(c, session)) {
      return c.json({ ok: false, error: 'Invalid CSRF token.' }, 403);
    }
    await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE id = ?')
      .bind(new Date().toISOString(), session.sessionId)
      .run();
    const ipHash = await getClientIpHash(c.req.raw);
    await writeAuditLog(c.env, session.user.id, session.user.email, 'logout', 'session', session.sessionId, {}, ipHash);
  }
  const isHttps = c.req.url.startsWith('https://');
  c.header('Set-Cookie', buildClearSessionCookie(isHttps));
  return c.json({ ok: true });
});

authRoutes.get('/api/auth/me', async (c) => {
  const session = await getSessionContext(c);
  if (!session) {
    return c.json({ ok: false, authenticated: false }, 401);
  }
  const unread = await c.env.DB.prepare(
    'SELECT COUNT(*) AS cnt FROM notifications WHERE user_id = ? AND is_read = 0'
  ).bind(session.user.id).first<{ cnt: number }>();

  return c.json({
    ok: true,
    authenticated: true,
    csrfToken: session.csrfToken,
    user: session.user,
    unreadNotifications: unread?.cnt || 0
  });
});

authRoutes.post('/api/auth/2fa/setup', async (c) => {
  const session = await getSessionContext(c);
  if (!session) return c.json({ ok: false, error: 'Unauthorized' }, 401);
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);

  const secret = generateTotpSecret();
  await c.env.KV.put(`totp_pending:${session.user.id}`, secret, { expirationTtl: 600 });
  const issuer = encodeURIComponent('CINE FRAME MEDIA');
  const label = encodeURIComponent(session.user.email);
  const otpauthUri = `otpauth://totp/${issuer}:${label}?secret=${secret}&issuer=${issuer}&digits=6&period=30`;

  return c.json({ ok: true, secret, otpauthUri });
});

authRoutes.post('/api/auth/2fa/verify', async (c) => {
  const session = await getSessionContext(c);
  if (!session) return c.json({ ok: false, error: 'Unauthorized' }, 401);
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);

  const body = (await c.req.json().catch(() => ({}))) as { code?: string };
  const code = String(body.code || '').trim();
  const pendingSecret = await c.env.KV.get(`totp_pending:${session.user.id}`);
  if (!pendingSecret) {
    return c.json({ ok: false, error: 'No pending 2FA setup found. Start setup again.' }, 400);
  }

  const ok = await verifyTotp(pendingSecret, code);
  if (!ok) {
    return c.json({ ok: false, error: 'Invalid 6-digit verification code.' }, 400);
  }

  const backup = await generateBackupCodes(8);
  try {
    await c.env.DB.prepare('UPDATE users SET totp_secret = ?, totp_enabled = 1, totp_backup_codes = ? WHERE id = ?')
      .bind(pendingSecret, JSON.stringify(backup.hashes), session.user.id)
      .run();
  } catch {
    await c.env.DB.prepare('UPDATE users SET totp_secret = ?, totp_enabled = 1 WHERE id = ?')
      .bind(pendingSecret, session.user.id)
      .run();
  }
  await c.env.KV.delete(`totp_pending:${session.user.id}`);
  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, '2fa_enabled', 'user', session.user.id, {}, ipHash);

  return c.json({ ok: true, totp_enabled: 1, backupCodes: backup.plain });
});

authRoutes.post('/api/auth/2fa/disable', async (c) => {
  const session = await getSessionContext(c);
  if (!session) return c.json({ ok: false, error: 'Unauthorized' }, 401);
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);

  const body = (await c.req.json().catch(() => ({}))) as { password?: string; code?: string };
  const user = await c.env.DB.prepare('SELECT password_hash, totp_secret, totp_enabled, totp_backup_codes FROM users WHERE id = ?')
    .bind(session.user.id)
    .first<{ password_hash: string; totp_secret: string | null; totp_enabled: number; totp_backup_codes?: string }>();
  if (!user || !(await verifyPassword(String(body.password || ''), user.password_hash))) {
    return c.json({ ok: false, error: 'Incorrect password.' }, 403);
  }
  if (user.totp_enabled && user.totp_secret) {
    const code = String(body.code || '').trim();
    let codeOk = await verifyTotp(user.totp_secret, code);
    if (!codeOk && user.totp_backup_codes) {
      const b = await verifyAndConsumeBackupCode(user.totp_backup_codes, code);
      codeOk = b.matched;
    }
    if (!codeOk) {
      return c.json({ ok: false, error: 'Valid 6-digit 2FA or backup code is required to disable 2FA.' }, 403);
    }
  }

  try {
    await c.env.DB.prepare("UPDATE users SET totp_secret = NULL, totp_enabled = 0, totp_backup_codes = '[]' WHERE id = ?")
      .bind(session.user.id)
      .run();
  } catch {
    await c.env.DB.prepare('UPDATE users SET totp_secret = NULL, totp_enabled = 0 WHERE id = ?')
      .bind(session.user.id)
      .run();
  }
  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, '2fa_disabled', 'user', session.user.id, {}, ipHash);

  return c.json({ ok: true, totp_enabled: 0 });
});

authRoutes.post('/api/auth/change-password', async (c) => {
  const session = await getSessionContext(c);
  if (!session) return c.json({ ok: false, error: 'Unauthorized' }, 401);
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);

  const body = (await c.req.json().catch(() => ({}))) as { current_password?: string; new_password?: string };
  const cur = String(body.current_password || '');
  const next = String(body.new_password || '');
  if (next.length < 10) {
    return c.json({ ok: false, error: 'New password must be at least 10 characters.' }, 400);
  }

  const user = await c.env.DB.prepare('SELECT password_hash FROM users WHERE id = ?')
    .bind(session.user.id)
    .first<{ password_hash: string }>();
  if (!user || !(await verifyPassword(cur, user.password_hash))) {
    return c.json({ ok: false, error: 'Current password is incorrect.' }, 403);
  }

  const newHash = await hashPassword(next);
  await c.env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(newHash, session.user.id).run();
  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'password_changed', 'user', session.user.id, {}, ipHash);

  return c.json({ ok: true });
});
