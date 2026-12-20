# Production Deployment Guide — CINE FRAME MEDIA (V1.0)

Everything runs on **GitHub + GitHub Actions**, **Cloudflare Workers + Static Assets**, **Cloudflare D1**, **Cloudflare KV**, **Cloudflare R2** (up to 50 MB video reels), **Cloudflare Turnstile**, and **Resend** (transactional lead alerts, auto-acknowledgments, and password resets).

## 1. Provision Cloudflare Resources (One-Time)
```bash
npx wrangler login
npx wrangler d1 create cineframe-db
npx wrangler kv namespace create KV
npx wrangler r2 bucket create cineframe-media-assets
```
Copy the returned `database_id` (for `cineframe-db`) and `id` (for `KV`) into `wrangler.toml`.

## 2. Configure Turnstile (Free Bot Protection)
1. In Cloudflare Dashboard -> **Turnstile** -> **Add Site**.
2. Add domain `cineframemedia.in` (and `*.workers.dev` if testing).
3. Put the **Site Key** into `wrangler.toml` under `TURNSTILE_SITE_KEY`.
4. Store the **Secret Key** as a Worker secret (never commit it):
```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
```

## 3. Set Production Secrets
```bash
npx wrangler secret put ADMIN_BOOTSTRAP_EMAIL     # e.g. owner@cineframemedia.in
npx wrangler secret put ADMIN_BOOTSTRAP_PASSWORD  # strong 12+ char password
npx wrangler secret put SESSION_SIGNING_SECRET    # random 32+ char string
npx wrangler secret put PREVIEW_SIGNING_SECRET    # random 32+ char string
npx wrangler secret put RESEND_API_KEY            # Resend API key (re_...)
npx wrangler secret put OFFICIAL_EMAIL            # cineframemedia.in@gmail.com
npx wrangler secret put RESEND_FROM_EMAIL         # e.g. "CINE FRAME MEDIA <no-reply@cineframemedia.in>"
```
(Optional) Update `OWNER_PORTAL_PATH` and `TEAM_PORTAL_PATH` in `wrangler.toml` to any custom secret paths you prefer.

## 4. Apply Database Migrations & Deploy
```bash
npm install
npx wrangler d1 migrations apply cineframe-db --remote
npm run deploy
```
This applies `migrations/0001_init.sql`, `migrations/0002_v1_production.sql`, and `migrations/0003_v1_1_complete_cms.sql`. On the first request to your deployed Worker, `src/db/seed.ts` automatically seeds all 5 services, 25 subcategories, portfolio items, the 13-member team directory, FAQs, testimonials, spotlights, blogs, careers, and creates your Owner account using `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD`.

## 5. Connect Custom Domain (`cineframemedia.in`)
1. In Cloudflare Dashboard -> **Workers & Pages** -> `cineframe-media` -> **Settings** -> **Domains & Routes** -> **Add** -> Custom Domain: `cineframemedia.in` and `www.cineframemedia.in`.
2. `www.cineframemedia.in` automatically 301-redirects to `cineframemedia.in`, and all HTTP requests 301-redirect to HTTPS.

## 6. Enable GitHub Actions Auto-Deploy
1. Push this repository to GitHub (`main` branch).
2. In GitHub Repo -> **Settings** -> **Secrets and variables** -> **Actions**, add:
   - `CLOUDFLARE_API_TOKEN` (Workers, D1, KV, R2 edit permissions)
   - `CLOUDFLARE_ACCOUNT_ID`
3. Every push to `main` runs `npm run typecheck`, `npm test`, applies D1 migrations, and deploys automatically via `.github/workflows/ci-deploy.yml`.

## 7. Backup & Restore (D1)
- **Export backup:** `./scripts/backup.sh export` (saves timestamped SQL dump to `backups/`).
- **Restore backup:** `./scripts/backup.sh restore backups/d1-YYYYMMDD-HHMMSS.sql`.
## v1.2 Migration & Deployment Notes (2026-12-10)
1. Apply D1 migration `0004_v1_2_full_cms_security_analytics.sql`:
   ```bash
   npx wrangler d1 migrations apply cineframe-db --remote
   ```
2. Ensure production secrets are configured (`SESSION_SIGNING_SECRET`, `PREVIEW_SIGNING_SECRET`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`). Note: in production, `PREVIEW_SIGNING_SECRET` must be set explicitly (no hardcoded fallback).
3. Deploy Worker:
   ```bash
   npx wrangler deploy
   ```
