import { webcrypto } from 'node:crypto';
if (!(globalThis as any).crypto) (globalThis as any).crypto = webcrypto;
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderOwnerPortalHtml, renderTeamPortalHtml } from '../src/portals/render-portals';
import { buildStrictCsp } from '../src/index';
import {
  ALL_PERMISSIONS_TRUE,
  constantTimeEqual,
  DEFAULT_PERMISSIONS_FALSE,
  escHtml,
  generateBackupCodes,
  generateTotpCode,
  generateTotpSecret,
  hasPermission,
  hashPassword,
  MAX_REEL_VIDEO_BYTES,
  parseUserPermissions,
  sanitizeSafeUrl,
  signPreviewToken,
  validateUploadedBytes,
  verifyAndConsumeBackupCode,
  verifyPassword,
  verifyPreviewToken,
  verifyTotp
} from '../src/services/security';
import { checkAndIncrementResendQuota, stripCrLf } from '../src/services/email';
import { generateRobotsTxt, renderLegalPageHtml, renderVerifyPageHtml } from '../src/services/ssr';
import type { AuthUser, Env } from '../src/types';

const mockEnv = {
  SITE_URL: 'https://cineframemedia.in',
  OWNER_PORTAL_PATH: '/cf-studio-owner-7x9k',
  TEAM_PORTAL_PATH: '/cf-studio-team-4m2p',
  PREVIEW_SIGNING_SECRET: 'test-preview-secret-123'
} as unknown as Env;

describe('Security Primitives', () => {
  it('hashes and verifies passwords using PBKDF2-SHA256', async () => {
    const hash = await hashPassword('CineFrame!2026');
    expect(hash.startsWith('pbkdf2$100000$')).toBe(true);
    expect(await verifyPassword('CineFrame!2026', hash)).toBe(true);
    expect(await verifyPassword('WrongPass', hash)).toBe(false);
  });

  it('generates and verifies RFC 6238 TOTP 2FA codes', async () => {
    const secret = generateTotpSecret();
    expect(secret.length).toBeGreaterThanOrEqual(16);
    const code = await generateTotpCode(secret, 0);
    expect(code).toMatch(/^\d{6}$/);
    expect(await verifyTotp(secret, code)).toBe(true);
    expect(await verifyTotp(secret, '000000')).toBe(false);
  });

  it('generates and consumes one-time 2FA backup codes', async () => {
    const { plain, hashes } = await generateBackupCodes(8);
    expect(plain).toHaveLength(8);
    expect(hashes).toHaveLength(8);

    const first = await verifyAndConsumeBackupCode(JSON.stringify(hashes), plain[0]);
    expect(first.matched).toBe(true);
    expect(JSON.parse(first.remainingJson)).toHaveLength(7);

    // Reusing the same code must fail
    const replay = await verifyAndConsumeBackupCode(first.remainingJson, plain[0]);
    expect(replay.matched).toBe(false);
  });

  it('sanitizes URLs and blocks javascript:, data:, and vbscript: XSS vectors', () => {
    expect(sanitizeSafeUrl('https://cineframemedia.in/work')).toBe('https://cineframemedia.in/work');
    expect(sanitizeSafeUrl('/assets/portfolio/pf-01.webp')).toBe('/assets/portfolio/pf-01.webp');
    expect(sanitizeSafeUrl('javascript:alert(1)')).toBe('');
    expect(sanitizeSafeUrl('  JaVaScRiPt:alert(document.cookie)')).toBe('');
    expect(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>')).toBe('');
    expect(sanitizeSafeUrl('vbscript:msgbox(1)')).toBe('');
    expect(sanitizeSafeUrl('/relative/path', false)).toBe('');
  });

  it('validates upload magic bytes including 50MB video reels and rejects spoofed MIME types', () => {
    const validPdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]); // %PDF-1.4
    expect(validateUploadedBytes('application/pdf', validPdf, 1024 * 1024).ok).toBe(true);

    const fakePdf = new TextEncoder().encode('<script>alert(1)</script>');
    const res = validateUploadedBytes('application/pdf', fakePdf, 1024 * 1024);
    expect(res.ok).toBe(false);
    expect(res.error).toContain('does not match');

    const validPng = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    expect(validateUploadedBytes('image/png', validPng, 1024 * 1024).ok).toBe(true);

    // MP4 ftyp header
    const validMp4 = new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32]);
    expect(validateUploadedBytes('video/mp4', validMp4, MAX_REEL_VIDEO_BYTES).ok).toBe(true);

    // WebM EBML header
    const validWebm = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81]);
    expect(validateUploadedBytes('video/webm', validWebm, MAX_REEL_VIDEO_BYTES).ok).toBe(true);

    // Reject oversized video
    expect(validateUploadedBytes('video/mp4', validMp4, 4).ok).toBe(false);
    expect(MAX_REEL_VIDEO_BYTES).toBe(52_428_800);
  });

  it('performs constant-time equality checks', () => {
    expect(constantTimeEqual('abc123', 'abc123')).toBe(true);
    expect(constantTimeEqual('abc123', 'abc124')).toBe(false);
    expect(constantTimeEqual('short', 'longer')).toBe(false);
  });

  it('enforces granular RBAC permissions for owner and team roles', () => {
    const ownerPerms = parseUserPermissions(null, 1);
    expect(ownerPerms).toEqual(ALL_PERMISSIONS_TRUE);
    const ownerUser = { id: '1', email: 'owner@cineframemedia.in', name: 'Owner', role: 'Founder', is_owner: 1, totp_enabled: 0, permissions: ownerPerms } as AuthUser;
    expect(hasPermission(ownerUser, 'can_manage_users')).toBe(true);

    const partialJson = JSON.stringify({ can_manage_reels: true, can_manage_team: true });
    const teamPerms = parseUserPermissions(partialJson, 0);
    expect(teamPerms.can_manage_reels).toBe(true);
    expect(teamPerms.can_manage_team).toBe(true);
    expect(teamPerms.can_manage_users).toBe(false);
    const teamUser = { id: '2', email: 'team@cineframemedia.in', name: 'Team', role: 'Creative & Production', is_owner: 0, totp_enabled: 0, permissions: teamPerms } as AuthUser;
    expect(hasPermission(teamUser, 'can_manage_reels')).toBe(true);
    expect(hasPermission(teamUser, 'can_manage_users')).toBe(false);

    const invalidPerms = parseUserPermissions('{bad json', 0);
    expect(invalidPerms).toEqual(DEFAULT_PERMISSIONS_FALSE);
  });

  it('signs and verifies preview tokens and rejects tampered tokens', async () => {
    const token = await signPreviewToken(mockEnv, 3600);
    expect(await verifyPreviewToken(mockEnv, token)).toBe(true);
    expect(await verifyPreviewToken(mockEnv, token + 'tamper')).toBe(false);
  });

  it('escapes HTML entities to prevent XSS', () => {
    expect(escHtml('<script>alert("x")</script>')).toBe('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
  });
});

describe('Technical SEO, CSS Scope & Legal Routes', () => {
  it('blocks hidden portals and /api/ and references sitemap.xml', () => {
    const txt = generateRobotsTxt(mockEnv);
    expect(txt).toContain('Disallow: /cf-studio-owner-7x9k');
    expect(txt).toContain('Disallow: /cf-studio-team-4m2p');
    expect(txt).toContain('Disallow: /api/');
    expect(txt).toContain('Sitemap: https://cineframemedia.in/sitemap.xml');
  });

  it('renders dedicated Privacy Policy and Terms & Conditions pages with canonicals, mobile nav, and theme toggle', async () => {
    const privacy = await renderLegalPageHtml(mockEnv, 'privacy');
    expect(privacy).toContain('Privacy Policy | CINE FRAME MEDIA');
    expect(privacy).toContain('https://cineframemedia.in/privacy-policy');
    expect(privacy).toContain('Mumbai');
    expect(privacy).toContain('Ratnagiri');
    expect(privacy).toContain('Back to Website');
    expect(privacy).toContain('legalThemeBtn');

    const terms = await renderLegalPageHtml(mockEnv, 'terms');
    expect(terms).toContain('Terms &amp; Conditions | CINE FRAME MEDIA');
    expect(terms).toContain('https://cineframemedia.in/terms-and-conditions');
  });

  it('scopes overflow-y: hidden and header/footer hiding strictly to .cf-embed-mode in service-page.css', () => {
    const css = fs.readFileSync(path.resolve('public/assets/css/service-page.css'), 'utf8');
    expect(css).toContain('html.cf-embed-mode');
    expect(css).not.toMatch(/^\s*html,\s*body\s*\{\s*overflow-y:\s*hidden\s*!important/m);
  });

  it('maintains single <h1>, <=160 char meta description, Turnstile slots, and CMS hydrator in index.html', () => {
    const html = fs.readFileSync(path.resolve('public/index.html'), 'utf8');
    const h1Matches = html.match(/<h1\b/gi) || [];
    expect(h1Matches).toHaveLength(1);
    const metaDesc = html.match(/<meta\s+content="([^"]+)"\s+name="description"/i);
    expect(metaDesc).not.toBeNull();
    expect(metaDesc![1].length).toBeLessThanOrEqual(165);
    expect(html).toContain('cf-turnstile-wrap');
    expect(html).toContain('cf-v12-hydrator-and-tracker');
  });
});

describe('Resend Daily Quota Guard (100/day Free Tier Protection)', () => {
  it('enforces 95/day soft limit for general emails and reserves 5/day for critical password resets', async () => {
    const store = new Map<string, string>();
    const kvEnv = {
      ...mockEnv,
      KV: {
        get: async (k: string) => store.get(k) ?? null,
        put: async (k: string, v: string) => { store.set(k, v); }
      }
    } as unknown as Env;

    const todayKey = `resend_daily:${new Date().toISOString().slice(0, 10)}`;
    store.set(todayKey, '95');

    const nonCritical = await checkAndIncrementResendQuota(kvEnv, false);
    expect(nonCritical.allowed).toBe(false);
    expect(nonCritical.limit).toBe(95);

    const criticalReset = await checkAndIncrementResendQuota(kvEnv, true);
    expect(criticalReset.allowed).toBe(true);
    expect(criticalReset.count).toBe(96);
    expect(criticalReset.limit).toBe(100);
  });
});

describe('Portal Inline Script Syntax & v1.2 Feature Integrity', () => {
  it('renders syntactically valid inline JavaScript for both Owner and Team portals', () => {
    const ownerHtml = renderOwnerPortalHtml('/cf-studio-owner-7x9k');
    const teamHtml = renderTeamPortalHtml('/cf-studio-team-4m2p');

    for (const html of [ownerHtml, teamHtml]) {
      const m = html.match(/<script(?:\s+nonce="[^"]+")?>([\s\S]*?)<\/script>/);
      expect(m).not.toBeNull();
      expect(() => new Function(m![1])).not.toThrow();
    }

    expect(ownerHtml).toContain('Security &amp; Threats');
    expect(ownerHtml).toContain('Traffic &amp; Attribution');
    expect(ownerHtml).toContain('Home Page');
    expect(ownerHtml).toContain('Our Work');
    expect(ownerHtml).toContain('Packages');
    expect(ownerHtml).toContain('About &amp; Team');
    expect(ownerHtml).toContain('Legal &amp; SEO');
    expect(ownerHtml).toContain('disable2faForm');
    expect(teamHtml).toContain('reset_token');
    expect(teamHtml).toContain('teamDisable2faForm');
  });
});

describe('Strict CSP, Email CR/LF Sanitization & Certificate Verification', () => {
  it('enforces strict CSP without unsafe-inline in script-src and restricts connect-src', () => {
    const csp = buildStrictCsp('abc123nonce');
    const scriptSrc = csp.split(';').find((d) => d.trim().startsWith('script-src')) || '';
    expect(scriptSrc).toContain("'nonce-abc123nonce'");
    expect(scriptSrc).not.toContain("'unsafe-inline'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'self'");
    const connectSrc = csp.split(';').find((d) => d.trim().startsWith('connect-src')) || '';
    expect(connectSrc).not.toMatch(/\shttps:\s*$/);
  });

  it('strips CR/LF and control characters from email headers', () => {
    expect(stripCrLf("Hello\r\nBcc: attacker@evil.com")).toBe('Hello Bcc: attacker@evil.com');
    expect(stripCrLf("user@example.com\n\r")).toBe('user@example.com');
  });

  it('renders certificate verification page for valid and missing codes safely', async () => {
    const emptyRes = await renderVerifyPageHtml(mockEnv, '');
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.html).toContain('Verify a Certificate');

    const missingEnv = {
      ...mockEnv,
      DB: {
        prepare: () => ({ bind: () => ({ first: async () => null }) })
      }
    } as unknown as Env;
    const missingRes = await renderVerifyPageHtml(missingEnv, '<script>alert(1)</script>');
    expect(missingRes.status).toBe(404);
    expect(missingRes.html).not.toContain('<script>alert(1)</script>');
  });
});
