# Technical & Multi-Tier SEO Report — CINE FRAME MEDIA (V1.1)

## 1. Multi-Tier Geo-Targeted SEO Strategy
- **Hyper-Local:** Mumbai & Ratnagiri (dual `LocalBusiness` JSON-LD schemas with coordinates, working hours, and NAP consistency).
- **State / National / Global:** Maharashtra → India → Global (`areaServed` schema on `Organization` and `Service` nodes).
- **Social Preview Assets:** `/assets/og-preview.webp` (`1200×630`) and `/assets/og-preview.jpg` linked in Open Graph and Twitter Card tags across `/`, `/services/*.html`, `/privacy-policy`, and `/terms-and-conditions`.

## 2. Page-by-Page SEO, Canonical & Schema Matrix

| Route | Title Pattern | Canonical URL | Robots | JSON-LD Schema |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Multi-tier agency title (editable in Owner Panel) | `https://cineframemedia.in/` | `index, follow` | `Organization`, `LocalBusiness` (Mumbai & Ratnagiri), `FAQPage` |
| `/services/graphic-design.html` | Graphic Design & Brand Identity Agency in Mumbai & Ratnagiri | `https://cineframemedia.in/services/graphic-design.html` | `index, follow` | `Service`, `BreadcrumbList` |
| `/services/photography-videography.html` | Photography, Videography & Reels Production in Mumbai & Ratnagiri | `https://cineframemedia.in/services/photography-videography.html` | `index, follow` | `Service`, `BreadcrumbList` |
| `/services/digital-marketing.html` | Digital Marketing, Meta & Google Ads & SEO Agency | `https://cineframemedia.in/services/digital-marketing.html` | `index, follow` | `Service`, `BreadcrumbList` |
| `/services/web-development.html` | Web, App & AI Automation Development | `https://cineframemedia.in/services/web-development.html` | `index, follow` | `Service`, `BreadcrumbList` |
| `/services/data-analytics.html` | Data Analytics & Power BI Consulting | `https://cineframemedia.in/services/data-analytics.html` | `index, follow` | `Service`, `BreadcrumbList` |
| `/services/:slug/:subSlug` (25 subcategories) | Editable per subcategory in Owner Panel | `https://cineframemedia.in/services/:slug/:subSlug` | `index, follow` | `Service`, `BreadcrumbList` |
| `/privacy-policy` & `/terms-and-conditions` | Dedicated Legal Pages | `https://cineframemedia.in/privacy-policy` & `/terms-and-conditions` | `index, follow` | Clean semantic `<main>` |
| `${OWNER_PORTAL_PATH}` & `${TEAM_PORTAL_PATH}` | Hidden Admin / Team Portals | N/A | `noindex, nofollow` + `X-Robots-Tag` | Excluded from `sitemap.xml` & `robots.txt` |

## 3. Core Web Vitals & Performance Optimizations
- **Render-Blocking Elimination:** Non-blocking Google Fonts (`media="print" onload="this.media='all'"` + `<noscript>` fallback).
- **Iframe TBT Reduction:** Embed iframes (`wall.html`, `reels.html`, `portfolio.html`) lazy-load via `IntersectionObserver` (`data-src` -> `src`, `500px` rootMargin).
- **Image Optimization:** `logo.webp` (`39 KB`), `aperture-lens.webp` (`88 KB`) with `fetchpriority="high"` and explicit `width`/`height` attributes (`CLS = 0`), plus `loading="lazy" decoding="async"` below the fold.
- **Manifest & Edge Caching:** Fixed `manifest.webmanifest` icon sizes (`64x64`, `192x192`, `512x512`) and enforced `Cache-Control: public, max-age=31536000, immutable` on static assets.
## v1.2 Technical SEO & Core Web Vitals Update (2026-12-10)
- **Single `<h1>` Enforcement:** Converted secondary hidden sub-view `<h1>` elements in `public/index.html` to `<h2 class="cf-subpage-h1">` so only the hero `<h1>` exists in the DOM.
- **Meta Description & Logo:** Trimmed homepage `<meta name="description">` to 149 characters (within 145–160 optimal range) and standardized `/assets/logo.webp` with explicit `width` and `height` attributes to prevent CLS.
- **Dynamic Structured Data:** `renderHomeHtml` dynamically injects `FAQPage` JSON-LD from D1 `faqs` alongside existing `ProfessionalService` schema.
