import { Hono } from 'hono';
import { Env } from './types';
import { runSeed } from './db/seed';
import { getClientIpHash, logSecurityEvent, verifyPreviewToken } from './services/security';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getPublishVersion,
  renderHomeHtml,
  renderLegalPageHtml,
  renderServicePageHtml,
  renderSubcategoryPageHtml,
  renderVerifyPageHtml,
  render500Html
} from './services/ssr';
import { publicRoutes } from './routes/public';
import { authRoutes } from './routes/auth';
import { ownerRoutes } from './routes/owner';
import { teamRoutes } from './routes/team';
import { renderOwnerPortalHtml, renderTeamPortalHtml } from './portals/render-portals';

const app = new Hono<{ Bindings: Env }>();

let seededInIsolate = false;

async function ensureSeeded(env: Env): Promise<void> {
  if (seededInIsolate) return;
  try {
    await runSeed(env);
    seededInIsolate = true;
  } catch {
    // Allow requests to continue even if D1 is not yet migrated in isolated unit test
  }
}

export function buildStrictCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' https://cdnjs.cloudflare.com https://challenges.cloudflare.com https://www.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: data: https:",
    "frame-src 'self' https://www.youtube.com https://player.vimeo.com https://www.instagram.com https://challenges.cloudflare.com https://www.google.com https://maps.google.com",
    "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self' https://wa.me mailto:"
  ].join('; ');
}

// Security headers, HTTPS enforcement & canonical www -> apex redirect
app.use('*', async (c, next) => {
  await ensureSeeded(c.env);
  const url = new URL(c.req.url);
  const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1';

  if (!isLocal && url.protocol === 'http:') {
    url.protocol = 'https:';
    return c.redirect(url.toString(), 301);
  }

  if (url.hostname === 'www.cineframemedia.in') {
    url.hostname = 'cineframemedia.in';
    return c.redirect(url.toString(), 301);
  }

  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = Array.from(nonceBytes, (b) => b.toString(16).padStart(2, '0')).join('');

  await next();

  const ct = c.res.headers.get('Content-Type') || '';
  if (ct.includes('text/html') && c.res.body) {
    const bodyText = await c.res.text();
    if (bodyText.includes('__CF_CSP_NONCE__')) {
      const updatedBody = bodyText.split('__CF_CSP_NONCE__').join(nonce);
      const headers = new Headers(c.res.headers);
      headers.delete('Content-Length');
      c.res = new Response(updatedBody, { status: c.res.status, headers });
    } else {
      const headers = new Headers(c.res.headers);
      c.res = new Response(bodyText, { status: c.res.status, headers });
    }
  }

  c.res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  c.res.headers.set('X-Content-Type-Options', 'nosniff');
  c.res.headers.set('X-Frame-Options', 'SAMEORIGIN');
  c.res.headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  c.res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  c.res.headers.set('Content-Security-Policy', buildStrictCsp(nonce));

  if (url.pathname.startsWith('/api/')) {
    c.res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    c.res.headers.set('Cache-Control', 'no-store');
  } else if (url.pathname.startsWith('/assets/')) {
    c.res.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }
});

// Mount API routes
app.route('/', publicRoutes);
app.route('/', authRoutes);
app.route('/', ownerRoutes);
app.route('/', teamRoutes);

// Sitemap & Robots
app.get('/sitemap.xml', async (c) => {
  const xml = await generateSitemapXml(c.env);
  return c.body(xml, 200, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=300'
  });
});

app.get('/robots.txt', (c) => {
  const txt = generateRobotsTxt(c.env);
  return c.text(txt, 200, {
    'Cache-Control': 'public, max-age=300'
  });
});

// Dedicated Legal Pages (D1 legal_docs + Draft Preview support)
app.get('/privacy-policy', async (c) => {
  const previewToken = c.req.query('preview') || '';
  const isPreview = previewToken ? await verifyPreviewToken(c.env, previewToken) : false;
  const html = await renderLegalPageHtml(c.env, 'privacy', isPreview);
  return c.html(html, 200, isPreview
    ? { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' }
    : { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600' }
  );
});

app.get('/terms-and-conditions', async (c) => {
  const previewToken = c.req.query('preview') || '';
  const isPreview = previewToken ? await verifyPreviewToken(c.env, previewToken) : false;
  const html = await renderLegalPageHtml(c.env, 'terms', isPreview);
  return c.html(html, 200, isPreview
    ? { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' }
    : { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600' }
  );
});

// Public Certificate Verification Pages
app.get('/verify', async (c) => {
  const code = c.req.query('code') || '';
  const { html, status } = await renderVerifyPageHtml(c.env, code);
  return c.html(html, status as 200 | 404, { 'Cache-Control': 'no-store' });
});

app.get('/verify/:certCode', async (c) => {
  const code = c.req.param('certCode') || '';
  const { html, status } = await renderVerifyPageHtml(c.env, code);
  return c.html(html, status as 200 | 404, { 'Cache-Control': 'no-store' });
});

// Hidden Management Portals
app.get('*', async (c, next) => {
  const path = new URL(c.req.url).pathname;
  const ownerPath = c.env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k';
  const teamPath = c.env.TEAM_PORTAL_PATH || '/cf-studio-team-4m2p';

  if (path === ownerPath || path === `${ownerPath}/`) {
    return c.html(renderOwnerPortalHtml(ownerPath), 200, {
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store'
    });
  }
  if (path === teamPath || path === `${teamPath}/`) {
    return c.html(renderTeamPortalHtml(teamPath), 200, {
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store'
    });
  }
  await next();
});

// D1 301 Redirects
app.get('*', async (c, next) => {
  const path = new URL(c.req.url).pathname;
  try {
    const redir = await c.env.DB.prepare('SELECT to_path, status_code FROM redirects WHERE from_path = ?')
      .bind(path)
      .first<{ to_path: string; status_code: number }>();
    if (redir) {
      return c.redirect(redir.to_path, (redir.status_code === 302 ? 302 : 301) as 301 | 302);
    }
  } catch {}
  await next();
});

// SSR Home & Clean SPA Routes
async function serveSpaShell(c: any) {
  const previewToken = c.req.query('preview') || '';
  const isPreview = previewToken ? await verifyPreviewToken(c.env, previewToken) : false;
  const version = await getPublishVersion(c.env);
  const cacheKey = `ssr:home:v${version}`;

  if (!isPreview) {
    const cached = await c.env.KV.get(cacheKey).catch(() => null);
    if (cached) {
      return c.html(cached, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
  }

  const assetUrl = new URL('/index.html', c.req.url);
  const assetRes = await c.env.ASSETS.fetch(new Request(assetUrl.toString()));
  if (!assetRes.ok) {
    return c.html(render500Html(), 500, { 'Cache-Control': 'no-store' });
  }
  const baseHtml = await assetRes.text();

  try {
    const html = await renderHomeHtml(c.env, baseHtml, isPreview);
    if (!isPreview) {
      await c.env.KV.put(cacheKey, html, { expirationTtl: 86400 }).catch(() => {});
      return c.html(html, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
    return c.html(html, 200, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  } catch {
    return c.html(baseHtml, 200, { 'Cache-Control': 'public, max-age=30' });
  }
}

const SPA_CLEAN_ROUTES = [
  '/',
  '/services',
  '/works',
  '/portfolio',
  '/packages',
  '/about',
  '/blogs',
  '/careers',
  '/contact',
  '/contact-page',
  '/legal',
];
for (const spaPath of SPA_CLEAN_ROUTES) {
  app.get(spaPath, serveSpaShell);
}

const SPA_SERVICE_INDEX: Record<string, number> = {
  'graphic-design': 0,
  'photography-videography': 1,
  'digital-marketing': 2,
  'web-development': 3,
  'data-analytics': 4,
};

// SSR Service & Subcategory Pages
app.get('/services/:slug', async (c) => {
  const rawSlug = c.req.param('slug');
  const slug = rawSlug.replace(/\.html$/i, '');
 const previewQuery = c.req.query('preview') || '';
  const isEmbedQuery = c.req.query('embed') === '1';
  if (!previewQuery && !isEmbedQuery && Object.prototype.hasOwnProperty.call(SPA_SERVICE_INDEX, slug)) {
    return c.redirect(`/services?s=${SPA_SERVICE_INDEX[slug]}`, 301);
  }
  const previewToken = c.req.query('preview') || '';
  const isPreview = previewToken ? await verifyPreviewToken(c.env, previewToken) : false;
  const version = await getPublishVersion(c.env);
  const cacheKey = `ssr:srv:${slug}:v${version}`;

  if (!isPreview) {
    const cached = await c.env.KV.get(cacheKey).catch(() => null);
    if (cached) {
      return c.html(cached, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
  }

  const html = await renderServicePageHtml(c.env, slug, isPreview);
  if (html) {
    if (!isPreview) {
      await c.env.KV.put(cacheKey, html, { expirationTtl: 86400 }).catch(() => {});
      return c.html(html, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
    return c.html(html, 200, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  }

  // Unpublished or deleted services return 404 (or 301 via redirects table above) rather than stale static HTML
  return serve404(c.env, c.req.url);
});

app.get('/services/:slug/:subSlug', async (c) => {
  const slug = c.req.param('slug').replace(/\.html$/i, '');
  const subSlug = c.req.param('subSlug').replace(/\.html$/i, '');
  const previewToken = c.req.query('preview') || '';
  const isPreview = previewToken ? await verifyPreviewToken(c.env, previewToken) : false;
  const version = await getPublishVersion(c.env);
  const cacheKey = `ssr:sub:${slug}:${subSlug}:v${version}`;

  if (!isPreview) {
    const cached = await c.env.KV.get(cacheKey).catch(() => null);
    if (cached) {
      return c.html(cached, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
  }

  const html = await renderSubcategoryPageHtml(c.env, slug, subSlug, isPreview);
  if (html) {
    if (!isPreview) {
      await c.env.KV.put(cacheKey, html, { expirationTtl: 86400 }).catch(() => {});
      return c.html(html, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });
    }
    return c.html(html, 200, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  }

  return serve404(c.env, c.req.url);
});

const SCANNER_PROBE_RE = /^\/(?:\.env|\.git|wp-admin|wp-login\.php|xmlrpc\.php|phpmyadmin|config\.php|admin\.php|\.well-known\/security\.txt\.bak)/i;

// Static Assets & Custom 404
app.all('*', async (c) => {
  const path = new URL(c.req.url).pathname;
  if (SCANNER_PROBE_RE.test(path)) {
    const ipHash = await getClientIpHash(c.req.raw);
    const country = (c.req.raw.headers.get('CF-IPCountry') || 'unknown').slice(0, 16);
    const ua = c.req.raw.headers.get('User-Agent') || '';
    const logTask = logSecurityEvent(c.env, {
      eventType: 'suspicious_path_probe',
      severity: 'high',
      path,
      method: c.req.method,
      ipHash,
      country,
      userAgent: ua,
      details: 'Blocked common vulnerability scanner probe'
    });
    if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
      c.executionCtx.waitUntil(logTask);
    } else {
      await logTask;
    }
    return serve404(c.env, c.req.url);
  }
  const assetRes = await c.env.ASSETS.fetch(c.req.raw);
  if (assetRes.status !== 404) {
    return assetRes;
  }
  return serve404(c.env, c.req.url);
});

async function serve404(env: Env, reqUrl: string): Promise<Response> {
  const notFoundUrl = new URL('/404.html', reqUrl);
  const res404 = await env.ASSETS.fetch(new Request(notFoundUrl.toString()));
  if (res404.ok) {
    return new Response(res404.body, {
      status: 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
  return new Response('404 Not Found', { status: 404 });
}

export default app;
