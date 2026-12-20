# CINE FRAME MEDIA — Phase 1 Technical, UX, Backend & SEO Audit

**Audit Date:** 2026-12-09  
**Source of Truth:** `cineframe-media-final (1).zip` (read-only inspection before any modifications)

---

## 1. Folder & Page Map / URL Structure

```
/
├── index.html                          # Main SPA-style site (9 virtual views: #home, #services, #portfolio, #packages, #about, #blogs, #legal, #careers, #contact-page)
├── 404.html                            # Custom 404 error page
├── _headers                            # Cloudflare Pages security & cache headers
├── _redirects                          # 301 redirects (/services -> /services/graphic-design.html)
├── robots.txt                          # Crawler directives + Sitemap reference
├── sitemap.xml                         # Static XML sitemap (6 URLs)
├── functions/
│   └── api/
│       └── enquiry.js                  # Cloudflare Pages Function (POST /api/enquiry) — UNUSED by frontend
├── embeds/
│   ├── wall.html                       # 3D Three.js cylindrical gallery wall (43 images across 6 collections)
│   ├── reels.html                      # Reels & Commercial Films interactive accordion deck + lightbox (4 items)
│   └── portfolio.html                  # "Our Works" 5x5 filterable portfolio grid + lightbox (30 items)
├── services/
│   ├── graphic-design.html             # Standalone/embeddable Service 01 page
│   ├── photography-videography.html    # Standalone/embeddable Service 02 page
│   ├── digital-marketing.html          # Standalone/embeddable Service 03 page
│   ├── web-development.html            # Standalone/embeddable Service 04 page
│   └── data-analytics.html             # Standalone/embeddable Service 05 page
└── assets/
    ├── logo.png, favicon.png
    ├── aperture-lens.png, aperture-lens.webp
    ├── css/service-page.css            # Shared stylesheet for services/*.html and embeds/portfolio.html
    ├── js/service-page.js              # Shared script for services/*.html
    ├── portfolio/pf-01.webp .. pf-24.webp
    ├── reels/reel-01.webp .. reel-04.webp
    └── wall/wall-01.webp .. wall-43.webp
```

---

## 2. Forms Inventory & Submission Audit

| Form ID / Location | Fields (IDs / Types) | Current Validation | Where It Submits Today | Status |
|---|---|---|---|---|
| `#enquiryForm` (`index.html` `#contact`) | `#hpWebsite` (`name="website_url"`, honeypot), `#fullName` (text, req), `#emailInput` (email, req), `#phoneInput` (tel, req), `#companyName` (text), `#serviceDropdown` (select), `#budgetSelect` (select), `#reqDesc` (textarea, req) | `cf-v6-master-controller` checks non-empty, `validEmail`, `validPhone` (10–15 digits, non-repeating) | **Nowhere.** Resets form and triggers toast/thank-you modal locally. Never calls `fetch('/api/enquiry')`. | **DISCONNECTED** |
| `#cf-global-enquiry-form` (`index.html` `#cf-global-enquiry` modal) | `#cf-e-hp` (`name="website_url"`, honeypot), `#cf-e-name` (text, req), `#cf-e-email` (email, req), `#cf-e-phone` (tel, req), `#cf-e-company` (text), `#cf-e-service` (select), `#cf-e-budget` (select), `#cf-e-notes` (textarea, req) | `cf-v6-master-controller` checks non-empty, `validEmail`, `validPhone` | **Nowhere.** Resets form and triggers thank-you modal locally. Never calls `fetch('/api/enquiry')`. | **DISCONNECTED** |
| `#dedicatedContactForm` (`index.html` `#page-contact`) | `#cpName` (text, req), `#cpEmail` (email, req), `#cpPhone` (tel, req), `#cpCompany` (text), `#cpService` (select), `#cpBudget` (select), `#cpMessage` (textarea, req) | `cf-expansion-controller` checks non-empty, `email.includes("@")`, `phone.length >= 10` | **Nowhere.** Resets form synchronously before `watchStatusSuccess` reads `#cpName` (so name is blank in popup). Never calls backend. | **DISCONNECTED + BUG** |
| `#careerApplyForm` (`index.html` `#careerApplyModal`) | `#caName` (text, req), `#caEmail` (email, req), `#caPhone` (tel, req), `#caLink` (url, req), `#caNote` (textarea) | `cf-expansion-controller` checks non-empty, `email.includes("@")`, `phone.length >= 10`, `!link` | **Nowhere.** Sets inline green text without `.ok` class, so `watchStatusSuccess` never fires, modal never auto-closes, centered Thank You never shows. No backend call, no resume file upload. | **DISCONNECTED + BUG** |
| `#footerNewsletterForm` (`index.html` `<footer>`) | `#footerNewsletterEmail` (email, req) | `cf-v6-master-controller` checks `validEmail` | **Nowhere.** Shows inline text and resets form. No backend call. | **DISCONNECTED** |
| `#inlineSrvForm-0..4` (`index.html` `#page-services`) | `#inSrvName-{i}`, `#inSrvPhone-{i}`, `#inSrvReq-{i}` | Checks non-empty name & phone, uses `alert()` | Opens `wa.me` or `mailto:` directly. No backend persistence. | **PARTIAL / NO DB SAVE** |
| `#modalForm` (`services/*.html` via `service-page.js`) | `#mName` (text, req), `#mEmail` (email, req), `#mPhone` (tel, req), `#mCompany` (text), `#budgetPills` (buttons), `#mNotes` (textarea, req) | `service-page.js` `submitEnquiry()` checks non-empty, `email.includes("@")`, `validPhone` | **Nowhere.** Closes modal, resets form, shows `#spCenterThanks` locally. Never calls `/api/enquiry`. | **DISCONNECTED** |

---

## 3. External Calls, Links, Embeds & Hardcoded Data

### Fetch / XHR / API
- `index.html`, `services/*.html`, `embeds/*.html`: **0 `fetch()` or `XMLHttpRequest` calls.**
- `functions/api/enquiry.js`: Exists for `POST /api/enquiry` (accepts `name`, `phone`, `company`, `email`, `service`, `budget`, `notes`, `source`, honeypot `website_url`), writes to `env.DB` (`enquiries` table) or `env.ENQUIRY_WEBHOOK_URL`, but has **no Turnstile verification, no rate limiting, no auth, no other endpoints**.

### Mailto, WhatsApp & Social Links
- **Email:** `mailto:cineframemedia.in@gmail.com`
- **WhatsApp:** `https://wa.me/919322018434` (with pre-filled `?text=...` variations across header drawer, FAQ, contact, footer, FAB, modals)
- **Instagram:** `https://www.instagram.com/cineframe_media?gwpx=MWkxb2hyazRnMDM2Ng==`
- **LinkedIn:** `https://www.linkedin.com/company/cineframemedia/`
- **Phone (inferred from WhatsApp):** `+91 93220 18434`
- **Locations:** Mumbai & Ratnagiri, Maharashtra, India (`Monday – Saturday · 10:00 AM – 7:00 PM IST`)

### Iframes & Embeds
1. `#cf-3d-wall-frame` -> `embeds/wall.html` (`loading="lazy"`, loads Three.js r128 from `cdnjs.cloudflare.com`, 43 local `.webp` images)
2. `#cf-reels-frame` -> `embeds/reels.html` (`loading="lazy"`, 4 local `.webp` posters, `video: ''` empty for all 4 items)
3. `#cf-portfolio-frame` -> `embeds/portfolio.html` (`data-src` lazy-loaded on `#portfolio` navigation, 30 works across 5 services x 5 subcategories)

### Hardcoded Data Inventory (to migrate to D1 CMS)
1. **5 Official Services & 25 Subcategories (5x5):** `OFFICIAL_SERVICES` (`index.html`), `DOSSIERS` (`index.html`), `SERVICE_CARDS` (`index.html`), `SERVICES` (`embeds/portfolio.html`), `window.__CF_SERVICE_DATA__` (`services/*.html`).
2. **Portfolio / Works:** `PORTFOLIO_WORKS` (8 items in `index.html`, unused in UI?), `WORKS_LIST` (30 items in `embeds/portfolio.html`), `COLS` (43 items in `embeds/wall.html`), `CFG.items` (4 reels in `embeds/reels.html`), `feedItems` (12 hero cards in `index.html`).
3. **Team (`#page-about`):** 13 team members across 5 groups:
   - Founder: Mohammad Safiuddin Khan
   - Core Leadership: Jafarali Khan, Shoaib Khan, Abhishek Pandit
   - Technology & Engineering: Aisha, Umaima, Haseem
   - Creative & Production: Samuel, Fatima, Ayush, Jatin
   - Data & Business Intelligence: Salim, Faizan
4. **Pricing / Packages:** 3 main tiers (`SILVER ₹6,999`, `GOLD ₹9,999`, `PLATINUM ₹12,999`) + 10 service-wise mini-packages (2 per service).
5. **Impact Stats (`#our-impact`):** `3+` Years Experience, `23+` Global Clients, `168+` Projects Completed, `49+` Services Provided, `100%` Client Satisfaction.
6. **FAQs (`#faq`):** 4 Q&A items.
7. **Client Stories (`#client-stories`):** 6 testimonials across 3 slides.
8. **Spotlight Carousel (`#adSliderSection`):** 3 slides (CineFrame Weddings, Web/Apps/AI, Data & BI).
9. **Blogs (`BLOG_POSTS`):** 6 articles with modal reader.
10. **Careers (`OPEN_ROLES`):** 4 open roles.
11. **Legal Docs (`LEGAL_DOCS`):** Privacy Policy, Terms & Conditions, Refund & Cancellation Policy.

---

## 4. Missing, Broken, or Disconnected Items Found

1. **All 6+ forms are disconnected from the backend:** None submit to `/api/enquiry` or any API.
2. **Broken form bugs in `index.html`:**
   - `#dedicatedContactForm` and `#enquiryForm` and `#cf-global-enquiry-form` call `.reset()` before `watchStatusSuccess` reads the name input (`setTimeout(..., 30)`), causing `"Thank you, !"` or fallback generic text.
   - `#careerApplyForm` never adds `.ok` class to `#caFormStatus`, so `showCenterThankYou` never triggers and `#careerApplyModal` never auto-closes.
   - `cf-completion-controller` (`L7839`): sets `budget.value = '₹6,999 – ₹12,999'` which does not exist in `#cf-e-budget` `<select>`.
   - `cf-completion-controller` (`L7837`): compares `o.text === serviceName` instead of `o.value === serviceName` (failing when `serviceName` lacks `"01. "` prefix).
   - `cf-global-enquiry-form` and `dedicatedContactForm` lack honeypot or Turnstile; `dedicatedContactForm` has no honeypot field.
3. **Broken/inconsistent `services/*.html` & `service-page.js`:**
   - `services/*.html` are missing `<div id="servicesVisualStrip"></div>`, so the 5-service segmented tab bar in `service-page.js` never renders.
   - `services/*.html` define `theme.dark` and `theme.tint`, while `service-page.js` reads `theme.hover`, `theme.border`, `theme.rgb` (undefined).
   - `embeds/portfolio.html` `enquireFromLightbox()` does nothing when opened standalone (`window.parent === window`).
   - `embeds/wall.html` `#enq` button links to `#contact` which doesn't exist in `wall.html` (only works inside iframe via `cf-wall-complete-fix`).
4. **Dead/unused/broken references:**
   - `index.html` uses external `images.unsplash.com` URLs in `OFFICIAL_SERVICES`, `feedItems`, `#dialCardImg`, and `#adSliderSection`, risking slow LCP, external dependency failures, and inconsistent assets vs local `.webp` files.
   - `#cf-enquiry-email` referenced in `cf-completion-controller` (`L7856`) does not exist in DOM.
   - Missing `sitemap.xml` entries for `/packages`, `/about`, `/blogs`, `/careers`, `/contact`, `/privacy`, and individual service subcategories.
   - Missing Turnstile protection on all forms.
   - Missing backend CMS, D1 schema, R2 media pipeline, KV caching/rate-limiting, Owner Panel, and Team Panel.
   - Vertical spacing inconsistencies in `index.html` (overlapping/conflicting `!important` padding/margin rules in `<style>`).

---

## 5. SEO Baseline

- **`index.html`:**
  - `<title>`: `CINEFRAME MEDIA — Creative. Digital. Data-Driven.` (50 chars)
  - `<meta name="description">`: Present (232 chars — slightly long, >160 chars)
  - `<link rel="canonical">`: `https://cineframemedia.in/`
  - **H1 count: 8!** (Multiple H1s across SPA views inside one HTML document: Home, Services, Packages, About, Blogs, Legal, Careers, Contact)
  - **Structured Data (JSON-LD):** **NONE** (0 schemas on `index.html` or `services/*.html`)
  - **Open Graph / Twitter:** Present on `index.html`, **MISSING** on all 5 `services/*.html` pages.
  - **Alt text:** 5 `<img>` elements have empty `alt=""` (2 dynamic modals, 1 blog modal, 2 template strings).
  - **Subcategory URLs:** None (subcategories are only accordion rows on 5 service pages).
  - **Local SEO:** Mumbai & Ratnagiri mentioned in text, no `LocalBusiness` JSON-LD, no embedded Google Map on contact page, no dedicated local SEO copy per service.
- **`services/*.html` (5 pages):**
  - Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, 1 `<h1>` each.
  - **Missing:** Open Graph tags, Twitter Card tags, JSON-LD (`Service`, `BreadcrumbList`, `FAQPage`), internal cross-links to related services, breadcrumbs UI, subcategory URLs.
- **`robots.txt` & `sitemap.xml`:**
  - `robots.txt` allows `/` and points to `https://cineframemedia.in/sitemap.xml` (no portal disallow rules yet).
  - `sitemap.xml` has 6 static URLs without `<lastmod>`.

*(Baseline Lighthouse & Playwright results will be recorded immediately after running the before-suite.)*
## v1.2 Security, CMS & Performance Audit (2026-12-10)
- **Resolved Critical/High Findings:** Fixed global `overflow-y: hidden !important` leak on legal/service pages; eliminated hardcoded `'cf-dev-preview-secret'` and `'ChangeMe!CineFrame2026'` fallbacks; added Owner IDOR guards on user management endpoints; added `sanitizeSafeUrl()` and CSV formula escaping; enforced Turnstile + timing + honeypot + 10-digit phone validation on all public forms.
- **Verification:** `npm run typecheck` (`tsc --noEmit`) passed; `npm test` (15/15 Vitest tests) passed; `npx wrangler d1 migrations apply cineframe-db --local` (0001–0004) succeeded; local `wrangler dev` smoke test returned `200` on all public, SSR, portal, and API routes.
