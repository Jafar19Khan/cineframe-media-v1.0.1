import { Hono } from 'hono';
import { Env } from '../types';
import {
  checkRateLimit,
  getClientIpHash,
  logSecurityEvent,
  randomHex,
  sanitizeFilename,
  sanitizeSafeUrl,
  sha256Hex,
  validateUploadedBytes,
  verifyTurnstile
} from '../services/security';
import { sendEnquiryNotificationEmails, sendNewsletterWelcomeEmail } from '../services/email';

export const publicRoutes = new Hono<{ Bindings: Env }>();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 180;
}

function cleanStr(val: unknown, maxLen: number): string {
  return String(val ?? '').trim().slice(0, maxLen);
}

function normalizeReferrerHost(rawRef: unknown): string {
  const s = cleanStr(rawRef, 200);
  if (!s) return 'direct';
  if (!s.includes('://')) return s.replace(/[^a-zA-Z0-9.-]/g, '').slice(0, 80) || 'direct';
  try {
    return new URL(s).hostname.replace(/^www\./, '').slice(0, 80) || 'direct';
  } catch {
    return 'direct';
  }
}

function getReqMeta(c: { req: { raw: Request } }) {
  const country = (c.req.raw.headers.get('CF-IPCountry') || 'unknown').slice(0, 16);
  const ua = c.req.raw.headers.get('User-Agent') || '';
  return { country, ua };
}

function scheduleBg(c: { executionCtx?: { waitUntil?: (p: Promise<unknown>) => void } }, task: Promise<unknown>): void {
  try {
    if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
      c.executionCtx.waitUntil(task);
      return;
    }
  } catch {}
  void task;
}

async function notifyOwners(env: Env, title: string, body: string): Promise<void> {
  try {
    const owners = await env.DB.prepare('SELECT id FROM users WHERE is_owner = 1 AND is_active = 1').all<{ id: string }>();
    const now = new Date().toISOString();
    const link = env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k';
    for (const o of owners.results || []) {
      await env.DB.prepare(
        'INSERT INTO notifications (id, user_id, title, body, link_url, is_read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)'
      ).bind(randomHex(12), o.id, title.slice(0, 120), body.slice(0, 280), link, now).run();
    }
  } catch {
    // Non-blocking notification failure should not fail public submission
  }
}

publicRoutes.get('/api/health', (c) => {
  return c.json({ ok: true, service: 'cineframe-media', ts: new Date().toISOString() });
});

publicRoutes.get('/api/services', async (c) => {
  try {
    const [srvs, subs] = await Promise.all([
      c.env.DB.prepare(
        `SELECT id, idx, num, slug, title, short_title, hero_title, hero_sub, summary, purpose, who_json, why_text, impact_text, hero_img, theme_json, sort_order
         FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
      ).all(),
      c.env.DB.prepare(
        `SELECT id, service_id, num, slug, name, for_who, brief, specs_json, turnaround, sort_order
         FROM subcategories WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
      ).all().catch(() => ({ results: [] }))
    ]);
    const subMap = new Map<number, unknown[]>();
    for (const sb of (subs.results || []) as Array<{ service_id: number; specs_json?: string }>) {
      const list = subMap.get(sb.service_id) || [];
      let specs: string[] = [];
      try { specs = JSON.parse(sb.specs_json || '[]'); } catch {}
      list.push({ ...sb, specs });
      subMap.set(sb.service_id, list);
    }
    const services = ((srvs.results || []) as Array<{ id: number; who_json?: string; theme_json?: string }>).map((s) => {
      let who: string[] = [];
      let theme: Record<string, string> = {};
      try { who = JSON.parse(s.who_json || '[]'); } catch {}
      try { theme = JSON.parse(s.theme_json || '{}'); } catch {}
      return { ...s, who, theme, subcategories: subMap.get(s.id) || [] };
    });
    return c.json({ ok: true, services }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, services: [] });
  }
});

publicRoutes.get('/api/packages', async (c) => {
  try {
    const rows = await c.env.DB.prepare(
      `SELECT p.id, p.tier_group, p.service_id, s.title AS service_title, s.slug AS service_slug,
              p.name, p.badge, p.price_label, p.features_json, p.is_featured, p.sort_order
       FROM packages p
       LEFT JOIN services s ON s.id = p.service_id
       WHERE p.is_published = 1
       ORDER BY p.sort_order ASC, p.id ASC`
    ).all();
    const packages = ((rows.results || []) as Array<{ features_json?: string }>).map((pk) => {
      let features: string[] = [];
      try { features = JSON.parse(pk.features_json || '[]'); } catch {}
      return { ...pk, features };
    });
    return c.json({ ok: true, packages }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, packages: [] });
  }
});

publicRoutes.get('/api/wall', async (c) => {
  try {
    const rows = await c.env.DB.prepare(
      `SELECT id, title, category, img_url, alt_text, sort_order
       FROM wall_items WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
    ).all();
    return c.json({ ok: true, items: rows.results || [] }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, items: [] });
  }
});

publicRoutes.get('/api/spotlights', async (c) => {
  try {
    const rows = await c.env.DB.prepare(
      `SELECT id, eyebrow, title_line1, title_line2, cta_label, cta_type, cta_target, img_url, alt_text, sort_order
       FROM spotlights WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
    ).all();
    return c.json({ ok: true, spotlights: rows.results || [] }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, spotlights: [] });
  }
});

publicRoutes.get('/api/reels', async (c) => {
  try {
    let rows;
    try {
      rows = await c.env.DB.prepare(
        `SELECT id, cat, title, desc_text, img_url, alt_text, video_url, reel_type, instagram_url, video_key
         FROM reels WHERE is_published = 1 ORDER BY sort_order ASC, id DESC`
      ).all();
    } catch {
      rows = await c.env.DB.prepare(
        `SELECT id, cat, title, desc_text, img_url, alt_text, video_url
         FROM reels WHERE is_published = 1 ORDER BY sort_order ASC, id DESC`
      ).all();
    }
    return c.json({ ok: true, reels: rows.results || [] }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, reels: [] });
  }
});

publicRoutes.get('/api/team', async (c) => {
  try {
    let rows;
    try {
      rows = await c.env.DB.prepare(
        `SELECT id, group_name, initials, name, role_title, skills, avatar_url
         FROM team_members WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
      ).all();
    } catch {
      rows = await c.env.DB.prepare(
        `SELECT id, group_name, initials, name, role_title, skills
         FROM team_members WHERE is_published = 1 ORDER BY sort_order ASC, id ASC`
      ).all();
    }
    return c.json({ ok: true, team: rows.results || [] }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, team: [] });
  }
});

publicRoutes.get('/api/portfolio', async (c) => {
  try {
    const rows = await c.env.DB.prepare(
      `SELECT p.id, p.service_id, s.idx AS srv_idx, s.slug AS srv_slug, s.title AS srv_title,
              p.subcategory_name, p.title, p.kind, p.img_url, p.alt_text, p.video_url
       FROM portfolio_items p
       JOIN services s ON s.id = p.service_id
       WHERE p.is_published = 1 AND s.is_published = 1
       ORDER BY p.sort_order ASC, p.id DESC`
    ).all();
    return c.json({ ok: true, items: rows.results || [] }, 200, {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300'
    });
  } catch {
    return c.json({ ok: true, items: [] });
  }
});

// Privacy-friendly cookieless page view & UTM attribution tracker
publicRoutes.post('/api/public/track', async (c) => {
  const { country, ua } = getReqMeta(c);
  if (/bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptime/i.test(ua)) {
    return c.json({ ok: true, ignored: true });
  }

  const ipHash = await getClientIpHash(c.req.raw);
  const rl = await checkRateLimit(c.env.DB, `track:${ipHash}`, 120, 60);
  if (!rl.allowed) {
    return c.json({ ok: false }, 429);
  }

  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const path = cleanStr(body.path, 200) || '/';
  const referrerHost = normalizeReferrerHost(body.referrer || body.referrer_host);
  const utmSource = cleanStr(body.utm_source, 80);
  const utmMedium = cleanStr(body.utm_medium, 80);
  const utmCampaign = cleanStr(body.utm_campaign, 120);
  const rawDevice = cleanStr(body.device_type, 20).toLowerCase();
  const deviceType = rawDevice === 'mobile' || rawDevice === 'tablet' ? rawDevice : 'desktop';

  const today = new Date().toISOString().slice(0, 10);
  const sessionHash = (await sha256Hex(`${ipHash}:${today}:${ua.slice(0, 60)}`)).slice(0, 24);

  try {
    await c.env.DB.prepare(
      `INSERT INTO page_views (id, path, referrer_host, utm_source, utm_medium, utm_campaign, device_type, country, session_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(randomHex(10), path, referrerHost, utmSource, utmMedium, utmCampaign, deviceType, country, sessionHash, new Date().toISOString())
      .run();
  } catch {}

  return c.json({ ok: true });
});

publicRoutes.post('/api/enquiry', async (c) => {
  let body: Record<string, unknown> = {};
  const ct = c.req.header('Content-Type') || '';
  try {
    if (ct.includes('application/json')) {
      body = (await c.req.json()) as Record<string, unknown>;
    } else if (ct.includes('multipart/form-data') || ct.includes('application/x-www-form-urlencoded')) {
      const fd = await c.req.formData();
      fd.forEach((v, k) => {
        if (typeof v === 'string') body[k] = v;
      });
    } else {
      body = (await c.req.json()) as Record<string, unknown>;
    }
  } catch {
    return c.json({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  const ipHash = await getClientIpHash(c.req.raw);
  const { country, ua } = getReqMeta(c);

  // Layer 1: Honeypot check
  const hp = cleanStr(body.website || body.website_url || body.company_website || body.cpHp || body._gotcha, 100);
  if (hp) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'honeypot_caught', severity: 'medium', path: '/api/enquiry', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Honeypot field filled on /api/enquiry'
    }));
    return c.json({ ok: true, message: 'Enquiry received.' });
  }

  // Layer 2: Mandatory form_started_at timing anti-bot check (rejects missing or < 1200ms)
  const startedAt = Number(body.form_started_at);
  if (!Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < 1200) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'honeypot_caught', severity: 'low', path: '/api/enquiry', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Missing or sub-1200ms form_started_at'
    }));
    return c.json({ ok: false, error: 'Please take a moment to review your details and submit again.' }, 400);
  }

  // Layer 3: Strict atomic per-IP rate limiting (protects Resend 100/day free-tier quota)
  const rl = await checkRateLimit(c.env.DB, `enquiry:${ipHash}`, 5, 600);
  if (!rl.allowed) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'rate_limited_429', severity: 'high', path: '/api/enquiry', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Enquiry submission rate limit exceeded'
    }));
    return c.json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, 429);
  }

  // Layer 4: Cloudflare Turnstile verification
  const turnstileToken = cleanStr(body['cf-turnstile-response'] || body.turnstileToken, 4096);
  const tsOk = await verifyTurnstile(c.env, turnstileToken, c.req.raw);
  if (!tsOk) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'turnstile_failed', severity: 'medium', path: '/api/enquiry', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Turnstile challenge failed on /api/enquiry'
    }));
    return c.json({ ok: false, error: 'Security verification failed. Please retry.' }, 400);
  }

  const name = cleanStr(body.name, 120);
  const email = cleanStr(body.email, 180).toLowerCase();
  const phone = cleanStr(body.phone, 40);
  const company = cleanStr(body.company, 140) || 'Not specified';
  const service = cleanStr(body.service, 140) || 'General Enquiry';
  const budget = cleanStr(body.budget, 120) || 'Need Custom Quotation';
  const notes = cleanStr(body.notes || body.message, 3000);
  const source = cleanStr(body.source, 160) || '/';

  // Attribution fields
  const referrerHost = normalizeReferrerHost(body.referrer_host || body.referrer);
  const utmSource = cleanStr(body.utm_source, 80);
  const utmMedium = cleanStr(body.utm_medium, 80);
  const utmCampaign = cleanStr(body.utm_campaign, 120);
  const landingPath = cleanStr(body.landing_path, 200) || source;
  const formSource = cleanStr(body.form_source, 80) || 'enquiry';

  if (name.length < 2) return c.json({ ok: false, error: 'Please enter your name.' }, 400);
  if (!email || !isValidEmail(email)) return c.json({ ok: false, field: 'email', error: 'Please enter a valid email address.' }, 400);
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) return c.json({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, 400);
  if (notes.length < 2) return c.json({ ok: false, error: 'Please enter brief project details.' }, 400);

  let isDuplicate = false;
  if (c.env.KV) {
    const dupKey = `enq_dup:${ipHash}:${phoneDigits}`;
    const prev = await c.env.KV.get(dupKey).catch(() => null);
    if (prev) isDuplicate = true;
    else await c.env.KV.put(dupKey, '1', { expirationTtl: 180 }).catch(() => {});
  }

  const id = `enq_${randomHex(8)}`;
  const now = new Date().toISOString();

  try {
    await c.env.DB.prepare(
      `INSERT INTO enquiries (
         id, name, email, phone, company, service, budget, notes, source,
         status, inquiry_status, internal_notes,
         referrer_host, utm_source, utm_medium, utm_campaign, landing_path, form_source, country,
         created_at, updated_at
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 'New', '', ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id, name, email, phone, company, service, budget, notes, source,
        referrerHost, utmSource, utmMedium, utmCampaign, landingPath, formSource, country,
        now, now
      )
      .run();
  } catch {
    await c.env.DB.prepare(
      `INSERT INTO enquiries (id, name, email, phone, company, service, budget, notes, source, status, internal_notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?)`
    ).bind(id, name, email, phone, company, service, budget, notes, source, now, now).run();
  }

  const emailPromise = isDuplicate
    ? Promise.resolve()
    : sendEnquiryNotificationEmails(c.env, {
        id, name, email, phone, company, service, budget, notes, source
      });
  const notifyPromise = notifyOwners(c.env, `New Enquiry: ${name}`, `${service} (${budget}) from ${company}`);

  scheduleBg(c, Promise.allSettled([emailPromise, notifyPromise]));
  return c.json({ ok: true, id, message: 'Thank you. Your enquiry has been received.' });
});

publicRoutes.post('/api/careers/apply', async (c) => {
  const ct = c.req.header('Content-Type') || '';
  let roleTitle = '';
  let name = '';
  let email = '';
  let phone = '';
  let portfolioUrl = '';
  let note = '';
  let turnstileToken = '';
  let hp = '';
  let startedAt = 0;
  let referrerHost = 'direct';
  let utmSource = '';
  let landingPath = '/';
  let resumeFile: File | null = null;

  try {
    if (ct.includes('multipart/form-data')) {
      const fd = await c.req.formData();
      roleTitle = cleanStr(fd.get('role') || fd.get('role_title') || fd.get('roleTitle'), 140);
      name = cleanStr(fd.get('name'), 120);
      email = cleanStr(fd.get('email'), 180).toLowerCase();
      phone = cleanStr(fd.get('phone'), 40);
      portfolioUrl = cleanStr(fd.get('portfolio') || fd.get('portfolio_url') || fd.get('portfolioUrl'), 350);
      note = cleanStr(fd.get('note'), 2500);
      turnstileToken = cleanStr(fd.get('cf-turnstile-response') || fd.get('turnstileToken'), 4096);
      hp = cleanStr(fd.get('website') || fd.get('website_url') || fd.get('_gotcha'), 100);
      startedAt = Number(fd.get('form_started_at'));
      referrerHost = normalizeReferrerHost(fd.get('referrer_host') || fd.get('referrer'));
      utmSource = cleanStr(fd.get('utm_source'), 80);
      landingPath = cleanStr(fd.get('landing_path'), 200) || '/';
      const rf = fd.get('resume');
      if (rf && typeof rf === 'object' && 'arrayBuffer' in rf && (rf as File).size > 0) {
        resumeFile = rf as File;
      }
    } else {
      const body = (await c.req.json()) as Record<string, unknown>;
      roleTitle = cleanStr(body.role || body.role_title || body.roleTitle, 140);
      name = cleanStr(body.name, 120);
      email = cleanStr(body.email, 180).toLowerCase();
      phone = cleanStr(body.phone, 40);
      portfolioUrl = cleanStr(body.portfolio || body.portfolio_url || body.portfolioUrl, 350);
      note = cleanStr(body.note, 2500);
      turnstileToken = cleanStr(body['cf-turnstile-response'] || body.turnstileToken, 4096);
      hp = cleanStr(body.website || body.website_url || body._gotcha, 100);
      startedAt = Number(body.form_started_at);
      referrerHost = normalizeReferrerHost(body.referrer_host || body.referrer);
      utmSource = cleanStr(body.utm_source, 80);
      landingPath = cleanStr(body.landing_path, 200) || '/';
    }
  } catch {
    return c.json({ ok: false, error: 'Invalid application submission.' }, 400);
  }

  const ipHash = await getClientIpHash(c.req.raw);
  const { country, ua } = getReqMeta(c);

  if (hp) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'honeypot_caught', severity: 'medium', path: '/api/careers/apply', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Honeypot caught on /api/careers/apply'
    }));
    return c.json({ ok: true, message: 'Application received.' });
  }

  if (!Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < 1200) {
    return c.json({ ok: false, error: 'Please take a moment before submitting your application.' }, 400);
  }

  const rl = await checkRateLimit(c.env.DB, `careers:${ipHash}`, 5, 600);
  if (!rl.allowed) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'rate_limited_429', severity: 'high', path: '/api/careers/apply', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Career application rate limit exceeded'
    }));
    return c.json({ ok: false, error: 'Too many submissions. Please try again later.' }, 429);
  }

  const tsOk = await verifyTurnstile(c.env, turnstileToken, c.req.raw);
  if (!tsOk) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'turnstile_failed', severity: 'medium', path: '/api/careers/apply', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Turnstile failed on /api/careers/apply'
    }));
    return c.json({ ok: false, error: 'Security verification failed. Please retry.' }, 400);
  }

  if (!roleTitle) return c.json({ ok: false, error: 'Please specify the role.' }, 400);
  if (name.length < 2) return c.json({ ok: false, error: 'Please enter your full name.' }, 400);
  if (!isValidEmail(email)) return c.json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (phone.replace(/\D/g, '').length < 10) return c.json({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, 400);

  const safePortfolioUrl = sanitizeSafeUrl(portfolioUrl, false);
  if (!safePortfolioUrl) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'xss_or_invalid_payload', severity: 'high', path: '/api/careers/apply', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Blocked unsafe portfolio_url scheme'
    }));
    return c.json({ ok: false, error: 'Please provide a valid http(s) portfolio or LinkedIn URL.' }, 400);
  }

  const id = `app_${randomHex(8)}`;
  let resumeKey: string | null = null;
  let resumeFilename: string | null = null;
  const MAX_RESUME_BYTES = 5 * 1024 * 1024;

  if (resumeFile) {
    if (resumeFile.size <= 0 || resumeFile.size > MAX_RESUME_BYTES) {
      return c.json({ ok: false, error: 'Resume file must be between 1 byte and 5 MB.' }, 400);
    }
    const allowedResumeTypes = new Set([
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]);
    if (!allowedResumeTypes.has(resumeFile.type)) {
      return c.json({ ok: false, error: 'Resume must be a PDF, DOC, or DOCX file.' }, 400);
    }
    const bytes = new Uint8Array(await resumeFile.arrayBuffer());
    const check = validateUploadedBytes(resumeFile.type, bytes, MAX_RESUME_BYTES);
    if (!check.ok) {
      return c.json({ ok: false, error: check.error || 'Invalid resume file.' }, 400);
    }
    const safeName = sanitizeFilename(resumeFile.name || `resume.${check.ext || 'pdf'}`);
    resumeKey = `resumes/${id}_${safeName}`;
    resumeFilename = safeName;
    await c.env.MEDIA.put(resumeKey, bytes, {
      httpMetadata: { contentType: resumeFile.type }
    });
  }

  const now = new Date().toISOString();
  try {
    await c.env.DB.prepare(
      `INSERT INTO career_applications (id, role_title, name, email, phone, portfolio_url, resume_r2_key, resume_filename, note, status, internal_notes, referrer_host, utm_source, landing_path, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?, ?, ?, ?)`
    ).bind(id, roleTitle, name, email, phone, safePortfolioUrl, resumeKey, resumeFilename, note, referrerHost, utmSource, landingPath, now).run();
  } catch {
    await c.env.DB.prepare(
      `INSERT INTO career_applications (id, role_title, name, email, phone, portfolio_url, resume_r2_key, resume_filename, note, status, internal_notes, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', '', ?)`
    ).bind(id, roleTitle, name, email, phone, safePortfolioUrl, resumeKey, resumeFilename, note, now).run();
  }

  await notifyOwners(c.env, `New Career Application: ${name}`, `Applied for ${roleTitle}`);
  return c.json({ ok: true, id, message: 'Application submitted successfully.' });
});

publicRoutes.post('/api/newsletter', async (c) => {
  let body: Record<string, unknown> = {};
  try {
    body = (await c.req.json()) as Record<string, unknown>;
  } catch {
    return c.json({ ok: false, error: 'Invalid request payload.' }, 400);
  }

  const ipHash = await getClientIpHash(c.req.raw);
  const { country, ua } = getReqMeta(c);

  if (cleanStr(body.website || body.website_url || body._gotcha, 100)) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'honeypot_caught', severity: 'medium', path: '/api/newsletter', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Honeypot caught on /api/newsletter'
    }));
    return c.json({ ok: true, message: 'Subscribed.' });
  }

  const startedAt = Number(body.form_started_at);
  if (!Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < 1000) {
    return c.json({ ok: false, error: 'Please wait a moment before subscribing.' }, 400);
  }

  const rl = await checkRateLimit(c.env.DB, `newsletter:${ipHash}`, 5, 600);
  if (!rl.allowed) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'rate_limited_429', severity: 'high', path: '/api/newsletter', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Newsletter rate limit exceeded'
    }));
    return c.json({ ok: false, error: 'Too many requests. Please try again later.' }, 429);
  }

  const turnstileToken = cleanStr(body['cf-turnstile-response'] || body.turnstileToken, 4096);
  const tsOk = await verifyTurnstile(c.env, turnstileToken, c.req.raw);
  if (!tsOk) {
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'turnstile_failed', severity: 'medium', path: '/api/newsletter', method: 'POST',
      ipHash, country, userAgent: ua, details: 'Turnstile failed on /api/newsletter'
    }));
    return c.json({ ok: false, error: 'Security verification failed.' }, 400);
  }

  const email = cleanStr(body.email, 180).toLowerCase();
  if (!isValidEmail(email)) {
    return c.json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const referrerHost = normalizeReferrerHost(body.referrer_host || body.referrer);
  const utmSource = cleanStr(body.utm_source, 80);
  const utmMedium = cleanStr(body.utm_medium, 80);
  const utmCampaign = cleanStr(body.utm_campaign, 120);
  const landingPath = cleanStr(body.landing_path, 200) || '/';

  const existing = await c.env.DB.prepare(
    'SELECT id, status FROM newsletter_subscribers WHERE email = ?'
  ).bind(email).first<{ id: string; status: string }>();

  if (!existing) {
    try {
      await c.env.DB.prepare(
        `INSERT INTO newsletter_subscribers (id, email, status, referrer_host, utm_source, utm_medium, utm_campaign, landing_path, created_at)
         VALUES (?, ?, 'active', ?, ?, ?, ?, ?, ?)`
      ).bind(`sub_${randomHex(8)}`, email, referrerHost, utmSource, utmMedium, utmCampaign, landingPath, new Date().toISOString()).run();
    } catch {
      await c.env.DB.prepare(
        `INSERT INTO newsletter_subscribers (id, email, status, created_at) VALUES (?, ?, 'active', ?)`
      ).bind(`sub_${randomHex(8)}`, email, new Date().toISOString()).run();
    }

    const welcomeJob = sendNewsletterWelcomeEmail(c.env, email);
    const notifyJob = notifyOwners(c.env, 'New Newsletter Subscriber', email);
    scheduleBg(c, Promise.allSettled([welcomeJob, notifyJob]));
  }

  return c.json({ ok: true, message: 'Thank you for subscribing to our updates.' });
});

// Public R2 Media Delivery with HTTP Range (206 Partial Content) for smooth video streaming
publicRoutes.get('/media/*', async (c) => {
  const key = c.req.path.replace(/^\/media\//, '');
  if (!key || key.includes('..') || key.startsWith('resumes/') || key.startsWith('deliverables/')) {
    const ipHash = await getClientIpHash(c.req.raw);
    const { country, ua } = getReqMeta(c);
    scheduleBg(c, logSecurityEvent(c.env, {
      eventType: 'blocked_media_probe',
      severity: 'high',
      path: c.req.path,
      method: 'GET',
      ipHash,
      country,
      userAgent: ua,
      details: `Blocked private R2 path access: ${key.slice(0, 120)}`
    }));
    return c.text('Forbidden', 403);
  }

  const rangeHeader = c.req.header('Range');
  const obj = await c.env.MEDIA.get(key, rangeHeader ? { range: c.req.raw.headers } : undefined);
  if (!obj) {
    return c.text('Not Found', 404);
  }

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  if (!headers.get('Content-Type')) {
    if (key.endsWith('.mp4')) headers.set('Content-Type', 'video/mp4');
    else if (key.endsWith('.webm')) headers.set('Content-Type', 'video/webm');
    else if (key.endsWith('.mov')) headers.set('Content-Type', 'video/quicktime');
  }
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  headers.set('X-Content-Type-Options', 'nosniff');

  if (rangeHeader && obj.range) {
    const r = obj.range as { offset?: number; length?: number };
    const start = r.offset ?? 0;
    const len = r.length ?? obj.size;
    const end = Math.max(start, start + len - 1);
    headers.set('Content-Range', `bytes ${start}-${end}/${obj.size}`);
    headers.set('Content-Length', String(len));
    return new Response(obj.body, { status: 206, headers });
  }

  headers.set('Content-Length', String(obj.size));
  return new Response(obj.body, { status: 200, headers });
});

// Public Certificate Verification API
publicRoutes.get('/api/verify/:certCode', async (c) => {
  const certCode = String(c.req.param('certCode') || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
  if (!certCode) return c.json({ ok: false, error: 'Invalid certificate code' }, 400);
  try {
    const row = await c.env.DB.prepare(
      `SELECT cert_code, recipient_name, role_or_work, department, work_type, start_date, end_date, issued_at, description, issuer_name, status
       FROM certificates WHERE UPPER(cert_code) = ? LIMIT 1`
    ).bind(certCode).first();
    if (!row) return c.json({ ok: false, error: 'Certificate not found' }, 404);
    return c.json({ ok: true, certificate: row });
  } catch {
    return c.json({ ok: false, error: 'Verification service unavailable' }, 500);
  }
});
