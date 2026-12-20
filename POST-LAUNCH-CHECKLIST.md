# Post-Launch Checklist — CINE FRAME MEDIA

Complete these steps right after deploying `cineframemedia.in`:

## 1. Security & Owner Studio Setup
- [ ] Sign in to your Owner Studio (`https://cineframemedia.in/cf-studio-owner-7x9k`) with `SEED_OWNER_EMAIL` and `SEED_OWNER_PASSWORD`.
- [ ] Open **Team, 2FA & Audit** -> click **Setup / Rotate TOTP 2FA**, scan/save the secret in Google Authenticator or 1Password, and verify with a 6-digit code.
- [ ] Create individual Team Workspace accounts for each team member across their roles (`Creative & Production`, `Tech & Engineering`, `Data & BI`, `Core Leadership`).

## 2. Google Search Console & Bing Webmaster Tools
- [ ] Add `https://cineframemedia.in` in **Google Search Console** (DNS TXT verification in Cloudflare).
- [ ] Submit sitemap URL: `https://cineframemedia.in/sitemap.xml`.
- [ ] Use **URL Inspection** to request indexing for `/`, the 5 `/services/*` pages, and high-priority `/services/*/*` subcategory pages.
- [ ] Import the verified property into **Bing Webmaster Tools** and submit `https://cineframemedia.in/sitemap.xml`.

## 3. Local SEO — Google Business Profile (Mumbai & Ratnagiri)
- [ ] Verify/update **Google Business Profile** listings for **Mumbai** and **Ratnagiri** with exact matching NAP:
  - Name: `CINE FRAME MEDIA`
  - Phone: `+91 93220 18434`
  - Website: `https://cineframemedia.in`
  - Hours: `Monday – Saturday · 10:00 AM – 7:00 PM IST`
- [ ] Add your 5 core service categories and upload authentic project photos.

## 4. Social Sharing & Genuine Authority
- [ ] Test Open Graph cards on LinkedIn Post Inspector and Meta Sharing Debugger for `https://cineframemedia.in/`.
- [ ] Link `https://cineframemedia.in` from your official Instagram (`@cineframe_media`) and LinkedIn (`linkedin.com/company/cineframemedia/`) profiles.
- [ ] Ask satisfied past clients in Mumbai and Ratnagiri for genuine Google Business reviews mentioning the specific service delivered (brand identity, photography/video, web development, digital marketing, or BI dashboards).
## v1.2 Post-Launch Verification
- [ ] Run `npx wrangler d1 migrations apply cineframe-db --remote` and confirm `0004_v1_2_full_cms_security_analytics.sql` succeeds.
- [ ] Verify `/privacy-policy`, `/terms-and-conditions`, and `/services/graphic-design.html` scroll normally and show header, footer, mobile drawer, and theme toggle.
- [ ] Confirm Turnstile widget renders on homepage contact, modal, inline service, career, and newsletter forms.
- [ ] Check Owner Studio **Overview -> System Health & Resend Quota**, **Security & Threats**, and **Traffic & Attribution** tabs.
- [ ] Enable TOTP 2FA on Owner account and store the 8 generated one-time recovery backup codes securely.
