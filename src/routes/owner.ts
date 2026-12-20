import { Context, Hono, Next } from 'hono';
import { Env, PermissionKey, SessionContext } from '../types';
import { getResendQuotaStatus, sendPasswordResetEmail } from '../services/email';
import {
  getClientIpHash,
  getSessionContext,
  hasAnyAdminPermission,
  hasPermission,
  hashPassword,
  logSecurityEvent,
  MAX_REEL_VIDEO_BYTES,
  parseUserPermissions,
  randomHex,
  sanitizeFilename,
  sanitizeSafeUrl,
  sha256Hex,
  signPreviewToken,
  validateUploadedBytes,
  verifyCsrf,
  writeAuditLog
} from '../services/security';
import { invalidateCacheOnPublish } from '../services/ssr';

type AppCtx = { Bindings: Env; Variables: { session: SessionContext } };

export const ownerRoutes = new Hono<AppCtx>();

ownerRoutes.use('/api/owner/*', async (c, next) => {
  const session = await getSessionContext(c);
  if (!session) {
    const ipHash = await getClientIpHash(c.req.raw);
    await logSecurityEvent(c.env, {
      eventType: 'unauthorized_admin_attempt',
      severity: 'high',
      path: c.req.path,
      method: c.req.method,
      ipHash,
      country: (c.req.raw.headers.get('CF-IPCountry') || 'unknown').slice(0, 16),
      userAgent: c.req.raw.headers.get('User-Agent') || '',
      details: 'Unauthenticated request to /api/owner/*'
    });
    return c.json({ ok: false, error: 'Unauthorized' }, 401);
  }
  if (!hasAnyAdminPermission(session.user)) {
    const ipHash = await getClientIpHash(c.req.raw);
    await logSecurityEvent(c.env, {
      eventType: 'unauthorized_admin_attempt',
      severity: 'high',
      path: c.req.path,
      method: c.req.method,
      ipHash,
      country: (c.req.raw.headers.get('CF-IPCountry') || 'unknown').slice(0, 16),
      userAgent: c.req.raw.headers.get('User-Agent') || '',
      details: `Forbidden role ${session.user.email}`
    });
    return c.json({ ok: false, error: 'Forbidden: Studio Admin access required' }, 403);
  }
  if (!verifyCsrf(c, session)) return c.json({ ok: false, error: 'Invalid CSRF token' }, 403);
  c.set('session', session);
  await next();
});

function requirePerm(perm: PermissionKey) {
  return async (c: Context<AppCtx>, next: Next) => {
    const session = c.get('session');
    if (!hasPermission(session.user, perm)) {
      return c.json({ ok: false, error: `Forbidden: Missing ${perm} permission` }, 403);
    }
    await next();
  };
}

function requireOwnerOnly() {
  return async (c: Context<AppCtx>, next: Next) => {
    const session = c.get('session');
    if (session.user.is_owner !== 1) {
      return c.json({ ok: false, error: 'Forbidden: Owner access required' }, 403);
    }
    await next();
  };
}

async function bumpDraft(env: Env): Promise<void> {
  await env.DB.prepare('UPDATE publish_state SET draft_version = draft_version + 1 WHERE id = 1').run();
}

export function csvEscape(val: unknown): string {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = "'" + s;
  }
  return `"${s.replace(/"/g, '""')}"`;
}

async function deleteR2IfOrphan(env: Env, urlOrKey: string | null | undefined): Promise<void> {
  if (!urlOrKey) return;
  const key = urlOrKey.startsWith('/media/') ? urlOrKey.slice('/media/'.length) : urlOrKey;
  if (!key || key.startsWith('/') || key.startsWith('http')) return;
  const mediaUrl = `/media/${key}`;
  try {
    const [pRef, wRef, rRef, tRef, mRef] = await Promise.all([
      env.DB.prepare('SELECT COUNT(*) AS c FROM portfolio_items WHERE img_url = ? OR video_url = ?').bind(mediaUrl, mediaUrl).first<{ c: number }>(),
      env.DB.prepare('SELECT COUNT(*) AS c FROM wall_items WHERE img_url = ?').bind(mediaUrl).first<{ c: number }>().catch(() => ({ c: 0 })),
      env.DB.prepare('SELECT COUNT(*) AS c FROM reels WHERE img_url = ? OR video_url = ? OR video_key = ?').bind(mediaUrl, mediaUrl, key).first<{ c: number }>(),
      env.DB.prepare('SELECT COUNT(*) AS c FROM team_members WHERE avatar_url = ?').bind(mediaUrl).first<{ c: number }>().catch(() => ({ c: 0 })),
      env.DB.prepare('SELECT COUNT(*) AS c FROM media_assets WHERE r2_key = ?').bind(key).first<{ c: number }>()
    ]);
    const totalRefs = (pRef?.c || 0) + (wRef?.c || 0) + (rRef?.c || 0) + (tRef?.c || 0) + (mRef?.c || 0);
    if (totalRefs === 0) {
      await env.MEDIA.delete(key).catch(() => {});
    }
  } catch {}
}

function isValidInstagramUrl(url: string): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && (u.hostname === 'instagram.com' || u.hostname === 'www.instagram.com');
  } catch {
    return false;
  }
}

// Dashboard Overview
ownerRoutes.get('/api/owner/dashboard', async (c) => {
  const [enqNew, enqTot, appsNew, newsTot, projAct, taskRev, srvTot, pubState] = await Promise.all([
    c.env.DB.prepare("SELECT COUNT(*) AS c FROM enquiries WHERE status = 'new'").first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS c FROM enquiries').first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS c FROM career_applications WHERE status = 'new'").first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS c FROM newsletter_subscribers').first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS c FROM projects WHERE status IN ('active', 'in_review')").first<{ c: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS c FROM tasks WHERE status = 'submitted'").first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS c FROM services WHERE is_published = 1').first<{ c: number }>(),
    c.env.DB.prepare('SELECT * FROM publish_state WHERE id = 1').first()
  ]);

  return c.json({
    ok: true,
    stats: {
      newEnquiries: enqNew?.c || 0,
      totalEnquiries: enqTot?.c || 0,
      newApplications: appsNew?.c || 0,
      newsletterSubscribers: newsTot?.c || 0,
      activeProjects: projAct?.c || 0,
      tasksAwaitingReview: taskRev?.c || 0,
      publishedServices: srvTot?.c || 0
    },
    publishState: pubState
  });
});

// Publish & Signed Preview
ownerRoutes.post('/api/owner/preview-token', requirePerm('can_manage_seo'), async (c) => {
  const token = await signPreviewToken(c.env, 3600);
  return c.json({ ok: true, token, previewUrl: `/?preview=${encodeURIComponent(token)}` });
});

ownerRoutes.post('/api/owner/publish', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const version = await invalidateCacheOnPublish(c.env, session.user.email);
  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'site_published', 'publish_state', '1', { version }, ipHash);
  return c.json({ ok: true, published_version: version, published_at: new Date().toISOString() });
});

// Site Settings (NAP, Socials, Banners)
ownerRoutes.get('/api/owner/settings', requirePerm('can_manage_seo'), async (c) => {
  const rows = await c.env.DB.prepare('SELECT key, value_json, updated_at FROM site_settings').all<{
    key: string;
    value_json: string;
    updated_at: string;
  }>();
  const settings: Record<string, unknown> = {};
  for (const r of rows.results || []) {
    try {
      settings[r.key] = JSON.parse(r.value_json);
    } catch {
      settings[r.key] = r.value_json;
    }
  }
  return c.json({ ok: true, settings });
});

ownerRoutes.put('/api/owner/settings', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const now = new Date().toISOString();
  for (const [key, val] of Object.entries(body)) {
    await c.env.DB.prepare(
      `INSERT INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
    ).bind(key.slice(0, 60), JSON.stringify(val), now).run();
  }
  await bumpDraft(c.env);
  await invalidateCacheOnPublish(c.env, session.user.email).catch(() => {});
  await writeAuditLog(c.env, session.user.id, session.user.email, 'settings_updated', 'site_settings', 'all', { keys: Object.keys(body) });
  return c.json({ ok: true });
});

// Services CRUD (with auto 301 redirect on slug change)
ownerRoutes.get('/api/owner/services', requirePerm('can_manage_seo'), async (c) => {
  const [services, subs] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC').all(),
    c.env.DB.prepare('SELECT * FROM subcategories ORDER BY service_id ASC, sort_order ASC, id ASC').all()
  ]);
  return c.json({ ok: true, services: services.results || [], subcategories: subs.results || [] });
});

ownerRoutes.post('/api/owner/services', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  const now = new Date().toISOString();
  const slug = String(b.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (!slug || !b.title) return c.json({ ok: false, error: 'Slug and title are required.' }, 400);

  const res = await c.env.DB.prepare(
    `INSERT INTO services (idx, num, slug, title, short_title, hero_title, hero_sub, summary, purpose, who_json, why_text, impact_text, hero_img, theme_json, sort_order, is_published, seo_title, seo_description, og_image, robots, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    Number(b.idx || 0),
    String(b.num || '06'),
    slug,
    String(b.title),
    String(b.short_title || b.title),
    String(b.hero_title || b.title),
    String(b.hero_sub || ''),
    String(b.summary || ''),
    String(b.purpose || ''),
    JSON.stringify(Array.isArray(b.who) ? b.who : []),
    String(b.why_text || ''),
    String(b.impact_text || ''),
    String(b.hero_img || '/assets/portfolio/pf-01.webp'),
    JSON.stringify(b.theme || { accent: '#DE8E0B', dark: '#0B0B0D' }),
    Number(b.sort_order || 10),
    b.is_published === 0 ? 0 : 1,
    String(b.seo_title || `${b.title} | CINE FRAME MEDIA`),
    String(b.seo_description || b.summary || ''),
    String(b.og_image || b.hero_img || '/assets/og-preview.webp'),
    String(b.robots || 'index, follow'),
    now
  ).run();

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'service_created', 'service', String(res.meta.last_row_id), { slug });
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/services/:id', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  const existing = await c.env.DB.prepare('SELECT slug FROM services WHERE id = ?').bind(id).first<{ slug: string }>();
  if (!existing) return c.json({ ok: false, error: 'Service not found.' }, 404);

  const b = (await c.req.json()) as Record<string, unknown>;
  const newSlug = String(b.slug || existing.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE services SET num = ?, slug = ?, title = ?, short_title = ?, hero_title = ?, hero_sub = ?, summary = ?, purpose = ?,
      who_json = ?, why_text = ?, impact_text = ?, hero_img = ?, sort_order = ?, is_published = ?,
      seo_title = ?, seo_description = ?, og_image = ?, robots = ?, updated_at = ?
     WHERE id = ?`
  ).bind(
    String(b.num || '01'),
    newSlug,
    String(b.title || ''),
    String(b.short_title || b.title || ''),
    String(b.hero_title || b.title || ''),
    String(b.hero_sub || ''),
    String(b.summary || ''),
    String(b.purpose || ''),
    typeof b.who_json === 'string' ? b.who_json : JSON.stringify(b.who || []),
    String(b.why_text || ''),
    String(b.impact_text || ''),
    String(b.hero_img || '/assets/portfolio/pf-01.webp'),
    Number(b.sort_order ?? 0),
    b.is_published === 0 ? 0 : 1,
    String(b.seo_title || ''),
    String(b.seo_description || ''),
    String(b.og_image || ''),
    String(b.robots || 'index, follow'),
    now,
    id
  ).run();

  if (existing.slug !== newSlug) {
    await c.env.DB.prepare(
      `INSERT OR REPLACE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)`
    ).bind(`/services/${existing.slug}`, `/services/${newSlug}`, now).run();
    await c.env.DB.prepare(
      `INSERT OR REPLACE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)`
    ).bind(`/services/${existing.slug}.html`, `/services/${newSlug}`, now).run();
  }

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'service_updated', 'service', String(id), { newSlug });
  return c.json({ ok: true });
});

ownerRoutes.delete('/api/owner/services/:id', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM services WHERE id = ?').bind(id).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'service_deleted', 'service', String(id), {});
  return c.json({ ok: true });
});

// Subcategories CRUD
ownerRoutes.post('/api/owner/subcategories', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  const serviceId = Number(b.service_id);
  const slug = String(b.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (!serviceId || !slug || !b.name) return c.json({ ok: false, error: 'service_id, slug, and name are required.' }, 400);
  const now = new Date().toISOString();

  const res = await c.env.DB.prepare(
    `INSERT INTO subcategories (service_id, num, slug, name, for_who, brief, specs_json, turnaround, sort_order, is_published, seo_title, seo_description, og_image, robots, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    serviceId,
    String(b.num || '01'),
    slug,
    String(b.name),
    String(b.for_who || ''),
    String(b.brief || ''),
    typeof b.specs_json === 'string' ? b.specs_json : JSON.stringify(b.specs || []),
    String(b.turnaround || ''),
    Number(b.sort_order ?? 0),
    b.is_published === 0 ? 0 : 1,
    String(b.seo_title || ''),
    String(b.seo_description || ''),
    String(b.og_image || ''),
    String(b.robots || 'index, follow'),
    now
  ).run();

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'subcategory_created', 'subcategory', String(res.meta.last_row_id), { slug });
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/subcategories/:id', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  const existing = await c.env.DB.prepare(
    `SELECT sc.slug, s.slug AS srv_slug FROM subcategories sc JOIN services s ON s.id = sc.service_id WHERE sc.id = ?`
  ).bind(id).first<{ slug: string; srv_slug: string }>();
  if (!existing) return c.json({ ok: false, error: 'Subcategory not found.' }, 404);

  const b = (await c.req.json()) as Record<string, unknown>;
  const newSlug = String(b.slug || existing.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE subcategories SET num = ?, slug = ?, name = ?, for_who = ?, brief = ?, specs_json = ?, turnaround = ?,
      sort_order = ?, is_published = ?, seo_title = ?, seo_description = ?, og_image = ?, robots = ?, updated_at = ?
     WHERE id = ?`
  ).bind(
    String(b.num || '01'),
    newSlug,
    String(b.name || ''),
    String(b.for_who || ''),
    String(b.brief || ''),
    typeof b.specs_json === 'string' ? b.specs_json : JSON.stringify(b.specs || []),
    String(b.turnaround || ''),
    Number(b.sort_order ?? 0),
    b.is_published === 0 ? 0 : 1,
    String(b.seo_title || ''),
    String(b.seo_description || ''),
    String(b.og_image || ''),
    String(b.robots || 'index, follow'),
    now,
    id
  ).run();

  if (existing.slug !== newSlug) {
    await c.env.DB.prepare(
      `INSERT OR REPLACE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)`
    ).bind(`/services/${existing.srv_slug}/${existing.slug}`, `/services/${existing.srv_slug}/${newSlug}`, now).run();
  }

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'subcategory_updated', 'subcategory', String(id), { newSlug });
  return c.json({ ok: true });
});

ownerRoutes.delete('/api/owner/subcategories/:id', requirePerm('can_manage_seo'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  await c.env.DB.prepare('DELETE FROM subcategories WHERE id = ?').bind(id).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'subcategory_deleted', 'subcategory', String(id), {});
  return c.json({ ok: true });
});

// Generic CMS collections endpoints (with granular RBAC check per collection)
function checkCmsTablePerm(session: SessionContext, table: string): boolean {
  const permMap: Record<string, PermissionKey> = {
    portfolio: 'can_manage_portfolio',
    reels: 'can_manage_reels',
    team: 'can_manage_team',
    redirects: 'can_manage_seo',
    page_seo: 'can_manage_seo'
  };
  const perm = permMap[table];
  if (perm) return hasPermission(session.user, perm);
  return session.user.is_owner === 1;
}

ownerRoutes.get('/api/owner/cms/:table', async (c) => {
  const session = c.get('session');
  const table = String(c.req.param('table') || '');
  if (!checkCmsTablePerm(session, table)) {
    return c.json({ ok: false, error: 'Forbidden: Missing permission for this module' }, 403);
  }
  const allowed: Record<string, string> = {
    portfolio: 'SELECT * FROM portfolio_items ORDER BY sort_order ASC, id DESC',
    reels: 'SELECT * FROM reels ORDER BY sort_order ASC, id DESC',
    team: 'SELECT * FROM team_members ORDER BY sort_order ASC, id ASC',
    wall_items: 'SELECT * FROM wall_items ORDER BY sort_order ASC, id ASC',
    legal_docs: 'SELECT * FROM legal_docs ORDER BY slug ASC',
    packages: 'SELECT * FROM packages ORDER BY sort_order ASC, id ASC',
    faqs: 'SELECT * FROM faqs ORDER BY sort_order ASC, id ASC',
    testimonials: 'SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC',
    spotlights: 'SELECT * FROM spotlights ORDER BY sort_order ASC, id ASC',
    blogs: 'SELECT * FROM blog_posts ORDER BY sort_order ASC, id DESC',
    careers: 'SELECT * FROM careers_roles ORDER BY sort_order ASC, id ASC',
    redirects: 'SELECT * FROM redirects ORDER BY id DESC',
    page_seo: 'SELECT * FROM page_seo ORDER BY page_key ASC'
  };
  const sql = allowed[table];
  if (!sql) return c.json({ ok: false, error: 'Unknown collection' }, 404);
  const res = await c.env.DB.prepare(sql).all();
  return c.json({ ok: true, items: res.results || [] });
});

ownerRoutes.post('/api/owner/cms/portfolio', requirePerm('can_manage_portfolio'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  const res = await c.env.DB.prepare(
    `INSERT INTO portfolio_items (service_id, subcategory_name, title, kind, img_url, alt_text, video_url, sort_order, is_published, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    Number(b.service_id || 1),
    String(b.subcategory_name || ''),
    String(b.title || ''),
    String(b.kind || 'client'),
    String(b.img_url || '/assets/portfolio/pf-01.webp'),
    String(b.alt_text || b.title || ''),
    String(b.video_url || ''),
    Number(b.sort_order || 0),
    b.is_published === 0 ? 0 : 1,
    new Date().toISOString()
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'portfolio_created', 'portfolio', String(res.meta.last_row_id), { title: b.title });
  return c.json({ ok: true, id: res.meta.last_row_id });
});

// Reels Engine: 50MB Direct Video Upload to R2 + Reels CRUD (Video or Instagram URL)
ownerRoutes.post('/api/owner/reels/upload', requirePerm('can_manage_reels'), async (c) => {
  const session = c.get('session');
  const fd = await c.req.formData().catch(() => null);
  if (!fd) return c.json({ ok: false, error: 'Multipart form-data required.' }, 400);

  const file = fd.get('video') as File | null;
  if (!file) return c.json({ ok: false, error: 'Video file is required.' }, 400);

  const allowedTypes = new Set(['video/mp4', 'video/webm', 'video/quicktime']);
  let mimeType = file.type;
  if (!mimeType || mimeType === 'application/octet-stream') {
    const lower = (file.name || '').toLowerCase();
    if (lower.endsWith('.mp4')) mimeType = 'video/mp4';
    else if (lower.endsWith('.webm')) mimeType = 'video/webm';
    else if (lower.endsWith('.mov')) mimeType = 'video/quicktime';
  }
  if (!allowedTypes.has(mimeType)) {
    return c.json({ ok: false, error: 'Only MP4, WebM, and MOV video files are allowed.' }, 400);
  }
  if (file.size > MAX_REEL_VIDEO_BYTES) {
    return c.json({ ok: false, error: 'Video file exceeds the 50 MB limit.' }, 400);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const check = validateUploadedBytes(mimeType, bytes, MAX_REEL_VIDEO_BYTES);
  if (!check.ok) {
    return c.json({ ok: false, error: check.error || 'Invalid video file.' }, 400);
  }

  const id = `reel_${randomHex(8)}`;
  const safeName = sanitizeFilename(file.name || `${id}.${check.ext || 'mp4'}`);
  const r2Key = `reels/${id}_${safeName}`;

  await c.env.MEDIA.put(r2Key, bytes, {
    httpMetadata: { contentType: mimeType }
  });

  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'reel_video_uploaded', 'reel_media', id, { r2Key, size: bytes.byteLength }, ipHash);

  return c.json({
    ok: true,
    video_key: r2Key,
    video_url: `/media/${r2Key}`,
    size_bytes: bytes.byteLength,
    mime_type: mimeType
  });
});

ownerRoutes.post('/api/owner/cms/reels', requirePerm('can_manage_reels'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  const reelType = b.reel_type === 'instagram' ? 'instagram' : 'video';
  const instagramUrl = String(b.instagram_url || '').trim();
  const videoKey = String(b.video_key || '').trim();
  const videoUrl = String(b.video_url || '').trim();

  if (!String(b.title || '').trim()) {
    return c.json({ ok: false, error: 'Reel title is required.' }, 400);
  }
  if (reelType === 'instagram' && !isValidInstagramUrl(instagramUrl)) {
    return c.json({ ok: false, error: 'Please provide a valid https://www.instagram.com/... URL.' }, 400);
  }

  let res;
  try {
    res = await c.env.DB.prepare(
      `INSERT INTO reels (cat, title, desc_text, img_url, alt_text, video_url, reel_type, instagram_url, video_key, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      String(b.cat || 'Brand Film'),
      String(b.title || ''),
      String(b.desc_text || ''),
      String(b.img_url || '/assets/reels/reel-01.webp'),
      String(b.alt_text || b.title || ''),
      videoUrl,
      reelType,
      instagramUrl,
      videoKey,
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1
    ).run();
  } catch {
    res = await c.env.DB.prepare(
      `INSERT INTO reels (cat, title, desc_text, img_url, alt_text, video_url, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      String(b.cat || 'Brand Film'),
      String(b.title || ''),
      String(b.desc_text || ''),
      String(b.img_url || '/assets/reels/reel-01.webp'),
      String(b.alt_text || b.title || ''),
      reelType === 'instagram' ? instagramUrl : videoUrl,
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1
    ).run();
  }

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'reel_created', 'reel', String(res.meta.last_row_id), { reelType, title: b.title });
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/reels/:id', requirePerm('can_manage_reels'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  const reelType = b.reel_type === 'instagram' ? 'instagram' : 'video';
  const instagramUrl = String(b.instagram_url || '').trim();
  const videoKey = String(b.video_key || '').trim();
  const videoUrl = String(b.video_url || '').trim();

  if (reelType === 'instagram' && !isValidInstagramUrl(instagramUrl)) {
    return c.json({ ok: false, error: 'Please provide a valid https://www.instagram.com/... URL.' }, 400);
  }

  await c.env.DB.prepare(
    `UPDATE reels SET cat = ?, title = ?, desc_text = ?, img_url = ?, alt_text = ?, video_url = ?, reel_type = ?, instagram_url = ?, video_key = ?, sort_order = ?, is_published = ?
     WHERE id = ?`
  ).bind(
    String(b.cat || 'Brand Film'),
    String(b.title || ''),
    String(b.desc_text || ''),
    String(b.img_url || '/assets/reels/reel-01.webp'),
    String(b.alt_text || b.title || ''),
    videoUrl,
    reelType,
    instagramUrl,
    videoKey,
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();

  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'reel_updated', 'reel', String(id), { reelType, title: b.title });
  return c.json({ ok: true });
});

ownerRoutes.delete('/api/owner/cms/:table/:id', async (c) => {
  const session = c.get('session');
  const table = String(c.req.param('table') || '');
  if (!checkCmsTablePerm(session, table)) {
    return c.json({ ok: false, error: 'Forbidden: Missing permission for this module' }, 403);
  }
  const id = String(c.req.param('id') || '');
  const tableMap: Record<string, string> = {
    portfolio: 'portfolio_items',
    reels: 'reels',
    team: 'team_members',
    packages: 'packages',
    faqs: 'faqs',
    testimonials: 'testimonials',
    spotlights: 'spotlights',
    wall_items: 'wall_items',
    blogs: 'blog_posts',
    careers: 'careers_roles',
    redirects: 'redirects'
  };
  const realTable = tableMap[table];
  if (!realTable) return c.json({ ok: false, error: 'Invalid table' }, 400);

  let orphanKey: string | null = null;
  let orphanUrl: string | null = null;
  try {
    if (table === 'reels') {
      const row = await c.env.DB.prepare('SELECT video_key, img_url FROM reels WHERE id = ?').bind(Number(id)).first<{ video_key?: string; img_url?: string }>();
      orphanKey = row?.video_key || null;
      orphanUrl = row?.img_url || null;
    } else if (table === 'portfolio') {
      const row = await c.env.DB.prepare('SELECT img_url, video_url FROM portfolio_items WHERE id = ?').bind(Number(id)).first<{ img_url?: string; video_url?: string }>();
      orphanUrl = row?.img_url || row?.video_url || null;
    } else if (table === 'wall_items') {
      const row = await c.env.DB.prepare('SELECT img_url FROM wall_items WHERE id = ?').bind(Number(id)).first<{ img_url?: string }>();
      orphanUrl = row?.img_url || null;
    } else if (table === 'team') {
      const row = await c.env.DB.prepare('SELECT avatar_url FROM team_members WHERE id = ?').bind(Number(id)).first<{ avatar_url?: string }>();
      orphanUrl = row?.avatar_url || null;
    }
  } catch {}

  await c.env.DB.prepare(`DELETE FROM ${realTable} WHERE id = ?`).bind(Number(id)).run();
  if (orphanKey) await deleteR2IfOrphan(c.env, orphanKey);
  if (orphanUrl) await deleteR2IfOrphan(c.env, orphanUrl);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'cms_deleted', realTable, id, {});
  return c.json({ ok: true });
});

// Team Directory CRUD (with optional avatar_url for admin-managed team photos)
ownerRoutes.post('/api/owner/team/avatar', requirePerm('can_manage_team'), async (c) => {
  const session = c.get('session');
  const fd = await c.req.formData().catch(() => null);
  const file = fd?.get('file') as File | null;
  if (!file || typeof file !== 'object' || !('arrayBuffer' in file)) {
    return c.json({ ok: false, error: 'Image file is required.' }, 400);
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const check = validateUploadedBytes(file.type, bytes, 5 * 1024 * 1024);
  if (!check.ok || !['png', 'jpg', 'webp'].includes(check.ext || '')) {
    return c.json({ ok: false, error: check.error || 'Only PNG, JPG, or WebP images up to 5 MB are allowed.' }, 400);
  }
  const r2Key = `team/${randomHex(10)}.${check.ext}`;
  await c.env.MEDIA.put(r2Key, bytes, { httpMetadata: { contentType: file.type } });
  const url = `/media/${r2Key}`;
  await writeAuditLog(c.env, session.user.id, session.user.email, 'team_avatar_uploaded', 'media', r2Key, { url });
  return c.json({ ok: true, url });
});

ownerRoutes.post('/api/owner/cms/team', requirePerm('can_manage_team'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  const name = String(b.name || '').trim();
  const roleTitle = String(b.role_title || '').trim();
  const avatarUrl = String(b.avatar_url || '').trim().slice(0, 500);
  if (!name || !roleTitle) {
    return c.json({ ok: false, error: 'Name and role title are required.' }, 400);
  }
  let res;
  try {
    res = await c.env.DB.prepare(
      `INSERT INTO team_members (group_name, initials, name, role_title, skills, avatar_url, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      String(b.group_name || 'Creative & Production Team'),
      String(b.initials || name.slice(0, 2).toUpperCase()),
      name,
      roleTitle,
      String(b.skills || ''),
      avatarUrl,
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1
    ).run();
  } catch {
    res = await c.env.DB.prepare(
      `INSERT INTO team_members (group_name, initials, name, role_title, skills, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      String(b.group_name || 'Creative & Production Team'),
      String(b.initials || name.slice(0, 2).toUpperCase()),
      name,
      roleTitle,
      String(b.skills || ''),
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1
    ).run();
  }
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'team_created', 'team_member', String(res.meta.last_row_id), { name });
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/team/:id', requirePerm('can_manage_team'), async (c) => {
  const session = c.get('session');
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  const name = String(b.name || '').trim();
  const roleTitle = String(b.role_title || '').trim();
  const avatarUrl = String(b.avatar_url || '').trim().slice(0, 500);
  if (!name || !roleTitle) {
    return c.json({ ok: false, error: 'Name and role title are required.' }, 400);
  }
  try {
    await c.env.DB.prepare(
      `UPDATE team_members SET group_name = ?, initials = ?, name = ?, role_title = ?, skills = ?, avatar_url = ?, sort_order = ?, is_published = ? WHERE id = ?`
    ).bind(
      String(b.group_name || 'Creative & Production Team'),
      String(b.initials || name.slice(0, 2).toUpperCase()),
      name,
      roleTitle,
      String(b.skills || ''),
      avatarUrl,
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1,
      id
    ).run();
  } catch {
    await c.env.DB.prepare(
      `UPDATE team_members SET group_name = ?, initials = ?, name = ?, role_title = ?, skills = ?, sort_order = ?, is_published = ? WHERE id = ?`
    ).bind(
      String(b.group_name || 'Creative & Production Team'),
      String(b.initials || name.slice(0, 2).toUpperCase()),
      name,
      roleTitle,
      String(b.skills || ''),
      Number(b.sort_order ?? 10),
      b.is_published === 0 ? 0 : 1,
      id
    ).run();
  }
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'team_updated', 'team_member', String(id), { name });
  return c.json({ ok: true });
});

ownerRoutes.post('/api/owner/cms/faqs', requireOwnerOnly(), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const res = await c.env.DB.prepare(
    `INSERT INTO faqs (question, answer, sort_order, is_published) VALUES (?, ?, ?, ?)`
  ).bind(String(b.question || ''), String(b.answer || ''), Number(b.sort_order || 10), b.is_published === 0 ? 0 : 1).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'faq_created', 'faq', String(res.meta.last_row_id), { question: b.question }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.post('/api/owner/cms/testimonials', requireOwnerOnly(), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const res = await c.env.DB.prepare(
    `INSERT INTO testimonials (quote, rating, author_name, author_role, initials, slide_index, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    String(b.quote || ''),
    String(b.rating || '5.0'),
    String(b.author_name || ''),
    String(b.author_role || ''),
    String(b.initials || 'CF'),
    Number(b.slide_index || 0),
    Number(b.sort_order || 10),
    b.is_published === 0 ? 0 : 1
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'testimonial_created', 'testimonial', String(res.meta.last_row_id), { author: b.author_name }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.post('/api/owner/cms/careers', requireOwnerOnly(), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const res = await c.env.DB.prepare(
    `INSERT INTO careers_roles (title, job_type, work_mode, summary, responsibilities_json, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    String(b.title || ''),
    String(b.job_type || 'Full-Time'),
    String(b.work_mode || 'Mumbai / Remote'),
    String(b.summary || ''),
    JSON.stringify(Array.isArray(b.responsibilities) ? b.responsibilities : []),
    Number(b.sort_order || 10),
    b.is_published === 0 ? 0 : 1
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'career_created', 'career_role', String(res.meta.last_row_id), { title: b.title }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/faqs/:id', requireOwnerOnly(), async (c) => {
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  await c.env.DB.prepare(
    `UPDATE faqs SET question = ?, answer = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(String(b.question || ''), String(b.answer || ''), Number(b.sort_order ?? 10), b.is_published === 0 ? 0 : 1, id).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'faq_updated', 'faq', String(id), { question: b.question }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.put('/api/owner/cms/testimonials/:id', requireOwnerOnly(), async (c) => {
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  await c.env.DB.prepare(
    `UPDATE testimonials SET quote = ?, rating = ?, author_name = ?, author_role = ?, initials = ?, slide_index = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    String(b.quote || ''),
    String(b.rating || '5.0'),
    String(b.author_name || ''),
    String(b.author_role || ''),
    String(b.initials || 'CF'),
    Number(b.slide_index || 0),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'testimonial_updated', 'testimonial', String(id), { author: b.author_name }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.put('/api/owner/cms/careers/:id', requireOwnerOnly(), async (c) => {
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  await c.env.DB.prepare(
    `UPDATE careers_roles SET title = ?, job_type = ?, work_mode = ?, summary = ?, responsibilities_json = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    String(b.title || ''),
    String(b.job_type || 'Full-Time'),
    String(b.work_mode || 'Mumbai / Remote'),
    String(b.summary || ''),
    JSON.stringify(Array.isArray(b.responsibilities) ? b.responsibilities : []),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'career_updated', 'career_role', String(id), { title: b.title }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.post('/api/owner/cms/blogs', requireOwnerOnly(), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const title = String(b.title || '').trim();
  const slug = String(b.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')) || `post-${Date.now()}`;
  const rawBody = String(b.body || b.body_html || '');
  const bodyJson = Array.isArray(b.body_json)
    ? JSON.stringify(b.body_json)
    : JSON.stringify(rawBody.split(/\n+/).map((p) => p.trim()).filter(Boolean));
  const res = await c.env.DB.prepare(
    `INSERT INTO blog_posts (slug, cat, date_label, title, excerpt, body_json, img_url, alt_text, service_name, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    slug,
    String(b.cat || b.category || 'Insights'),
    String(b.date_label || new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })),
    title,
    String(b.excerpt || ''),
    bodyJson,
    String(b.img_url || '/assets/og-preview.webp'),
    title,
    String(b.service_name || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'blog_created', 'blog_post', String(res.meta.last_row_id), { title, slug }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/blogs/:id', requireOwnerOnly(), async (c) => {
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  const title = String(b.title || '').trim();
  const slug = String(b.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  const rawBody = String(b.body || b.body_html || '');
  const bodyJson = Array.isArray(b.body_json)
    ? JSON.stringify(b.body_json)
    : JSON.stringify(rawBody.split(/\n+/).map((p) => p.trim()).filter(Boolean));
  await c.env.DB.prepare(
    `UPDATE blog_posts SET slug = ?, cat = ?, date_label = ?, title = ?, excerpt = ?, body_json = ?, img_url = ?, alt_text = ?, service_name = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    slug,
    String(b.cat || b.category || 'Insights'),
    String(b.date_label || new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })),
    title,
    String(b.excerpt || ''),
    bodyJson,
    String(b.img_url || '/assets/og-preview.webp'),
    title,
    String(b.service_name || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'blog_updated', 'blog_post', String(id), { title, slug }, ipHash);
  return c.json({ ok: true });
});

// Packages CRUD
ownerRoutes.post('/api/owner/cms/packages', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const b = (await c.req.json()) as Record<string, unknown>;
  const features = Array.isArray(b.features)
    ? b.features
    : String(b.features_text || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
  const res = await c.env.DB.prepare(
    `INSERT INTO packages (tier_group, service_id, name, badge, price_label, features_json, is_featured, sort_order, is_published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    String(b.tier_group || 'Core'),
    b.service_id ? Number(b.service_id) : null,
    String(b.name || ''),
    String(b.badge || ''),
    String(b.price_label || ''),
    JSON.stringify(features),
    b.is_featured ? 1 : 0,
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'package_created', 'package', String(res.meta.last_row_id), { name: b.name }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/packages/:id', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  const features = Array.isArray(b.features)
    ? b.features
    : String(b.features_text || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
  await c.env.DB.prepare(
    `UPDATE packages SET tier_group = ?, service_id = ?, name = ?, badge = ?, price_label = ?, features_json = ?, is_featured = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    String(b.tier_group || 'Core'),
    b.service_id ? Number(b.service_id) : null,
    String(b.name || ''),
    String(b.badge || ''),
    String(b.price_label || ''),
    JSON.stringify(features),
    b.is_featured ? 1 : 0,
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'package_updated', 'package', String(id), { name: b.name }, ipHash);
  return c.json({ ok: true });
});

// 3D Studio Wall CRUD + R2 Image Upload
ownerRoutes.post('/api/owner/wall/upload', requirePerm('can_manage_portfolio'), async (c) => {
  const fd = await c.req.formData();
  const file = fd.get('file') as File | null;
  if (!file || file.size <= 0) return c.json({ ok: false, error: 'Image file required.' }, 400);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const check = validateUploadedBytes(file.type, bytes, 10 * 1024 * 1024);
  if (!check.ok || !['webp', 'png', 'jpg', 'avif'].includes(check.ext || '')) {
    return c.json({ ok: false, error: check.error || 'Only WebP, PNG, JPG, or AVIF images are allowed.' }, 400);
  }
  const safeName = sanitizeFilename(file.name || `wall.${check.ext || 'webp'}`);
  const key = `wall/${randomHex(8)}_${safeName}`;
  await c.env.MEDIA.put(key, bytes, { httpMetadata: { contentType: file.type } });
  return c.json({ ok: true, img_url: `/media/${key}`, r2_key: key });
});

ownerRoutes.post('/api/owner/cms/wall_items', requirePerm('can_manage_portfolio'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const b = (await c.req.json()) as Record<string, unknown>;
  const imgUrl = sanitizeSafeUrl(b.img_url, true) || '/assets/wall/wall-01.webp';
  const res = await c.env.DB.prepare(
    `INSERT INTO wall_items (title, category, img_url, alt_text, sort_order, is_published, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    String(b.title || ''),
    String(b.category || 'Studio'),
    imgUrl,
    String(b.alt_text || b.title || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    new Date().toISOString()
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'wall_item_created', 'wall_item', String(res.meta.last_row_id), { title: b.title }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/wall_items/:id', requirePerm('can_manage_portfolio'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  const prev = await c.env.DB.prepare('SELECT img_url FROM wall_items WHERE id = ?').bind(id).first<{ img_url?: string }>();
  const imgUrl = sanitizeSafeUrl(b.img_url, true) || prev?.img_url || '/assets/wall/wall-01.webp';
  await c.env.DB.prepare(
    `UPDATE wall_items SET title = ?, category = ?, img_url = ?, alt_text = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    String(b.title || ''),
    String(b.category || 'Studio'),
    imgUrl,
    String(b.alt_text || b.title || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  if (prev?.img_url && prev.img_url !== imgUrl) {
    await deleteR2IfOrphan(c.env, prev.img_url);
  }
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'wall_item_updated', 'wall_item', String(id), { title: b.title }, ipHash);
  return c.json({ ok: true });
});

// Spotlights / Updates Slider CRUD
ownerRoutes.post('/api/owner/cms/spotlights', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const b = (await c.req.json()) as Record<string, unknown>;
  const res = await c.env.DB.prepare(
    `INSERT INTO spotlights (eyebrow, title_line1, title_line2, cta_label, cta_type, cta_target, img_url, alt_text, sort_order, is_published)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    String(b.eyebrow || 'SPOTLIGHT'),
    String(b.title_line1 || ''),
    String(b.title_line2 || ''),
    String(b.cta_label || 'Explore Work'),
    String(b.cta_type || 'portfolio'),
    Number(b.cta_target ?? 0),
    sanitizeSafeUrl(b.img_url, true) || '/assets/portfolio/pf-01.webp',
    String(b.alt_text || b.title_line1 || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'spotlight_created', 'spotlight', String(res.meta.last_row_id), { title: b.title_line1 }, ipHash);
  return c.json({ ok: true, id: res.meta.last_row_id });
});

ownerRoutes.put('/api/owner/cms/spotlights/:id', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = Number(c.req.param('id'));
  const b = (await c.req.json()) as Record<string, unknown>;
  await c.env.DB.prepare(
    `UPDATE spotlights SET eyebrow = ?, title_line1 = ?, title_line2 = ?, cta_label = ?, cta_type = ?, cta_target = ?, img_url = ?, alt_text = ?, sort_order = ?, is_published = ? WHERE id = ?`
  ).bind(
    String(b.eyebrow || 'SPOTLIGHT'),
    String(b.title_line1 || ''),
    String(b.title_line2 || ''),
    String(b.cta_label || 'Explore Work'),
    String(b.cta_type || 'portfolio'),
    Number(b.cta_target ?? 0),
    sanitizeSafeUrl(b.img_url, true) || '/assets/portfolio/pf-01.webp',
    String(b.alt_text || b.title_line1 || ''),
    Number(b.sort_order ?? 10),
    b.is_published === 0 ? 0 : 1,
    id
  ).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'spotlight_updated', 'spotlight', String(id), { title: b.title_line1 }, ipHash);
  return c.json({ ok: true });
});

// Legal Pages CRUD (Privacy Policy & Terms & Conditions)
ownerRoutes.get('/api/owner/legal-docs', requireOwnerOnly(), async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM legal_docs ORDER BY slug ASC').all();
  return c.json({ ok: true, docs: rows.results || [] });
});

ownerRoutes.put('/api/owner/legal-docs/:slug', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const slug = String(c.req.param('slug') || '').trim();
  if (slug !== 'privacy-policy' && slug !== 'terms-and-conditions') {
    return c.json({ ok: false, error: 'Unsupported legal document slug.' }, 400);
  }
  const b = (await c.req.json()) as Record<string, unknown>;
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO legal_docs (slug, title, heading, body_html, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO UPDATE SET title = excluded.title, heading = excluded.heading, body_html = excluded.body_html, updated_at = excluded.updated_at`
  ).bind(slug, String(b.title || slug), String(b.heading || slug), String(b.body_html || ''), now).run();
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'legal_doc_updated', 'legal_doc', slug, { title: b.title }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.post('/api/owner/cms/redirects', requirePerm('can_manage_seo'), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const fromPath = String(b.from_path || '').trim();
  const toPath = String(b.to_path || '').trim();
  if (!fromPath.startsWith('/') || !toPath.startsWith('/')) {
    return c.json({ ok: false, error: 'Paths must start with /' }, 400);
  }
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await c.env.DB.prepare(
    `INSERT OR REPLACE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)`
  ).bind(fromPath, toPath, new Date().toISOString()).run();
  await writeAuditLog(c.env, session.user.id, session.user.email, 'redirect_saved', 'redirect', fromPath, { toPath }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.put('/api/owner/page-seo', requirePerm('can_manage_seo'), async (c) => {
  const b = (await c.req.json()) as Record<string, unknown>;
  const pageKey = String(b.page_key || '').trim();
  if (!pageKey) return c.json({ ok: false, error: 'page_key required' }, 400);
  await c.env.DB.prepare(
    `INSERT INTO page_seo (page_key, slug, title, description, canonical_url, og_image, robots, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(page_key) DO UPDATE SET
       title = excluded.title, description = excluded.description, canonical_url = excluded.canonical_url,
       og_image = excluded.og_image, robots = excluded.robots, updated_at = excluded.updated_at`
  ).bind(
    pageKey,
    String(b.slug || '/'),
    String(b.title || ''),
    String(b.description || ''),
    String(b.canonical_url || ''),
    String(b.og_image || '/assets/og-preview.webp'),
    String(b.robots || 'index, follow'),
    new Date().toISOString()
  ).run();
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  await bumpDraft(c.env);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'page_seo_updated', 'page_seo', pageKey, { title: b.title }, ipHash);
  return c.json({ ok: true });
});

// Media Library (R2) — requires alt_text
ownerRoutes.get('/api/owner/media', requirePerm('can_manage_portfolio'), async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM media_assets ORDER BY created_at DESC LIMIT 200').all();
  return c.json({ ok: true, media: rows.results || [] });
});

ownerRoutes.post('/api/owner/media', requirePerm('can_manage_portfolio'), async (c) => {
  const session = c.get('session');
  const fd = await c.req.formData().catch(() => null);
  if (!fd) return c.json({ ok: false, error: 'Multipart form-data required.' }, 400);

  const file = fd.get('file') as File | null;
  const altText = String(fd.get('alt_text') || '').trim();
  if (!file) return c.json({ ok: false, error: 'File is required.' }, 400);
  if (altText.length < 3) return c.json({ ok: false, error: 'Descriptive alt text is required on upload.' }, 400);

  const allowedImg = new Set(['image/webp', 'image/avif', 'image/png', 'image/jpeg']);
  if (!allowedImg.has(file.type)) {
    return c.json({ ok: false, error: 'Only WebP, AVIF, PNG, and JPEG images are allowed.' }, 400);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const check = validateUploadedBytes(file.type, bytes, 8 * 1024 * 1024);
  if (!check.ok) return c.json({ ok: false, error: check.error }, 400);

  const id = `med_${randomHex(8)}`;
  const safeName = sanitizeFilename(file.name || `${id}.${check.ext}`);
  const r2Key = `media/${id}_${safeName}`;

  await c.env.MEDIA.put(r2Key, bytes, { httpMetadata: { contentType: file.type } });
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO media_assets (id, r2_key, filename, mime_type, size_bytes, alt_text, variants_json, uploaded_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    id,
    r2Key,
    safeName,
    file.type,
    bytes.byteLength,
    altText,
    JSON.stringify({ url: `/media/${r2Key}` }),
    session.user.id,
    now
  ).run();

  await writeAuditLog(c.env, session.user.id, session.user.email, 'media_uploaded', 'media_asset', id, { r2Key, altText });
  return c.json({ ok: true, id, url: `/media/${r2Key}`, alt_text: altText });
});

ownerRoutes.delete('/api/owner/media/:id', requirePerm('can_manage_portfolio'), async (c) => {
  const session = c.get('session');
  const id = String(c.req.param('id') || '');
  const row = await c.env.DB.prepare('SELECT r2_key FROM media_assets WHERE id = ?').bind(id).first<{ r2_key: string }>();
  if (!row) return c.json({ ok: false, error: 'Media not found' }, 404);
  await c.env.MEDIA.delete(row.r2_key);
  await c.env.DB.prepare('DELETE FROM media_assets WHERE id = ?').bind(id).run();
  await writeAuditLog(c.env, session.user.id, session.user.email, 'media_deleted', 'media_asset', id, { r2_key: row.r2_key });
  return c.json({ ok: true });
});

// Enquiries & Leads (supports New / In Progress / Closed / Spam + search & attribution)
ownerRoutes.get('/api/owner/enquiries', requirePerm('can_manage_inquiries'), async (c) => {
  const status = String(c.req.query('status') || 'all');
  const q = String(c.req.query('q') || '').trim();
  const conds: string[] = [];
  const binds: unknown[] = [];

  if (status && status !== 'all') {
    if (status === 'New' || status === 'In Progress' || status === 'Closed' || status === 'Spam') {
      conds.push('inquiry_status = ?');
      binds.push(status);
    } else if (status === 'spam') {
      conds.push("inquiry_status = 'Spam'");
    } else if (status === 'in_progress') {
      conds.push("inquiry_status = 'In Progress'");
    } else {
      conds.push('status = ?');
      binds.push(status);
    }
  }
  if (q) {
    conds.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR company LIKE ? OR service LIKE ? OR notes LIKE ?)');
    const like = `%${q}%`;
    binds.push(like, like, like, like, like, like);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const res = await c.env.DB.prepare(`SELECT * FROM enquiries ${where} ORDER BY created_at DESC LIMIT 200`).bind(...binds).all();
  return c.json({ ok: true, enquiries: res.results || [] });
});

ownerRoutes.patch('/api/owner/enquiries/:id', requirePerm('can_manage_inquiries'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = String(c.req.param('id') || '');
  const b = (await c.req.json()) as {
    status?: string;
    inquiry_status?: 'New' | 'In Progress' | 'Closed' | 'Spam';
    internal_notes?: string;
    assigned_to?: string | null;
  };

  let nextStatus = b.status ?? null;
  let nextInquiryStatus = b.inquiry_status ?? null;

  if (nextInquiryStatus && !nextStatus) {
    if (nextInquiryStatus === 'New') nextStatus = 'new';
    else if (nextInquiryStatus === 'In Progress') nextStatus = 'contacted';
    else if (nextInquiryStatus === 'Closed') nextStatus = 'won';
    else if (nextInquiryStatus === 'Spam') nextStatus = 'archived';
  } else if (nextStatus && !nextInquiryStatus) {
    if (nextStatus === 'new') nextInquiryStatus = 'New';
    else if (nextStatus === 'contacted' || nextStatus === 'proposal_sent') nextInquiryStatus = 'In Progress';
    else if (nextStatus === 'won' || nextStatus === 'archived') nextInquiryStatus = 'Closed';
  }

  try {
    await c.env.DB.prepare(
      `UPDATE enquiries SET status = COALESCE(?, status), inquiry_status = COALESCE(?, inquiry_status), internal_notes = COALESCE(?, internal_notes), assigned_to = COALESCE(?, assigned_to), updated_at = ? WHERE id = ?`
    ).bind(nextStatus, nextInquiryStatus, b.internal_notes ?? null, b.assigned_to ?? null, new Date().toISOString(), id).run();
  } catch {
    await c.env.DB.prepare(
      `UPDATE enquiries SET status = COALESCE(?, status), internal_notes = COALESCE(?, internal_notes), assigned_to = COALESCE(?, assigned_to), updated_at = ? WHERE id = ?`
    ).bind(nextStatus, b.internal_notes ?? null, b.assigned_to ?? null, new Date().toISOString(), id).run();
  }

  await writeAuditLog(c.env, session.user.id, session.user.email, 'enquiry_updated', 'enquiry', id, { status: nextStatus, inquiry_status: nextInquiryStatus }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.get('/api/owner/enquiries/export.csv', requirePerm('can_manage_inquiries'), async (c) => {
  const rows = await c.env.DB.prepare(
    'SELECT id, name, email, phone, company, service, budget, status, inquiry_status, source, referrer_host, utm_source, utm_campaign, landing_path, form_source, country, notes, created_at FROM enquiries ORDER BY created_at DESC'
  ).all().catch(() =>
    c.env.DB.prepare('SELECT id, name, email, phone, company, service, budget, status, inquiry_status, source, notes, created_at FROM enquiries ORDER BY created_at DESC').all()
  );
  const header = ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Workflow Status', 'Legacy Status', 'Source', 'Referrer', 'UTM Source', 'UTM Campaign', 'Landing Path', 'Form Source', 'Country', 'Notes', 'Created At'].join(',');
  const lines = (rows.results || []).map((r: Record<string, unknown>) =>
    [r.id, r.name, r.email, r.phone, r.company, r.service, r.budget, r.inquiry_status || r.status, r.status, r.source, r.referrer_host || 'direct', r.utm_source || '', r.utm_campaign || '', r.landing_path || '/', r.form_source || '', r.country || '', r.notes, r.created_at].map(csvEscape).join(',')
  );
  c.header('Content-Type', 'text/csv; charset=utf-8');
  c.header('Content-Disposition', 'attachment; filename="cineframe-enquiries.csv"');
  return c.body([header, ...lines].join('\n'));
});

// Career Applications & Resume Download
ownerRoutes.get('/api/owner/applications', requirePerm('can_manage_inquiries'), async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM career_applications ORDER BY created_at DESC LIMIT 200').all();
  return c.json({ ok: true, applications: rows.results || [] });
});

ownerRoutes.patch('/api/owner/applications/:id', requirePerm('can_manage_inquiries'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = String(c.req.param('id') || '');
  const b = (await c.req.json()) as { status?: string; internal_notes?: string };
  await c.env.DB.prepare(
    `UPDATE career_applications SET status = COALESCE(?, status), internal_notes = COALESCE(?, internal_notes) WHERE id = ?`
  ).bind(b.status ?? null, b.internal_notes ?? null, id).run();
  await writeAuditLog(c.env, session.user.id, session.user.email, 'application_updated', 'career_application', id, { status: b.status }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.get('/api/owner/applications/:id/resume', requirePerm('can_manage_inquiries'), async (c) => {
  const id = String(c.req.param('id') || '');
  const app = await c.env.DB.prepare('SELECT resume_r2_key, resume_filename FROM career_applications WHERE id = ?').bind(id).first<{
    resume_r2_key: string | null;
    resume_filename: string | null;
  }>();
  if (!app || !app.resume_r2_key) return c.text('No resume attached', 404);
  const obj = await c.env.MEDIA.get(app.resume_r2_key);
  if (!obj) return c.text('File not found in R2', 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Content-Disposition', `attachment; filename="${sanitizeFilename(app.resume_filename || 'resume.pdf')}"`);
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(obj.body, { headers });
});

// Newsletter Subscribers
ownerRoutes.get('/api/owner/newsletter', requirePerm('can_manage_inquiries'), async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM newsletter_subscribers ORDER BY created_at DESC LIMIT 500').all();
  return c.json({ ok: true, subscribers: rows.results || [] });
});

ownerRoutes.get('/api/owner/newsletter/export.csv', requirePerm('can_manage_inquiries'), async (c) => {
  const rows = await c.env.DB.prepare('SELECT id, email, status, created_at FROM newsletter_subscribers ORDER BY created_at DESC').all();
  const header = 'ID,Email,Status,Subscribed At';
  const lines = (rows.results || []).map((r: Record<string, unknown>) => [r.id, r.email, r.status, r.created_at].map(csvEscape).join(','));
  c.header('Content-Type', 'text/csv; charset=utf-8');
  c.header('Content-Disposition', 'attachment; filename="cineframe-newsletter.csv"');
  return c.body([header, ...lines].join('\n'));
});

// Projects & Tasks & Deliverable Review
ownerRoutes.get('/api/owner/projects', requireOwnerOnly(), async (c) => {
  const [projects, tasks, deliverables] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM projects ORDER BY created_at DESC').all(),
    c.env.DB.prepare(
      `SELECT t.*, u.name AS assignee_name, u.email AS assignee_email, u.role AS assignee_role
       FROM tasks t JOIN users u ON u.id = t.assigned_to ORDER BY t.created_at DESC`
    ).all(),
    c.env.DB.prepare('SELECT * FROM task_deliverables ORDER BY created_at DESC').all()
  ]);
  return c.json({
    ok: true,
    projects: projects.results || [],
    tasks: tasks.results || [],
    deliverables: deliverables.results || []
  });
});

ownerRoutes.post('/api/owner/projects', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  if (!b.title || !b.client_name) return c.json({ ok: false, error: 'Title and client name required.' }, 400);
  const id = `prj_${randomHex(6)}`;
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO projects (id, title, client_name, service_name, brief, status, deadline, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?, ?)`
  ).bind(
    id,
    String(b.title),
    String(b.client_name),
    String(b.service_name || 'General'),
    String(b.brief || ''),
    b.deadline ? String(b.deadline) : null,
    session.user.id,
    now,
    now
  ).run();
  await writeAuditLog(c.env, session.user.id, session.user.email, 'project_created', 'project', id, { title: b.title });
  return c.json({ ok: true, id });
});

ownerRoutes.post('/api/owner/tasks', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as Record<string, unknown>;
  if (!b.project_id || !b.title || !b.assigned_to) {
    return c.json({ ok: false, error: 'project_id, title, and assigned_to are required.' }, 400);
  }
  const id = `tsk_${randomHex(6)}`;
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO tasks (id, project_id, title, description, assigned_to, status, deadline, review_notes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'todo', ?, '', ?, ?)`
  ).bind(
    id,
    String(b.project_id),
    String(b.title),
    String(b.description || ''),
    String(b.assigned_to),
    b.deadline ? String(b.deadline) : null,
    now,
    now
  ).run();

  await c.env.DB.prepare(
    `INSERT INTO notifications (id, user_id, title, body, link_url, is_read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)`
  ).bind(
    randomHex(12),
    String(b.assigned_to),
    `New Task Assigned: ${String(b.title)}`,
    String(b.description || 'Check your team panel for details.'),
    c.env.TEAM_PORTAL_PATH || '/cf-studio-team-4m2p',
    now
  ).run();

  await writeAuditLog(c.env, session.user.id, session.user.email, 'task_created', 'task', id, { assigned_to: b.assigned_to });
  return c.json({ ok: true, id });
});

ownerRoutes.patch('/api/owner/tasks/:id', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const id = String(c.req.param('id') || '');
  const b = (await c.req.json()) as { status?: string; review_notes?: string };
  const existing = await c.env.DB.prepare('SELECT assigned_to, title FROM tasks WHERE id = ?').bind(id).first<{ assigned_to: string; title: string }>();
  if (!existing) return c.json({ ok: false, error: 'Task not found' }, 404);

  const now = new Date().toISOString();
  await c.env.DB.prepare(
    `UPDATE tasks SET status = COALESCE(?, status), review_notes = COALESCE(?, review_notes), updated_at = ? WHERE id = ?`
  ).bind(b.status ?? null, b.review_notes ?? null, now, id).run();

  if (b.status === 'approved' || b.status === 'changes_requested') {
    await c.env.DB.prepare(
      `INSERT INTO notifications (id, user_id, title, body, link_url, is_read, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)`
    ).bind(
      randomHex(12),
      existing.assigned_to,
      `Task ${b.status === 'approved' ? 'Approved' : 'Changes Requested'}: ${existing.title}`,
      b.review_notes || '',
      c.env.TEAM_PORTAL_PATH || '/cf-studio-team-4m2p',
      now
    ).run();
  }

  await writeAuditLog(c.env, session.user.id, session.user.email, 'task_reviewed', 'task', id, { status: b.status });
  return c.json({ ok: true });
});

ownerRoutes.get('/api/owner/deliverables/:id/download', requireOwnerOnly(), async (c) => {
  const id = String(c.req.param('id') || '');
  const del = await c.env.DB.prepare('SELECT r2_key, filename FROM task_deliverables WHERE id = ?').bind(id).first<{ r2_key: string; filename: string }>();
  if (!del) return c.text('Deliverable not found', 404);
  const obj = await c.env.MEDIA.get(del.r2_key);
  if (!obj) return c.text('File missing from R2', 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Content-Disposition', `attachment; filename="${sanitizeFilename(del.filename)}"`);
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(obj.body, { headers });
});

// Team Accounts & Granular RBAC Permissions
ownerRoutes.get('/api/owner/users', requirePerm('can_manage_users'), async (c) => {
  let rows;
  try {
    rows = await c.env.DB.prepare(
      'SELECT id, email, name, role, is_owner, totp_enabled, is_active, permissions_json, created_at FROM users ORDER BY is_owner DESC, created_at ASC'
    ).all();
  } catch {
    rows = await c.env.DB.prepare(
      'SELECT id, email, name, role, is_owner, totp_enabled, is_active, created_at FROM users ORDER BY is_owner DESC, created_at ASC'
    ).all();
  }
  const users = (rows.results || []).map((u: Record<string, unknown>) => ({
    ...u,
    permissions: parseUserPermissions(u.permissions_json as string | undefined, Number(u.is_owner || 0))
  }));
  return c.json({ ok: true, users });
});

ownerRoutes.post('/api/owner/users', requirePerm('can_manage_users'), async (c) => {
  const session = c.get('session');
  const b = (await c.req.json()) as {
    email?: string;
    name?: string;
    role?: string;
    password?: string;
    is_owner?: boolean;
    permissions?: Record<string, boolean>;
  };
  const email = String(b.email || '').trim().toLowerCase();
  const name = String(b.name || '').trim();
  const role = String(b.role || 'Creative & Production');
  const password = String(b.password || '');

  if (!email || !name || password.length < 10) {
    return c.json({ ok: false, error: 'Email, name, and password (min 10 chars) are required.' }, 400);
  }
  const isOwner = b.is_owner && session.user.is_owner === 1 ? 1 : 0;
  const perms = parseUserPermissions(JSON.stringify(b.permissions || {}), isOwner);
  const id = `usr_${randomHex(6)}`;
  const hash = await hashPassword(password);

  try {
    await c.env.DB.prepare(
      `INSERT INTO users (id, email, name, role, is_owner, password_hash, totp_enabled, is_active, permissions_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 0, 1, ?, ?)`
    ).bind(id, email, name, role, isOwner, hash, JSON.stringify(perms), new Date().toISOString()).run();
  } catch {
    await c.env.DB.prepare(
      `INSERT INTO users (id, email, name, role, is_owner, password_hash, totp_enabled, is_active, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 0, 1, ?)`
    ).bind(id, email, name, role, isOwner, hash, new Date().toISOString()).run();
  }

  await writeAuditLog(c.env, session.user.id, session.user.email, 'user_created', 'user', id, { email, role, permissions: perms });
  return c.json({ ok: true, id });
});

ownerRoutes.patch('/api/owner/users/:id', requirePerm('can_manage_users'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = String(c.req.param('id') || '');
  const target = await c.env.DB.prepare('SELECT id, email, is_owner FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: string; email: string; is_owner: number }>();
  if (!target) return c.json({ ok: false, error: 'User not found.' }, 404);
  if (target.is_owner === 1 && session.user.is_owner !== 1) {
    await logSecurityEvent(c.env, {
      eventType: 'unauthorized_admin_attempt', severity: 'critical',
      path: c.req.path, method: 'PATCH', ipHash,
      details: `Non-owner ${session.user.email} attempted to modify Owner account ${target.email}`
    });
    return c.json({ ok: false, error: 'Forbidden: Only an Owner can modify an Owner account.' }, 403);
  }
  const b = (await c.req.json()) as {
    is_active?: number;
    role?: string;
    new_password?: string;
    permissions?: Record<string, boolean>;
    is_owner?: number;
  };
  if (b.is_owner === 1 && session.user.is_owner !== 1) {
    return c.json({ ok: false, error: 'Forbidden: Only an Owner can grant Owner privileges.' }, 403);
  }
  if (b.new_password && b.new_password.length >= 10) {
    const hash = await hashPassword(b.new_password);
    await c.env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(hash, id).run();
  }
  if (b.permissions) {
    const perms = parseUserPermissions(JSON.stringify(b.permissions), 0);
    await c.env.DB.prepare('UPDATE users SET permissions_json = ? WHERE id = ?').bind(JSON.stringify(perms), id).run();
  }
  await c.env.DB.prepare(
    `UPDATE users SET is_active = COALESCE(?, is_active), role = COALESCE(?, role) WHERE id = ?`
  ).bind(b.is_active ?? null, b.role ?? null, id).run();

  if (b.is_active === 0) {
    await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL')
      .bind(new Date().toISOString(), id)
      .run();
  }
  await writeAuditLog(c.env, session.user.id, session.user.email, 'user_updated', 'user', id, { is_active: b.is_active, role: b.role });
  return c.json({ ok: true });
});

ownerRoutes.post('/api/owner/users/:id/reset-password', requirePerm('can_manage_users'), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const id = String(c.req.param('id') || '');
  const b = (await c.req.json()) as { mode?: 'direct' | 'email'; new_password?: string };
  const target = await c.env.DB.prepare('SELECT id, email, name, is_owner, is_active FROM users WHERE id = ?')
    .bind(id)
    .first<{ id: string; email: string; name: string; is_owner: number; is_active: number }>();
  if (!target) return c.json({ ok: false, error: 'User not found.' }, 404);
  if (target.is_owner === 1 && session.user.is_owner !== 1) {
    await logSecurityEvent(c.env, {
      eventType: 'unauthorized_admin_attempt', severity: 'critical',
      path: c.req.path, method: 'POST', ipHash,
      details: `Non-owner ${session.user.email} attempted to reset Owner password ${target.email}`
    });
    return c.json({ ok: false, error: 'Forbidden: Only an Owner can reset an Owner account password.' }, 403);
  }

  if (b.mode === 'email') {
    const rawToken = randomHex(24);
    const tokenHash = await sha256Hex(rawToken);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    await c.env.DB.prepare('UPDATE users SET reset_token_hash = ?, reset_expires_at = ? WHERE id = ?')
      .bind(tokenHash, expiresAt, target.id)
      .run();

    const origin = (c.env.SITE_URL || new URL(c.req.url).origin).replace(/\/$/, '');
    const portalPath = c.env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k';
    const resetUrl = `${origin}${portalPath}?reset_token=${encodeURIComponent(rawToken)}`;
    const emailRes = await sendPasswordResetEmail(c.env, target.email, target.name, resetUrl);
    await writeAuditLog(c.env, session.user.id, session.user.email, 'user_reset_link_sent_by_admin', 'user', target.id, {
      targetEmail: target.email,
      sent: emailRes.ok
    });
    return c.json({ ok: true, message: '15-minute password reset link issued via Resend.' });
  }

  const newPass = String(b.new_password || '');
  if (newPass.length < 10) {
    return c.json({ ok: false, error: 'New password must be at least 10 characters.' }, 400);
  }
  const hash = await hashPassword(newPass);
  await c.env.DB.prepare('UPDATE users SET password_hash = ?, reset_token_hash = NULL, reset_expires_at = NULL WHERE id = ?')
    .bind(hash, target.id)
    .run();
  await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL')
    .bind(new Date().toISOString(), target.id)
    .run();

  await writeAuditLog(c.env, session.user.id, session.user.email, 'user_password_reset_by_admin', 'user', target.id, {
    targetEmail: target.email
  });
  return c.json({ ok: true, message: 'Password updated and existing sessions revoked.' });
});

// Notifications & Audit Log
ownerRoutes.get('/api/owner/notifications', async (c) => {
  const session = c.get('session');
  const rows = await c.env.DB.prepare('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50')
    .bind(session.user.id)
    .all();
  return c.json({ ok: true, notifications: rows.results || [] });
});

ownerRoutes.post('/api/owner/notifications/read', async (c) => {
  const session = c.get('session');
  await c.env.DB.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').bind(session.user.id).run();
  return c.json({ ok: true });
});

ownerRoutes.get('/api/owner/audit-logs', requireOwnerOnly(), async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 150').all();
  return c.json({ ok: true, logs: rows.results || [] });
});

// System Health & Resend Quota Card
ownerRoutes.get('/api/owner/system-health', async (c) => {
  let d1Ok = false;
  let kvOk = false;
  let r2Ok = false;
  try {
    await c.env.DB.prepare('SELECT 1 AS ok').first();
    d1Ok = true;
  } catch {}
  try {
    await c.env.KV.get('health_probe');
    kvOk = true;
  } catch {}
  try {
    await c.env.MEDIA.list({ limit: 1 });
    r2Ok = true;
  } catch {}

  const resendQuota = await getResendQuotaStatus(c.env);
  const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  let highAlerts24h = 0;
  try {
    const row = await c.env.DB.prepare(
      `SELECT COUNT(*) AS c FROM security_events WHERE severity IN ('high', 'critical') AND created_at >= ?`
    ).bind(since24h).first<{ c: number }>();
    highAlerts24h = row?.c ?? 0;
  } catch {}

  return c.json({
    ok: true,
    bindings: { d1: d1Ok, kv: kvOk, r2: r2Ok },
    secrets: {
      turnstile: Boolean(c.env.TURNSTILE_SECRET_KEY),
      resend: Boolean(c.env.RESEND_API_KEY),
      preview_signing: Boolean(c.env.PREVIEW_SIGNING_SECRET)
    },
    resendQuota,
    highAlerts24h
  });
});

// One-Click Full CMS JSON Backup
ownerRoutes.get('/api/owner/backup/cms', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const tables = [
    'site_settings', 'services', 'subcategories', 'packages', 'portfolio_items',
    'wall_items', 'reels', 'team_members', 'spotlights', 'testimonials',
    'faqs', 'blog_posts', 'careers_roles', 'legal_docs', 'page_seo', 'redirects'
  ];
  const backup: Record<string, unknown> = {
    exported_at: new Date().toISOString(),
    exported_by: session.user.email,
    tables: {}
  };
  for (const t of tables) {
    try {
      const r = await c.env.DB.prepare(`SELECT * FROM ${t}`).all();
      (backup.tables as Record<string, unknown>)[t] = r.results || [];
    } catch {
      (backup.tables as Record<string, unknown>)[t] = [];
    }
  }
  await writeAuditLog(c.env, session.user.id, session.user.email, 'cms_backup_exported', 'cms', 'all', {}, ipHash);
  const day = new Date().toISOString().slice(0, 10);
  c.header('Content-Type', 'application/json; charset=utf-8');
  c.header('Content-Disposition', `attachment; filename="cineframe-cms-backup-${day}.json"`);
  return c.body(JSON.stringify(backup, null, 2));
});

// Security & Attack Monitor
ownerRoutes.get('/api/owner/security-events', requireOwnerOnly(), async (c) => {
  const severity = String(c.req.query('severity') || 'all');
  const eventType = String(c.req.query('event_type') || 'all');
  const q = String(c.req.query('q') || '').trim();
  const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const since7d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const conds: string[] = [];
  const binds: unknown[] = [];
  if (severity !== 'all') { conds.push('severity = ?'); binds.push(severity); }
  if (eventType !== 'all') { conds.push('event_type = ?'); binds.push(eventType); }
  if (q) {
    conds.push('(path LIKE ? OR details LIKE ? OR ip_hash LIKE ?)');
    const like = `%${q}%`;
    binds.push(like, like, like);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';

  try {
    const [eventsRes, kpi24, kpi7] = await Promise.all([
      c.env.DB.prepare(`SELECT * FROM security_events ${where} ORDER BY created_at DESC LIMIT 200`).bind(...binds).all(),
      c.env.DB.prepare(
        `SELECT
           COUNT(*) AS total,
           SUM(CASE WHEN event_type IN ('failed_login','invalid_2fa') THEN 1 ELSE 0 END) AS failed_logins,
           SUM(CASE WHEN event_type IN ('turnstile_failed','honeypot_caught') THEN 1 ELSE 0 END) AS bot_catches,
           SUM(CASE WHEN event_type = 'rate_limited_429' THEN 1 ELSE 0 END) AS rate_limits,
           SUM(CASE WHEN severity IN ('high','critical') THEN 1 ELSE 0 END) AS high_critical
         FROM security_events WHERE created_at >= ?`
      ).bind(since24h).first(),
      c.env.DB.prepare(`SELECT COUNT(*) AS total FROM security_events WHERE created_at >= ?`).bind(since7d).first<{ total: number }>()
    ]);
    return c.json({
      ok: true,
      kpis: {
        last24h: kpi24 || { total: 0, failed_logins: 0, bot_catches: 0, rate_limits: 0, high_critical: 0 },
        last7dTotal: kpi7?.total ?? 0
      },
      events: eventsRes.results || []
    });
  } catch {
    return c.json({ ok: true, kpis: { last24h: { total: 0, failed_logins: 0, bot_catches: 0, rate_limits: 0, high_critical: 0 }, last7dTotal: 0 }, events: [] });
  }
});

ownerRoutes.get('/api/owner/security-events/export.csv', requireOwnerOnly(), async (c) => {
  const rows = await c.env.DB.prepare('SELECT id, event_type, severity, path, method, country, ip_hash, user_agent, details, created_at FROM security_events ORDER BY created_at DESC LIMIT 1000')
    .all().catch(() => ({ results: [] }));
  const header = ['ID', 'Event Type', 'Severity', 'Path', 'Method', 'Country', 'IP Hash', 'User Agent', 'Details', 'Created At'].join(',');
  const lines = (rows.results || []).map((r: Record<string, unknown>) =>
    [r.id, r.event_type, r.severity, r.path, r.method, r.country, r.ip_hash, r.user_agent, r.details, r.created_at].map(csvEscape).join(',')
  );
  c.header('Content-Type', 'text/csv; charset=utf-8');
  c.header('Content-Disposition', 'attachment; filename="cineframe-security-events.csv"');
  return c.body([header, ...lines].join('\n'));
});

ownerRoutes.delete('/api/owner/security-events/old', requireOwnerOnly(), async (c) => {
  const session = c.get('session');
  const ipHash = await getClientIpHash(c.req.raw);
  const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const res = await c.env.DB.prepare('DELETE FROM security_events WHERE created_at < ?').bind(cutoff).run();
  await writeAuditLog(c.env, session.user.id, session.user.email, 'security_events_pruned', 'security_events', '30d', { deleted: res.meta.changes || 0 }, ipHash);
  return c.json({ ok: true, deleted: res.meta.changes || 0 });
});

// Privacy-Friendly Traffic & Lead Attribution Analytics
ownerRoutes.get('/api/owner/analytics', requireOwnerOnly(), async (c) => {
  const days = Math.min(90, Math.max(1, Number(c.req.query('days') || 30)));
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  try {
    const [totals, sources, pages, devices, countries, leadSources] = await Promise.all([
      c.env.DB.prepare(
        `SELECT COUNT(*) AS page_views, COUNT(DISTINCT session_hash) AS unique_visitors FROM page_views WHERE created_at >= ?`
      ).bind(since).first<{ page_views: number; unique_visitors: number }>(),
      c.env.DB.prepare(
        `SELECT CASE WHEN utm_source != '' THEN utm_source ELSE referrer_host END AS source, COUNT(*) AS views
         FROM page_views WHERE created_at >= ? GROUP BY source ORDER BY views DESC LIMIT 12`
      ).bind(since).all(),
      c.env.DB.prepare(
        `SELECT path, COUNT(*) AS views FROM page_views WHERE created_at >= ? GROUP BY path ORDER BY views DESC LIMIT 12`
      ).bind(since).all(),
      c.env.DB.prepare(
        `SELECT device_type, COUNT(*) AS views FROM page_views WHERE created_at >= ? GROUP BY device_type ORDER BY views DESC`
      ).bind(since).all(),
      c.env.DB.prepare(
        `SELECT country, COUNT(*) AS views FROM page_views WHERE created_at >= ? GROUP BY country ORDER BY views DESC LIMIT 10`
      ).bind(since).all(),
      c.env.DB.prepare(
        `SELECT CASE WHEN utm_source != '' THEN utm_source ELSE referrer_host END AS channel,
                form_source, COUNT(*) AS leads
         FROM enquiries WHERE created_at >= ? AND COALESCE(inquiry_status, 'New') != 'Spam'
         GROUP BY channel, form_source ORDER BY leads DESC LIMIT 15`
      ).bind(since).all().catch(() => ({ results: [] }))
    ]);

    return c.json({
      ok: true,
      days,
      totals: totals || { page_views: 0, unique_visitors: 0 },
      sources: sources.results || [],
      pages: pages.results || [],
      devices: devices.results || [],
      countries: countries.results || [],
      leadAttribution: leadSources.results || []
    });
  } catch {
    return c.json({ ok: true, days, totals: { page_views: 0, unique_visitors: 0 }, sources: [], pages: [], devices: [], countries: [], leadAttribution: [] });
  }
});

// Certificate Verification System CRUD (Internship, Freelance, Project & Employment)
function canManageCerts(user: { is_owner: number; permissions: { can_manage_certificates?: boolean; can_manage_team?: boolean } }): boolean {
  return user.is_owner === 1 || Boolean(user.permissions?.can_manage_certificates) || Boolean(user.permissions?.can_manage_team);
}

ownerRoutes.get('/api/owner/certificates', async (c) => {
  const session = c.get('session');
  if (!canManageCerts(session.user)) return c.json({ ok: false, error: 'Insufficient permissions' }, 403);
  try {
    const rows = await c.env.DB.prepare(
      'SELECT * FROM certificates ORDER BY created_at DESC, id DESC'
    ).all();
    return c.json({ ok: true, certificates: rows.results || [] });
  } catch {
    return c.json({ ok: true, certificates: [] });
  }
});

ownerRoutes.post('/api/owner/certificates', async (c) => {
  const session = c.get('session');
  if (!canManageCerts(session.user)) return c.json({ ok: false, error: 'Insufficient permissions' }, 403);
  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const recipientName = String(body.recipient_name || '').trim().slice(0, 120);
  const roleOrWork = String(body.role_or_work || '').trim().slice(0, 180);
  if (recipientName.length < 2 || roleOrWork.length < 2) {
    return c.json({ ok: false, error: 'Recipient name and role/work are required.' }, 400);
  }
  const rawCode = String(body.cert_code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
  const certCode = rawCode || `CFM-${new Date().getFullYear()}-${randomHex(3).toUpperCase()}`;
  const department = String(body.department || '').trim().slice(0, 100);
  const workTypeRaw = String(body.work_type || 'Internship').trim();
  const workType = ['Internship', 'Freelance', 'Project', 'Employment'].includes(workTypeRaw) ? workTypeRaw : 'Internship';
  const startDate = String(body.start_date || '').trim().slice(0, 40);
  const endDate = String(body.end_date || '').trim().slice(0, 40);
  const issuedAt = String(body.issued_at || new Date().toISOString().slice(0, 10)).trim().slice(0, 40);
  const description = String(body.description || '').trim().slice(0, 1000);
  const issuerName = String(body.issuer_name || 'Jafarali Khan, Founder — CINE FRAME MEDIA').trim().slice(0, 120);
  const status = String(body.status || 'valid') === 'revoked' ? 'revoked' : 'valid';
  const now = new Date().toISOString();

  try {
    const res = await c.env.DB.prepare(
      `INSERT INTO certificates (cert_code, recipient_name, role_or_work, department, work_type, start_date, end_date, issued_at, description, issuer_name, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(certCode, recipientName, roleOrWork, department, workType, startDate, endDate, issuedAt, description, issuerName, status, now, now).run();
    const ipHash = await getClientIpHash(c.req.raw);
    await writeAuditLog(c.env, session.user.id, session.user.email, 'certificate_created', 'certificates', certCode, { recipientName, workType }, ipHash);
    return c.json({ ok: true, id: Number(res.meta.last_row_id), cert_code: certCode });
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.includes('UNIQUE')) {
      return c.json({ ok: false, error: 'Certificate ID already exists. Choose a unique code.' }, 409);
    }
    return c.json({ ok: false, error: 'Unable to create certificate. Ensure D1 migration 0005 is applied.' }, 500);
  }
});

ownerRoutes.put('/api/owner/certificates/:id', async (c) => {
  const session = c.get('session');
  if (!canManageCerts(session.user)) return c.json({ ok: false, error: 'Insufficient permissions' }, 403);
  const id = Number(c.req.param('id'));
  if (!Number.isFinite(id)) return c.json({ ok: false, error: 'Invalid certificate ID' }, 400);
  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const existing = await c.env.DB.prepare('SELECT * FROM certificates WHERE id = ?').bind(id).first<Record<string, unknown>>();
  if (!existing) return c.json({ ok: false, error: 'Certificate not found' }, 404);

  const certCode = String(body.cert_code ?? existing.cert_code ?? '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
  const recipientName = String(body.recipient_name ?? existing.recipient_name ?? '').trim().slice(0, 120);
  const roleOrWork = String(body.role_or_work ?? existing.role_or_work ?? '').trim().slice(0, 180);
  const department = String(body.department ?? existing.department ?? '').trim().slice(0, 100);
  const workTypeRaw = String(body.work_type ?? existing.work_type ?? 'Internship').trim();
  const workType = ['Internship', 'Freelance', 'Project', 'Employment'].includes(workTypeRaw) ? workTypeRaw : 'Internship';
  const startDate = String(body.start_date ?? existing.start_date ?? '').trim().slice(0, 40);
  const endDate = String(body.end_date ?? existing.end_date ?? '').trim().slice(0, 40);
  const issuedAt = String(body.issued_at ?? existing.issued_at ?? '').trim().slice(0, 40);
  const description = String(body.description ?? existing.description ?? '').trim().slice(0, 1000);
  const issuerName = String(body.issuer_name ?? existing.issuer_name ?? '').trim().slice(0, 120);
  const status = String(body.status ?? existing.status ?? 'valid') === 'revoked' ? 'revoked' : 'valid';
  const now = new Date().toISOString();

  await c.env.DB.prepare(
    `UPDATE certificates
     SET cert_code=?, recipient_name=?, role_or_work=?, department=?, work_type=?, start_date=?, end_date=?, issued_at=?, description=?, issuer_name=?, status=?, updated_at=?
     WHERE id=?`
  ).bind(certCode, recipientName, roleOrWork, department, workType, startDate, endDate, issuedAt, description, issuerName, status, now, id).run();

  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'certificate_updated', 'certificates', certCode, { status }, ipHash);
  return c.json({ ok: true });
});

ownerRoutes.delete('/api/owner/certificates/:id', async (c) => {
  const session = c.get('session');
  if (!canManageCerts(session.user)) return c.json({ ok: false, error: 'Insufficient permissions' }, 403);
  const id = Number(c.req.param('id'));
  if (!Number.isFinite(id)) return c.json({ ok: false, error: 'Invalid certificate ID' }, 400);
  await c.env.DB.prepare('DELETE FROM certificates WHERE id = ?').bind(id).run();
  const ipHash = await getClientIpHash(c.req.raw);
  await writeAuditLog(c.env, session.user.id, session.user.email, 'certificate_deleted', 'certificates', String(id), {}, ipHash);
  return c.json({ ok: true });
});
