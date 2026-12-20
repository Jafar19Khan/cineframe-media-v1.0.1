import { Env } from '../types';
import { escHtml } from './security';

export function stripCrLf(val: unknown): string {
  return String(val ?? '').replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim();
}


export interface ResendEmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  critical?: boolean;
}

const RESEND_DAILY_SOFT_LIMIT = 95; // Reserve 5/day for critical password resets
const RESEND_DAILY_HARD_LIMIT = 100;

/**
 * Tracks daily Resend API usage atomically in D1 (with KV fallback for unit tests)
 * so bots or traffic spikes cannot exhaust the 100/day free-tier quota or block
 * critical password resets. Fails closed on quota storage errors.
 */
export async function checkAndIncrementResendQuota(
  env: Env,
  critical = false
): Promise<{ allowed: boolean; count: number; limit: number }> {
  const limit = critical ? RESEND_DAILY_HARD_LIMIT : RESEND_DAILY_SOFT_LIMIT;
  const today = new Date().toISOString().slice(0, 10);

  if (env.DB && typeof env.DB.prepare === 'function') {
    const now = new Date().toISOString();
    try {
      await env.DB.prepare(
        `INSERT OR IGNORE INTO resend_quota (day_key, count, updated_at) VALUES (?, 0, ?)`
      ).bind(today, now).run();

      const updated = await env.DB.prepare(
        `UPDATE resend_quota
         SET count = count + 1, updated_at = ?
         WHERE day_key = ? AND count < ?
         RETURNING count`
      ).bind(now, today, limit).first<{ count: number }>();

      if (!updated) {
        const cur = await env.DB.prepare(`SELECT count FROM resend_quota WHERE day_key = ?`)
          .bind(today)
          .first<{ count: number }>();
        return { allowed: false, count: cur?.count ?? limit, limit };
      }
      return { allowed: true, count: updated.count, limit };
    } catch {
      return { allowed: false, count: limit, limit };
    }
  }

  if (!env.KV) return { allowed: false, count: limit, limit };
  const key = `resend_daily:${today}`;
  try {
    const raw = await env.KV.get(key);
    const current = raw ? parseInt(raw, 10) || 0 : 0;
    if (current >= limit) {
      return { allowed: false, count: current, limit };
    }
    await env.KV.put(key, String(current + 1), { expirationTtl: 86400 });
    return { allowed: true, count: current + 1, limit };
  } catch {
    return { allowed: false, count: limit, limit };
  }
}

export async function getResendQuotaStatus(env: Env): Promise<{ used: number; soft_limit: number; hard_limit: number; reserved_for_resets: number }> {
  const today = new Date().toISOString().slice(0, 10);
  let used = 0;
  try {
    if (env.DB && typeof env.DB.prepare === 'function') {
      const row = await env.DB.prepare(`SELECT count FROM resend_quota WHERE day_key = ?`)
        .bind(today)
        .first<{ count: number }>();
      used = row?.count ?? 0;
    } else if (env.KV) {
      const raw = await env.KV.get(`resend_daily:${today}`);
      used = raw ? parseInt(raw, 10) || 0 : 0;
    }
  } catch {
    used = 0;
  }
  return {
    used,
    soft_limit: RESEND_DAILY_SOFT_LIMIT,
    hard_limit: RESEND_DAILY_HARD_LIMIT,
    reserved_for_resets: RESEND_DAILY_HARD_LIMIT - RESEND_DAILY_SOFT_LIMIT
  };
}

export async function sendResendEmail(
  env: Env,
  payload: ResendEmailPayload
): Promise<{ ok: boolean; skipped?: boolean; quotaExceeded?: boolean; id?: string; error?: string }> {
  if (!env.RESEND_API_KEY) {
    return { ok: true, skipped: true };
  }

  const quota = await checkAndIncrementResendQuota(env, Boolean(payload.critical));
  if (!quota.allowed) {
    console.warn(`[Resend] Daily quota limit reached (${quota.count}/${quota.limit}); skipping non-critical email.`);
    return { ok: false, quotaExceeded: true, error: 'Daily email quota reached' };
  }

  const fromEmail = env.RESEND_FROM_EMAIL || 'CINE FRAME MEDIA <onboarding@resend.dev>';
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: stripCrLf(fromEmail),
        to: (Array.isArray(payload.to) ? payload.to : [payload.to]).map((addr) => stripCrLf(addr)),
        subject: stripCrLf(payload.subject),
        html: payload.html,
        ...(payload.replyTo ? { reply_to: stripCrLf(payload.replyTo) } : {})
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.error('[Resend ERROR]', res.status, errText.slice(0, 200));
      return { ok: false, error: `Resend HTTP ${res.status}: ${errText.slice(0, 200)}` };
    }
    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: data.id };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Resend request failed' };
  }
}

export async function sendEnquiryNotificationEmails(
  env: Env,
  enquiry: {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    budget: string;
    notes: string;
    source: string;
  }
): Promise<void> {
  const officialEmail = env.OFFICIAL_EMAIL || 'cineframemedia.in@gmail.com';
  const siteUrl = (env.SITE_URL || 'https://cineframemedia.in').replace(/\/$/, '');
  const hasClientEmail = Boolean(enquiry.email && enquiry.email.includes('@'));

  const adminHtml = `
    <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:600px;margin:0 auto;background:#0B0D14;color:#F7F4EC;border-radius:16px;overflow:hidden;border:1px solid #2A2E3D;">
      <div style="padding:24px 28px;background:linear-gradient(135deg,#141824,#0B0D14);border-bottom:1px solid rgba(243,169,28,0.28);">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#F3A91C;font-weight:700;">New Lead Notification</div>
        <h1 style="margin:6px 0 0;font-size:22px;color:#FFFFFF;">${escHtml(enquiry.name)} — ${escHtml(enquiry.service)}</h1>
      </div>
      <div style="padding:24px 28px;line-height:1.6;font-size:14px;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:6px 0;color:#A5B0C5;width:130px;">Lead ID</td><td style="padding:6px 0;font-weight:600;">${escHtml(enquiry.id)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Name</td><td style="padding:6px 0;font-weight:600;">${escHtml(enquiry.name)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Email</td><td style="padding:6px 0;">${hasClientEmail ? `<a href="mailto:${escHtml(enquiry.email)}" style="color:#F3A91C;">${escHtml(enquiry.email)}</a>` : '<span style="color:#8C92A4;">Not provided</span>'}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Phone / WA</td><td style="padding:6px 0;">${escHtml(enquiry.phone)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Company</td><td style="padding:6px 0;">${escHtml(enquiry.company)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Service</td><td style="padding:6px 0;color:#F3A91C;font-weight:600;">${escHtml(enquiry.service)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Budget</td><td style="padding:6px 0;">${escHtml(enquiry.budget)}</td></tr>
          <tr><td style="padding:6px 0;color:#A5B0C5;">Source</td><td style="padding:6px 0;">${escHtml(enquiry.source)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px 16px;background:#141824;border-radius:10px;border:1px solid rgba(255,255,255,0.08);">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#F3A91C;margin-bottom:6px;">Project Details</div>
          <div style="white-space:pre-wrap;color:#E6E1D6;">${escHtml(enquiry.notes)}</div>
        </div>
        <div style="margin-top:22px;">
          <a href="${escHtml(siteUrl)}${escHtml(env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k')}" style="display:inline-block;padding:11px 22px;background:#F3A91C;color:#111;font-weight:700;text-decoration:none;border-radius:999px;">Open Admin Inbox →</a>
        </div>
      </div>
    </div>`;

  const jobs: Promise<unknown>[] = [
    sendResendEmail(env, {
      to: officialEmail,
      subject: stripCrLf(`[Cine Frame Lead] ${enquiry.name} — ${enquiry.service}`),
      html: adminHtml,
      ...(hasClientEmail ? { replyTo: enquiry.email } : {})
    })
  ];

  if (hasClientEmail) {
    const clientHtml = `
      <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:580px;margin:0 auto;background:#FAF8F3;color:#161618;border-radius:18px;overflow:hidden;border:1px solid #E5DEC9;">
        <div style="padding:28px 28px 20px;text-align:center;border-bottom:1px solid #EAE3D2;">
          <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#B87209;font-weight:700;">CINE FRAME MEDIA</div>
          <h1 style="margin:8px 0 6px;font-family:Georgia,serif;font-size:28px;color:#161618;">Thank You, ${escHtml(enquiry.name)}!</h1>
          <p style="margin:0;color:#5A5751;font-size:14.5px;">Your inquiry has been received by <strong>Cine Frame Media</strong>.</p>
        </div>
        <div style="padding:24px 28px;font-size:14px;line-height:1.65;color:#3A3834;">
          <p style="margin:0 0 14px;">We have logged your request for <strong>${escHtml(enquiry.service)}</strong> (Ref: <code>${escHtml(enquiry.id)}</code>). Our team across Mumbai &amp; Ratnagiri will review your brief and respond within 24 working hours.</p>
          <p style="margin:0 0 20px;">Need a faster response? Message us directly on WhatsApp at <a href="https://wa.me/919322018434" style="color:#B87209;font-weight:700;">+91 93220 18434</a>.</p>
          <div style="text-align:center;padding-top:14px;border-top:1px solid #EAE3D2;">
            <div style="font-size:11px;letter-spacing:0.18em;color:#78746C;margin-bottom:12px;">FOLLOW US ON INSTAGRAM</div>
            <a href="https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==" style="display:inline-block;padding:10px 22px;background:#111113;color:#F7F4EC;border:1.5px solid #DE8E0B;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;">@cineframe_media ↗</a>
          </div>
        </div>
      </div>`;

    jobs.push(
      sendResendEmail(env, {
        to: enquiry.email,
        subject: 'Thank You! Your inquiry has been received by Cine Frame Media',
        html: clientHtml,
        replyTo: officialEmail
      })
    );
  }

  await Promise.allSettled(jobs);
}

export async function sendNewsletterWelcomeEmail(
  env: Env,
  toEmail: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const officialEmail = env.OFFICIAL_EMAIL || 'cineframemedia.in@gmail.com';
  const html = `
    <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:560px;margin:0 auto;background:#FAF8F3;color:#161618;border-radius:18px;overflow:hidden;border:1px solid #E5DEC9;">
      <div style="padding:26px 28px 18px;text-align:center;border-bottom:1px solid #EAE3D2;">
        <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#B87209;font-weight:700;">CINE FRAME MEDIA</div>
        <h1 style="margin:8px 0 6px;font-family:Georgia,serif;font-size:26px;color:#161618;">You're in the Loop!</h1>
        <p style="margin:0;color:#5A5751;font-size:14px;">Thanks for subscribing to Cine Frame Media updates.</p>
      </div>
      <div style="padding:22px 28px;font-size:14px;line-height:1.65;color:#3A3834;">
        <p style="margin:0 0 14px;">You will receive curated case studies, creative production insights, and growth tips from our Mumbai &amp; Ratnagiri studio.</p>
        <div style="text-align:center;padding-top:12px;">
          <a href="https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==" style="display:inline-block;padding:10px 22px;background:#111113;color:#F7F4EC;border:1.5px solid #DE8E0B;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px;">Follow @cineframe_media ↗</a>
        </div>
      </div>
    </div>`;

  return sendResendEmail(env, {
    to: toEmail,
    subject: 'Welcome to CINE FRAME MEDIA — Creative & Growth Updates',
    html,
    replyTo: officialEmail
  });
}

export async function sendPasswordResetEmail(
  env: Env,
  toEmail: string,
  userName: string,
  resetUrl: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const html = `
    <div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:540px;margin:0 auto;background:#0B0D14;color:#F7F4EC;border-radius:16px;padding:28px;border:1px solid rgba(243,169,28,0.35);">
      <div style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#F3A91C;font-weight:700;">CINE FRAME MEDIA · SECURITY</div>
      <h1 style="margin:8px 0 12px;font-size:22px;color:#FFFFFF;">Password Reset Request</h1>
      <p style="color:#C8C4BA;font-size:14px;line-height:1.6;">Hello ${escHtml(userName)}, we received a request to reset your Cine Frame Media Studio password. This link is single-use and expires in <strong>15 minutes</strong>.</p>
      <div style="margin:22px 0;">
        <a href="${escHtml(resetUrl)}" style="display:inline-block;padding:12px 24px;background:#F3A91C;color:#111;font-weight:700;border-radius:999px;text-decoration:none;">Reset Password →</a>
      </div>
      <p style="color:#8C92A4;font-size:12px;line-height:1.5;">If you did not request this, you can safely ignore this email. Your existing password will remain unchanged.</p>
    </div>`;

  return sendResendEmail(env, {
    to: toEmail,
    subject: 'Reset your Cine Frame Media Studio password (expires in 15 mins)',
    html,
    critical: true
  });
}
