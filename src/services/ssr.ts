import { Env } from '../types';
import { escHtml } from './security';

export interface ServiceRow {
  id: number;
  idx: number;
  num: string;
  slug: string;
  title: string;
  short_title: string;
  hero_title: string;
  hero_sub: string;
  summary: string;
  purpose: string;
  who_json: string;
  why_text: string;
  impact_text: string;
  hero_img: string;
  theme_json: string;
  seo_title: string;
  seo_description: string;
  og_image: string;
  robots: string;
  updated_at: string;
}

export interface SubcategoryRow {
  id: number;
  service_id: number;
  num: string;
  slug: string;
  name: string;
  for_who: string;
  brief: string;
  specs_json: string;
  turnaround: string;
  seo_title: string;
  seo_description: string;
  og_image: string;
  robots: string;
  updated_at: string;
}

export async function getPublishVersion(env: Env): Promise<number> {
  try {
    const row = await env.DB.prepare('SELECT published_version FROM publish_state WHERE id = 1').first<{ published_version: number }>();
    return row?.published_version || 1;
  } catch {
    return 1;
  }
}

export async function invalidateCacheOnPublish(env: Env, actorEmail: string): Promise<number> {
  const now = new Date().toISOString();
  await env.DB.prepare(
    `UPDATE publish_state SET published_version = published_version + 1, draft_version = published_version + 1, published_at = ?, published_by = ? WHERE id = 1`
  ).bind(now, actorEmail).run();
  return getPublishVersion(env);
}

export async function buildOrganizationAndLocalBusinessJsonLd(env: Env): Promise<string> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  let faqs: { question: string; answer: string }[] = [];
  try {
    const res = await env.DB.prepare('SELECT question, answer FROM faqs WHERE is_published = 1 ORDER BY sort_order ASC').all<{ question: string; answer: string }>();
    faqs = res.results || [];
  } catch {}

  const graph: unknown[] = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'CINE FRAME MEDIA',
      url: siteUrl,
      logo: `${siteUrl}/assets/logo.webp`,
      image: `${siteUrl}/assets/og-preview.webp`,
      areaServed: ['Mumbai', 'Ratnagiri', 'Maharashtra', 'India', 'Worldwide'],
      email: 'cineframemedia.in@gmail.com',
      telephone: '+91-93220-18434',
      sameAs: [
        'https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==',
        'https://www.linkedin.com/company/cineframemedia/'
      ]
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}/#mumbai-office`,
      name: 'CINE FRAME MEDIA — Mumbai',
      image: `${siteUrl}/assets/logo.webp`,
      url: siteUrl,
      telephone: '+91-93220-18434',
      email: 'cineframemedia.in@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400001',
        addressCountry: 'IN'
      },
      geo: { '@type': 'GeoCoordinates', latitude: 19.076, longitude: 72.8777 },
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00'
      }],
      sameAs: [
        'https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==',
        'https://www.linkedin.com/company/cineframemedia/'
      ]
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}/#ratnagiri-office`,
      name: 'CINE FRAME MEDIA — Ratnagiri',
      image: `${siteUrl}/assets/logo.webp`,
      url: siteUrl,
      telephone: '+91-93220-18434',
      email: 'cineframemedia.in@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ratnagiri',
        addressRegion: 'Maharashtra',
        postalCode: '415612',
        addressCountry: 'IN'
      },
      geo: { '@type': 'GeoCoordinates', latitude: 16.9902, longitude: 73.312 },
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00'
      }],
      sameAs: [
        'https://www.instagram.com/cineframe_media?fqnt=MWkxb2hyazRnMDM2Ng==',
        'https://www.linkedin.com/company/cineframemedia/'
      ]
    }
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    });
  }

  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

export async function renderHomeHtml(env: Env, baseHtml: string, isPreview: boolean): Promise<string> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  let html = baseHtml;

  // Ensure single H1 on home page while preserving exact visual styling on hidden subpages
  html = html.replace(
    /(<section class="page-view[^"]*" id="page-(?:services|packages|about|blogs|legal|careers|contact)"[\s\S]*?)<h1([^>]*)>([\s\S]*?)<\/h1>/g,
    '$1<h2$2 class="cf-subpage-h1">$3</h2>'
  );

  // Add .cf-subpage-h1 rule matching .subpage-hero h1 and .cf-services-hero-caption h1
  html = html.replace(
    '</style>',
    `.subpage-hero h2.cf-subpage-h1{font-family:'Playfair Display',Georgia,serif;font-size:clamp(32px,4.5vw,52px);font-weight:500;line-height:1.12;margin:8px 0 12px;color:#fff}.cf-services-hero-caption h2.cf-subpage-h1{font-family:'Playfair Display',Georgia,serif;font-size:clamp(28px,3.8vw,46px);font-weight:500;line-height:1.14;margin:8px 0 10px;color:#fff}\n</style>`
  );

  try {
    const seo = await env.DB.prepare('SELECT title, description, canonical_url, og_image, robots FROM page_seo WHERE page_key = ?')
      .bind('home').first<{ title: string; description: string; canonical_url: string; og_image: string; robots: string }>();
    if (seo) {
      html = html.replace(/<title>.*?<\/title>/, `<title>${escHtml(seo.title)}</title>`);
      html = html.replace(/<meta content="[^"]*" name="description"\/>/, `<meta name="description" content="${escHtml(seo.description)}"/>`);
      html = html.replace(/<link rel="canonical" href="[^"]*"\/>/, `<link rel="canonical" href="${escHtml(seo.canonical_url)}"/>`);
    }

    const seoSettingsRows = await env.DB.prepare("SELECT key, value_json FROM site_settings WHERE key IN ('ga4_id', 'gsc_verification')").all<{ key: string; value_json: string }>().catch(() => ({ results: [] }));
    let ga4Id = '';
    let gscToken = '';
    for (const r of seoSettingsRows.results || []) {
      try {
        const v = JSON.parse(r.value_json);
        if (r.key === 'ga4_id' && typeof v === 'string') ga4Id = v.trim();
        if (r.key === 'gsc_verification' && typeof v === 'string') gscToken = v.trim();
      } catch {}
    }
    const ga4Snippet = (!isPreview && /^G-[A-Z0-9]+$/i.test(ga4Id))
      ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${escHtml(ga4Id)}"></script><script nonce="__CF_CSP_NONCE__">window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escHtml(ga4Id)}');window.__cfGa4Id='${escHtml(ga4Id)}';</script>`
      : '';
    const gscMeta = gscToken ? `<meta name="google-site-verification" content="${escHtml(gscToken)}"/>` : '';

    const jsonLd = await buildOrganizationAndLocalBusinessJsonLd(env);
    const manifestLink = `<link rel="manifest" href="/manifest.webmanifest"/>\n<meta name="robots" content="${isPreview ? 'noindex, nofollow' : 'index, follow'}"/>`;
    const turnstileScript = env.TURNSTILE_SITE_KEY
      ? `<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>`
      : '';
    html = html.replace('</head>', `${manifestLink}\n${gscMeta}\n${jsonLd}\n${ga4Snippet}\n${turnstileScript}\n</head>`);

    // Hydrate DB-driven CMS tables into window.__CF_CMS__ for 100% Admin-to-Live parity
    const [settingsRes, servicesRes, subsRes, pkgsRes, wallRes, spotsRes, teamRes, faqsRes, storiesRes, blogsRes, rolesRes] = await Promise.all([
      env.DB.prepare('SELECT key, value_json FROM site_settings').all().catch(() => ({ results: [] })),
      env.DB.prepare(
        `SELECT id, idx, num, slug, title, short_title, hero_title, hero_sub, summary, purpose, who_json, why_text, impact_text, hero_img, theme_json, sort_order
         FROM services ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all(),
      env.DB.prepare(
        `SELECT id, service_id, num, slug, name, for_who, brief, specs_json, turnaround
         FROM subcategories ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all().catch(() => ({ results: [] })),
      env.DB.prepare(
        `SELECT id, tier_group, service_id, name, badge, price_label, features_json, is_featured
         FROM packages ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all().catch(() => ({ results: [] })),
      env.DB.prepare(
        `SELECT id, title, category, img_url, alt_text FROM wall_items ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all().catch(() => ({ results: [] })),
      env.DB.prepare(
        `SELECT id, eyebrow, title_line1, title_line2, cta_label, cta_type, cta_target, img_url, alt_text
         FROM spotlights ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all().catch(() => ({ results: [] })),
      env.DB.prepare(
        `SELECT group_name, initials, name, role_title, skills, avatar_url FROM team_members ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC`
      ).all().catch(() =>
        env.DB.prepare(
          `SELECT group_name, initials, name, role_title, skills FROM team_members ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC`
        ).all()
      ),
      env.DB.prepare(
        `SELECT id, question, answer FROM faqs ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all(),
      env.DB.prepare(
        `SELECT id, quote, rating, author_name, author_role, initials, slide_index FROM testimonials ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all(),
      env.DB.prepare(
        `SELECT id, slug, cat, date_label, title, excerpt, body_json, img_url, alt_text, service_name FROM blog_posts ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all(),
      env.DB.prepare(
        `SELECT id, title, job_type, work_mode, summary, responsibilities_json FROM careers_roles ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC, id ASC`
      ).all()
    ]);

    // Hydrate Team Directory from D1 so Admin CRUD edits appear live
    if (teamRes.results && teamRes.results.length > 0) {
      const members = teamRes.results as Array<{
        group_name: string; initials: string; name: string; role_title: string; skills: string; avatar_url?: string;
      }>;
      const groupOrder = [
        'Founders & Main Leadership',
        'Core Leadership',
        'Technology & Engineering Team',
        'Creative & Production Team',
        'Data & Business Intelligence Team'
      ];
      const byGroup = new Map<string, typeof members>();
      for (const m of members) {
        const g = m.group_name || 'Team';
        if (!byGroup.has(g)) byGroup.set(g, []);
        byGroup.get(g)!.push(m);
      }
      const orderedGroups = [...groupOrder.filter((g) => byGroup.has(g)), ...[...byGroup.keys()].filter((g) => !groupOrder.includes(g))];
      const groupsHtml = orderedGroups.map((g) => {
        const list = byGroup.get(g) || [];
        const gridCls = list.length <= 2 ? 'cf-team-grid cf-team-grid-2' : list.length === 4 ? 'cf-team-grid cf-team-grid-4' : 'cf-team-grid cf-team-grid-3';
        const isFounder = g.toLowerCase().includes('founder');
        const cards = list.map((m) => `<article class="cf-team-card${isFounder ? ' cf-team-card-founder' : ''}">
          <div class="cf-team-avatar">${m.avatar_url ? `<img src="${escHtml(m.avatar_url)}" alt="${escHtml(m.name)}" loading="lazy" decoding="async" width="92" height="92" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>` : `<span>${escHtml(m.initials)}</span>`}</div>
          <h3 class="team-name-h3">${escHtml(m.name)}</h3>
          <span class="cf-team-role">${escHtml(m.role_title)}</span>
          <p class="cf-team-skills">${escHtml(m.skills)}</p>
        </article>`).join('');
        return `<div class="cf-team-group"><div class="cf-team-group-label">${escHtml(g)}</div><div class="${gridCls}">${cards}</div></div>`;
      }).join('');
      const teamBlock = `<div class="cf-team-section" id="team" style="margin-top:44px;text-align:center;">
  <span class="section-eyebrow">CINE FRAME MEDIA · OUR TEAM</span>
  <h2 style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(26px,3vw,34px);font-weight:500;margin:6px auto 8px;">THE PEOPLE BEHIND CINEFRAME MEDIA</h2>
  <p style="color:var(--text-muted);max-width:640px;margin:0 auto 28px;font-size:14.5px;line-height:1.6;">A multidisciplinary team working across Mumbai &amp; Ratnagiri to help brands grow.</p>
  ${groupsHtml}
  <p class="cf-team-closing"><em>One Team. Multiple Disciplines. One Creative Vision.</em> — <strong>CINE FRAME MEDIA</strong></p>
</div>`;
      html = html.replace(/<div class="cf-team-section"[\s\S]*?<p class="cf-team-closing">[\s\S]*?<\/p>\s*<\/div>/, teamBlock);
    }

    const settingsMap: Record<string, unknown> = {};
    for (const row of (settingsRes.results || []) as Array<{ key: string; value_json: string }>) {
      try { settingsMap[row.key] = JSON.parse(row.value_json); } catch { settingsMap[row.key] = row.value_json; }
    }
    const subBySrv = new Map<number, unknown[]>();
    for (const sb of (subsRes.results || []) as Array<{ service_id: number; specs_json?: string }>) {
      const list = subBySrv.get(sb.service_id) || [];
      let specs: string[] = [];
      try { specs = JSON.parse(sb.specs_json || '[]'); } catch {}
      list.push({ ...sb, specs });
      subBySrv.set(sb.service_id, list);
    }
    const hydratedServices = ((servicesRes.results || []) as Array<{ id: number; who_json?: string; theme_json?: string }>).map((s) => {
      let who: string[] = [];
      let theme: Record<string, string> = {};
      try { who = JSON.parse(s.who_json || '[]'); } catch {}
      try { theme = JSON.parse(s.theme_json || '{}'); } catch {}
      return { ...s, who, theme, subcategories: subBySrv.get(s.id) || [] };
    });
    const hydratedPackages = ((pkgsRes.results || []) as Array<{ features_json?: string }>).map((pk) => {
      let features: string[] = [];
      try { features = JSON.parse(pk.features_json || '[]'); } catch {}
      return { ...pk, features };
    });

    // Inject dynamic FAQPage JSON-LD if FAQs exist
    if (faqsRes.results && faqsRes.results.length > 0) {
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (faqsRes.results as Array<{ question: string; answer: string }>).map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      };
      html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqLd).replace(/<\//g, '<\\/')}</script>\n</head>`);
    }

    const cmsPayload = {
      siteUrl,
      isPreview,
      turnstileSiteKey: env.TURNSTILE_SITE_KEY || '',
      settings: settingsMap,
      services: hydratedServices,
      packages: hydratedPackages,
      wallItems: wallRes.results || [],
      spotlights: spotsRes.results || [],
      faqs: faqsRes.results || [],
      testimonials: storiesRes.results || [],
      blogs: blogsRes.results || [],
      roles: rolesRes.results || [],
      servicesCount: hydratedServices.length,
      teamCount: teamRes.results?.length || 13,
      faqsCount: faqsRes.results?.length || 4,
      storiesCount: storiesRes.results?.length || 6,
      blogsCount: blogsRes.results?.length || 6,
      rolesCount: rolesRes.results?.length || 4
    };
    const safeJson = JSON.stringify(cmsPayload).replace(/<\//g, '<\\/');
    html = html.replace('</body>', `<script nonce="__CF_CSP_NONCE__">window.__CF_CMS__=${safeJson};window.__CF_TURNSTILE_SITE_KEY__=${JSON.stringify(env.TURNSTILE_SITE_KEY || '')};</script>\n</body>`);
  } catch {
    // Graceful fallback to static baseHtml
  }
  return html;
}

export async function renderServicePageHtml(env: Env, slug: string, isPreview: boolean): Promise<string | null> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  const cleanSlug = slug.replace(/\.html$/, '');

  const srv = await env.DB.prepare(
    `SELECT * FROM services WHERE slug = ? ${isPreview ? '' : 'AND is_published = 1'}`
  ).bind(cleanSlug).first<ServiceRow>();
  if (!srv) return null;

  const [subsRes, allSrvsRes] = await Promise.all([
    env.DB.prepare(`SELECT * FROM subcategories WHERE service_id = ? ${isPreview ? '' : 'AND is_published = 1'} ORDER BY sort_order ASC`)
      .bind(srv.id).all<SubcategoryRow>(),
    env.DB.prepare(`SELECT idx, num, slug, title, short_title FROM services ${isPreview ? '' : 'WHERE is_published = 1'} ORDER BY sort_order ASC`)
      .all<{ idx: number; num: string; slug: string; title: string; short_title: string }>()
  ]);

  const subs = subsRes.results || [];
  const allSrvs = allSrvsRes.results || [];
  const whoList: string[] = JSON.parse(srv.who_json || '[]');
  const theme = JSON.parse(srv.theme_json || '{}');
  const canonical = `${siteUrl}/services/${srv.slug}.html`;
  const ogImg = (srv.og_image || srv.hero_img).startsWith('http') ? (srv.og_image || srv.hero_img) : `${siteUrl}${srv.og_image || srv.hero_img}`;
  const seoTitle = srv.seo_title || `${srv.title} | CINE FRAME MEDIA`;
  const seoDesc = srv.seo_description || srv.summary;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: srv.title,
        serviceType: srv.title,
        description: seoDesc,
        provider: {
          '@type': 'Organization',
          name: 'CINE FRAME MEDIA',
          url: siteUrl,
          telephone: '+91-93220-18434',
          email: 'cineframemedia.in@gmail.com'
        },
        areaServed: [
          { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'State', name: 'Maharashtra' } },
          { '@type': 'City', name: 'Ratnagiri', containedInPlace: { '@type': 'State', name: 'Maharashtra' } }
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: srv.title,
          itemListElement: subs.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.brief, url: `${siteUrl}/services/${srv.slug}/${s.slug}` }
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/#services` },
          { '@type': 'ListItem', position: 3, name: srv.title, item: canonical }
        ]
      }
    ]
  };

  const scopeRowsHtml = subs.map((s, i) => `
        <div class="scope-row${i === 0 ? ' expanded' : ''}" id="scopeRow_${i}">
          <div class="scope-row-main" role="button" tabindex="0" aria-expanded="${i === 0}" data-action="toggle-scope" data-scope-idx="${i}">
            <div class="scope-num">${escHtml(s.num)}</div>
            <div class="scope-name">
              <h3><a href="/services/${escHtml(srv.slug)}/${escHtml(s.slug)}" style="color:inherit;text-decoration:none;">${escHtml(s.name)}</a></h3>
              <span>${escHtml(s.for_who)}</span>
            </div>
            <div class="scope-brief">${escHtml(s.brief)}</div>
            <div class="scope-right">
              <span class="scope-expand-icon" title="Expand details">+</span>
            </div>
          </div>
          <div class="scope-drawer">
            <div class="scope-drawer-inner">
              <div class="scope-drawer-foot" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <span>Typical Turnaround: <strong style="color:var(--ink-900);">${escHtml(s.turnaround || 'Custom Scope')}</strong></span>
                <a href="/services/${escHtml(srv.slug)}/${escHtml(s.slug)}" style="font-size:13px;font-weight:600;color:var(--accent);">View ${escHtml(s.name)} Details &rarr;</a>
              </div>
            </div>
          </div>
        </div>`).join('\n');

  const tabsJson = JSON.stringify(allSrvs.map((t) => ({ idx: t.idx, slug: t.slug, num: t.num, shortTitle: t.title, title: t.title })));
  const srvJson = JSON.stringify({
    idx: srv.idx,
    slug: srv.slug,
    num: srv.num,
    title: srv.title,
    summary: srv.summary,
    heroImg: srv.hero_img,
    theme
  });

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escHtml(seoTitle)}</title>
  <meta name="description" content="${escHtml(seoDesc)}"/>
  <meta name="robots" content="${isPreview ? 'noindex, nofollow' : escHtml(srv.robots || 'index, follow')}"/>
  <link rel="canonical" href="${escHtml(canonical)}"/>
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="${escHtml(canonical)}"/>
  <meta property="og:title" content="${escHtml(seoTitle)}"/>
  <meta property="og:description" content="${escHtml(seoDesc)}"/>
  <meta property="og:image" content="${escHtml(ogImg)}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${escHtml(seoTitle)}"/>
  <meta name="twitter:description" content="${escHtml(seoDesc)}"/>
  <meta name="twitter:image" content="${escHtml(ogImg)}"/>
  <link rel="icon" type="image/png" href="/assets/favicon.png"/>
  <link rel="manifest" href="/manifest.webmanifest"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="/assets/css/service-page.css"/>
  <script type="application/ld+json">${JSON.stringify(serviceJsonLd)}</script>
  <script nonce="__CF_CSP_NONCE__">
    if (new URLSearchParams(location.search).get('embed') === '1' || window.parent !== window) {
      document.documentElement.classList.add('cf-is-embed');
    }
    try {
      var t = new URLSearchParams(location.search).get('theme') || localStorage.getItem('cf-theme') || 'light';
      document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    } catch (e) {}
  </script>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand-logo" href="/" aria-label="CINE FRAME MEDIA Home">
        <img src="/assets/logo.webp" alt="CINE FRAME MEDIA" width="150" height="40" style="height:40px;width:auto;display:block;object-fit:contain;"/>
      </a>
      <nav class="nav-pill" id="mainNav" aria-label="Service Navigation">
        <a href="/">Home</a>
        <a class="active" href="/services/${escHtml(srv.slug)}.html">Services</a>
        <a href="/#portfolio/${srv.idx}">Our Works</a>
        <a href="/#packages">Packages</a>
        <a href="/#careers">Careers</a>
        <a href="/#contact-page">Contact</a>
      </nav>
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="standalone-theme-btn" id="standaloneThemeBtn" aria-label="Switch Theme">&#9788;</button>
        <button type="button" class="btn-primary" data-action="open-enquire" data-srv-title="${escHtml(srv.title)}" style="padding:10px 18px;font-size:13px;">Start a Project &#8599;</button>
        <button type="button" aria-controls="mobileDrawer" aria-expanded="false" aria-label="Open menu" class="mobile-menu-btn" id="mobileMenuBtn" data-action="toggle-mobile-menu">&#9776;</button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileDrawer">
    <a href="/">Home</a>
    ${allSrvs.map((s) => `<a href="/services/${escHtml(s.slug)}.html">${escHtml(s.num)}. ${escHtml(s.title)}</a>`).join('\n    ')}
    <a href="/#portfolio/${srv.idx}">Our Works</a>
    <button type="button" class="btn-primary" data-action="mobile-enquire" data-srv-title="${escHtml(srv.title)}">Start a Project &#8599;</button>
  </div>

  <main class="page-view active" id="page-services">
    <div class="container">
      <nav aria-label="Breadcrumb" style="font-size:12.5px;color:var(--ink-400);margin-bottom:14px;">
        <a href="/" style="color:inherit;text-decoration:none;">Home</a> &rsaquo;
        <a href="/#services" style="color:inherit;text-decoration:none;">Services</a> &rsaquo;
        <span style="color:var(--ink-900);font-weight:600;">${escHtml(srv.title)}</span>
      </nav>

      <div class="services-visual-strip" id="servicesVisualStrip" role="tablist" aria-label="Service Disciplines">
        ${allSrvs.map(s => `<a href="/services/${escHtml(s.slug)}" class="srv-strip-tab${s.slug === srv.slug ? ' active' : ''}" role="tab" aria-selected="${s.slug === srv.slug ? 'true' : 'false'}" style="text-decoration:none;"><span class="srv-strip-num">${escHtml(s.num)}</span><span class="srv-strip-name">${escHtml(s.short_title || s.title)}</span></a>`).join('')}
      </div>

      <section class="window-hero-stage">
        <img alt="${escHtml(srv.title)}" class="window-hero-bg" id="windowHeroBg" src="${escHtml(srv.hero_img)}" width="1200" height="675" fetchpriority="high" loading="eager"/>
        <div class="window-hero-scrim" id="windowHeroScrim"></div>
        <div class="window-hero-content">
          <h1 id="heroTitle">${escHtml(srv.hero_title)}</h1>
          <p id="heroSub">${escHtml(srv.hero_sub || srv.purpose)}</p>
        </div>
      </section>

      <section class="discipline-dossier">
        <div class="dossier-header">
          <span class="kicker" id="dossierKicker">DISCIPLINE ${escHtml(srv.num)} / 0${allSrvs.length}</span>
          <h2 id="dossierTitle">${escHtml(srv.title)}</h2>
          <p class="dossier-summary" id="dossierSummary">${escHtml(srv.summary)} Available across Mumbai and Ratnagiri, Maharashtra.</p>
        </div>

        <div class="dossier-pillars" id="dossierPillars">
          <div class="cf-value-grid-3">
            <div class="pillar-box">
              <h3>Who Uses This</h3>
              <div class="sector-pills">${whoList.map((w) => `<span>${escHtml(w)}</span>`).join('')}</div>
            </div>
            <div class="pillar-box">
              <h3>Why &amp; How You Use It</h3>
              <p>${escHtml(srv.why_text)}</p>
            </div>
            <div class="pillar-box">
              <h3>Business Impact &amp; Profit</h3>
              <p>${escHtml(srv.impact_text)}</p>
            </div>
          </div>
        </div>

        <div class="scope-table" id="scopeTable">
          ${scopeRowsHtml}
        </div>

        <div class="bottom-cta-band">
          <div>
            <h3 id="bottomCtaTitle">Planning a ${escHtml(srv.title)} project?</h3>
            <p>Share your requirements and timeline — our Mumbai &amp; Ratnagiri team responds within 24 hours with a tailored scope and transparent quote.</p>
          </div>
          <div class="bottom-cta-actions">
            <button type="button" class="btn-primary" data-action="open-enquire" data-srv-title="${escHtml(srv.title)}">Start a Project &#8599;</button>
            <button type="button" class="btn-outline" data-action="open-works" data-srv-idx="${srv.idx}">See Portfolio &#8599;</button>
          </div>
        </div>
      </section>
    </div>
  </main>

  <div aria-label="Request a quotation" aria-modal="true" class="blur-overlay" id="blurEnquireModal" role="dialog" data-action="overlay-close-enquire">
    <div class="blur-modal">
      <div class="modal-left">
        <img alt="" class="modal-left-bg" id="modalLeftBg" src="${escHtml(srv.hero_img)}"/>
        <div class="modal-left-scrim"></div>
        <div class="modal-left-inner">
          <span class="kicker" style="color:#E29D12;">CINE FRAME MEDIA</span>
          <strong id="modalLeftService">${escHtml(srv.title)}</strong>
          <span id="modalLeftSub" style="font-size:12.5px;color:rgba(255,255,255,0.78);display:block;margin-top:6px;">${escHtml(srv.summary)}</span>
        </div>
      </div>
      <div class="modal-right">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="margin:0;font-size:20px;">Start a Project</h3>
          <button type="button" class="modal-close-btn" aria-label="Close" data-action="close-enquire">&#215;</button>
        </div>
        <form id="modalForm" novalidate>
          <div class="f-row-2">
            <div><label class="f-label" for="mName">Full Name *</label><input class="f-input" id="mName" placeholder="Your full name" required type="text"/></div>
            <div><label class="f-label" for="mEmail">Email Address (Optional)</label><input class="f-input" id="mEmail" placeholder="you@company.com (optional)" type="email"/></div>
          </div>
          <div class="f-row-2">
            <div><label class="f-label" for="mPhone">Phone / WhatsApp *</label><input autocomplete="tel" class="f-input" id="mPhone" inputmode="tel" placeholder="10-digit mobile number" required type="tel"/></div>
            <div><label class="f-label" for="mCompany">Brand / Company</label><input class="f-input" id="mCompany" placeholder="Company or brand name" type="text"/></div>
          </div>
          <div style="margin-bottom:12px;">
            <span class="f-label">Estimated Budget</span>
            <div class="budget-pills" id="budgetPills">
              <button type="button" class="budget-pill active" data-action="select-budget" data-budget="₹6,999 – ₹12,999">₹6,999 – ₹12,999</button>
              <button type="button" class="budget-pill" data-action="select-budget" data-budget="₹15,000 – ₹35,000">₹15,000 – ₹35,000</button>
              <button type="button" class="budget-pill" data-action="select-budget" data-budget="₹35,000 – ₹75,000+">₹35,000 – ₹75,000+</button>
              <button type="button" class="budget-pill" data-action="select-budget" data-budget="Custom Quotation">Custom Quotation</button>
            </div>
          </div>
          <div style="margin-bottom:12px;">
            <label class="f-label" for="mNotes">Project Details &amp; Timeline *</label>
            <textarea class="f-input" id="mNotes" rows="3" placeholder="Tell us what you want to build and your target timeline..." required></textarea>
          </div>
          <div style="position:absolute;left:-9999px;opacity:0;pointer-events:none;" aria-hidden="true"><label>Website<input type="text" id="mWebsite" name="website_url" tabindex="-1" autocomplete="off"/></label></div>
          <div id="serviceModalTurnstile" style="margin-bottom:10px;"></div>
          <div id="standaloneFormStatus" style="font-size:13px;font-weight:600;min-height:18px;margin-bottom:10px;line-height:1.5;"></div>
          <button type="submit" id="mSubmitBtn" class="btn-primary" style="width:100%;">Submit Enquiry &#8594;</button>
        </form>
      </div>
    </div>
  </div>

  <footer class="site-footer" id="site-footer">
    <div class="container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:24px 0;font-size:13px;">
      <div>&copy; 2026 <strong>CINEFRAME MEDIA</strong> &middot; Mumbai &harr; Ratnagiri &middot; Creative. Digital. Data-Driven.</div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;">
        <a href="/">Home</a>
        <a href="https://wa.me/919322018434" target="_blank" rel="noopener">WhatsApp</a>
        <a href="https://www.instagram.com/cineframe_media?gwpx=MWkxb2hyazRnMDM2Ng==" target="_blank" rel="noopener">Instagram</a>
        <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a>
        <a href="https://www.linkedin.com/company/cineframemedia/" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
  </footer>

  <script nonce="__CF_CSP_NONCE__">
    window.__CF_SERVICE_DATA__ = ${srvJson};
    window.__CF_SERVICE_TABS__ = ${tabsJson};
    window.__CF_TURNSTILE_SITE_KEY__ = ${JSON.stringify(env.TURNSTILE_SITE_KEY || '')};
  </script>
  ${env.TURNSTILE_SITE_KEY ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>' : ''}
  <script src="/assets/js/service-page.js"></script>
</body>
</html>`;
}

export async function renderSubcategoryPageHtml(env: Env, serviceSlug: string, subSlug: string, isPreview: boolean): Promise<string | null> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  const srv = await env.DB.prepare(`SELECT * FROM services WHERE slug = ? ${isPreview ? '' : 'AND is_published = 1'}`).bind(serviceSlug).first<ServiceRow>();
  if (!srv) return null;
  const sub = await env.DB.prepare(`SELECT * FROM subcategories WHERE service_id = ? AND slug = ? ${isPreview ? '' : 'AND is_published = 1'}`).bind(srv.id, subSlug).first<SubcategoryRow>();
  if (!sub) return null;

  const [siblingsRes, worksRes] = await Promise.all([
    env.DB.prepare(`SELECT num, slug, name FROM subcategories WHERE service_id = ? ${isPreview ? '' : 'AND is_published = 1'} ORDER BY sort_order ASC`).bind(srv.id).all<{ num: string; slug: string; name: string }>(),
    env.DB.prepare(`SELECT title, img_url, alt_text, kind FROM portfolio_items WHERE service_id = ? AND subcategory_name = ? ${isPreview ? '' : 'AND is_published = 1'} ORDER BY sort_order ASC`).bind(srv.id, sub.name).all<{ title: string; img_url: string; alt_text: string; kind: string }>()
  ]);

  const canonical = `${siteUrl}/services/${srv.slug}/${sub.slug}`;
  const seoTitle = sub.seo_title || `${sub.name} | ${srv.short_title} | CINE FRAME MEDIA`;
  const seoDesc = sub.seo_description || `${sub.brief} Delivered in Mumbai & Ratnagiri by CINE FRAME MEDIA.`;
  const ogImg = (sub.og_image || srv.hero_img).startsWith('http') ? (sub.og_image || srv.hero_img) : `${siteUrl}${sub.og_image || srv.hero_img}`;
  const works = worksRes.results || [];
  const siblings = siblingsRes.results || [];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: sub.name,
        category: srv.title,
        description: seoDesc,
        provider: { '@type': 'Organization', name: 'CINE FRAME MEDIA', url: siteUrl },
        areaServed: ['Mumbai', 'Ratnagiri', 'Maharashtra']
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: srv.title, item: `${siteUrl}/services/${srv.slug}.html` },
          { '@type': 'ListItem', position: 3, name: sub.name, item: canonical }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escHtml(seoTitle)}</title>
  <meta name="description" content="${escHtml(seoDesc)}"/>
  <meta name="robots" content="${isPreview ? 'noindex, nofollow' : escHtml(sub.robots || 'index, follow')}"/>
  <link rel="canonical" href="${escHtml(canonical)}"/>
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="${escHtml(canonical)}"/>
  <meta property="og:title" content="${escHtml(seoTitle)}"/>
  <meta property="og:description" content="${escHtml(seoDesc)}"/>
  <meta property="og:image" content="${escHtml(ogImg)}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <link rel="icon" type="image/png" href="/assets/favicon.png"/>
  <link rel="stylesheet" href="/assets/css/service-page.css"/>
  <script nonce="__CF_CSP_NONCE__">try{var t=localStorage.getItem('cf_theme')||localStorage.getItem('cf-theme')||'light';document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}</script>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand-logo" href="/" aria-label="CINE FRAME MEDIA Home">
        <img src="/assets/logo.webp" alt="CINE FRAME MEDIA" width="150" height="40" style="height:40px;width:auto;display:block;object-fit:contain;"/>
      </a>
      <nav class="nav-pill" aria-label="Service Navigation">
        <a href="/">Home</a>
        <a class="active" href="/services/${escHtml(srv.slug)}.html">${escHtml(srv.short_title)}</a>
        <a href="/#portfolio/${srv.idx}">Our Works</a>
        <a href="/#packages">Packages</a>
        <a href="/#contact-page">Contact</a>
      </nav>
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="standalone-theme-btn" id="subThemeBtn" aria-label="Switch Theme">&#9788;</button>
        <a class="btn-primary" href="/#contact" style="padding:10px 18px;font-size:13px;text-decoration:none;">Start a Project &#8599;</a>
        <button type="button" aria-controls="mobileDrawer" aria-expanded="false" aria-label="Open menu" class="mobile-menu-btn" id="mobileMenuBtn">&#9776;</button>
      </div>
    </div>
  </header>
  <div class="mobile-drawer" id="mobileDrawer">
    <a href="/">Home</a>
    <a href="/services/${escHtml(srv.slug)}">${escHtml(srv.short_title)}</a>
    <a href="/#portfolio/${srv.idx}">Our Works</a>
    <a href="/#packages">Packages</a>
    <a href="/#contact-page">Contact</a>
    <a class="btn-primary" href="/#contact" style="text-decoration:none;text-align:center;">Start a Project &#8599;</a>
  </div>
  <main class="page-view active" style="padding:36px 0 60px;">
    <div class="container">
      <nav aria-label="Breadcrumb" style="font-size:13px;color:var(--ink-400);margin-bottom:18px;">
        <a href="/" style="color:inherit;text-decoration:none;">Home</a> &rsaquo;
        <a href="/services/${escHtml(srv.slug)}.html" style="color:inherit;text-decoration:none;">${escHtml(srv.title)}</a> &rsaquo;
        <span style="color:var(--ink-900);font-weight:600;">${escHtml(sub.name)}</span>
      </nav>
      <div class="dossier-header" style="margin-bottom:28px;">
        <span class="kicker">${escHtml(sub.num)} · ${escHtml(srv.title)}</span>
        <h1 style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(30px,4vw,46px);margin:8px 0 12px;">${escHtml(sub.name)}</h1>
        <p class="dossier-summary">${escHtml(sub.brief)} Available for brands in Mumbai, Ratnagiri, and across India.</p>
        <p style="margin-top:10px;font-size:14px;color:var(--ink-500);"><strong>${escHtml(sub.for_who)}</strong> &middot; Typical Turnaround: <strong>${escHtml(sub.turnaround || 'Custom Scope')}</strong></p>
      </div>
      ${works.length ? `<section style="margin:28px 0;">
        <h2 style="font-size:20px;margin-bottom:14px;">Selected ${escHtml(sub.name)} Work</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">
          ${works.map((w) => `<article style="border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--bg-surface);">
            <img src="${escHtml(w.img_url)}" alt="${escHtml(w.alt_text || w.title)}" loading="lazy" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block;"/>
            <div style="padding:12px 14px;"><span style="font-size:11px;font-weight:700;color:var(--accent);text-transform:uppercase;">${escHtml(w.kind)}</span><h3 style="font-size:14.5px;margin:4px 0 0;">${escHtml(w.title)}</h3></div>
          </article>`).join('')}
        </div>
      </section>` : ''}
      <section style="margin:28px 0;">
        <h2 style="font-size:18px;margin-bottom:12px;">Related ${escHtml(srv.short_title)} Services</h2>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${siblings.map((sb) => `<a href="/services/${escHtml(srv.slug)}/${escHtml(sb.slug)}" style="padding:8px 14px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--ink-900);font-size:13px;font-weight:600;">${escHtml(sb.num)} ${escHtml(sb.name)}</a>`).join('')}
        </div>
      </section>
      <div class="bottom-cta-band" style="margin-top:32px;">
        <div>
          <h3>Need ${escHtml(sub.name)} for your brand?</h3>
          <p>Reach out to our Mumbai &amp; Ratnagiri team for a tailored scope and timeline.</p>
        </div>
        <div class="bottom-cta-actions">
          <a class="btn-primary" href="/#contact" style="text-decoration:none;">Request Proposal &#8599;</a>
          <a class="btn-outline" href="/services/${escHtml(srv.slug)}.html" style="text-decoration:none;">Back to ${escHtml(srv.short_title)}</a>
        </div>
      </div>
    </div>
  </main>
  <footer class="site-footer" id="site-footer">
    <div class="container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:24px 0;font-size:13px;">
      <div>&copy; 2026 <strong>CINEFRAME MEDIA</strong> &middot; Mumbai &harr; Ratnagiri &middot; Creative. Digital. Data-Driven.</div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;">
        <a href="/">Home</a>
        <a href="/services/${escHtml(srv.slug)}">${escHtml(srv.short_title)}</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms-and-conditions">Terms &amp; Conditions</a>
      </div>
    </div>
  </footer>
  <script nonce="__CF_CSP_NONCE__">
    (function(){
      var btn=document.getElementById('mobileMenuBtn'), drw=document.getElementById('mobileDrawer');
      if(btn&&drw){ btn.onclick=function(){ var o=drw.classList.toggle('open'); btn.setAttribute('aria-expanded', o?'true':'false'); }; }
      var tb=document.getElementById('subThemeBtn');
      if(tb){ tb.onclick=function(){ var c=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'; document.documentElement.setAttribute('data-theme',c); try{localStorage.setItem('cf_theme',c);localStorage.setItem('cf-theme',c);}catch(e){} }; }
    })();
  </script>
</body>
</html>`;
}

export async function generateSitemapXml(env: Env): Promise<string> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  const [srvs, subs] = await Promise.all([
    env.DB.prepare('SELECT id, slug, hero_img, updated_at FROM services WHERE is_published = 1 ORDER BY sort_order ASC').all<{ id: number; slug: string; hero_img: string; updated_at: string }>(),
    env.DB.prepare('SELECT s.slug AS srv_slug, sub.slug, sub.updated_at FROM subcategories sub JOIN services s ON s.id = sub.service_id WHERE s.is_published = 1 AND sub.is_published = 1 ORDER BY s.sort_order, sub.sort_order').all<{ srv_slug: string; slug: string; updated_at: string }>()
  ]);

  const today = new Date().toISOString().slice(0, 10);
  const spaPaths = ['/', '/services', '/works', '/packages', '/about', '/blogs', '/careers', '/contact', '/verify'];
  const urls: string[] = spaPaths.map((p) =>
    `  <url>\n    <loc>${siteUrl}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.9'}</priority>\n  </url>`
  );

  for (const sub of subs.results || []) {
    const mod = (sub.updated_at || today).slice(0, 10);
    urls.push(`  <url>\n    <loc>${siteUrl}/services/${sub.srv_slug}/${sub.slug}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }

  urls.push(
    `  <url>\n    <loc>${siteUrl}/privacy-policy</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.5</priority>\n  </url>`,
    `  <url>\n    <loc>${siteUrl}/terms-and-conditions</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.5</priority>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

export function generateRobotsTxt(env: Env): string {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  const ownerPath = env.OWNER_PORTAL_PATH || '/cf-studio-owner-7x9k';
  const teamPath = env.TEAM_PORTAL_PATH || '/cf-studio-team-4m2p';
  return `User-agent: *\nAllow: /\nDisallow: ${ownerPath}\nDisallow: ${teamPath}\nDisallow: /api/\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

function sanitizeLegalHtml(raw: string): string {
  return String(raw || '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

export async function renderLegalPageHtml(env: Env, kind: 'privacy' | 'terms', isPreview = false): Promise<string> {
  const siteUrl = env.SITE_URL.replace(/\/$ /, '').replace(/\/$/, '');
  const isPrivacy = kind === 'privacy';
  const docSlug = isPrivacy ? 'privacy-policy' : 'terms-and-conditions';

  let docRow: { title: string; heading: string; body_html: string; updated_at: string } | null = null;
  let firstSrvSlug = '';
  try {
    const [dRes, sRes] = await Promise.all([
      env.DB.prepare('SELECT title, heading, body_html, updated_at FROM legal_docs WHERE slug = ?').bind(docSlug).first<{ title: string; heading: string; body_html: string; updated_at: string }>(),
      env.DB.prepare('SELECT slug FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC LIMIT 1').first<{ slug: string }>()
    ]);
    docRow = dRes || null;
    firstSrvSlug = sRes?.slug || '';
  } catch {}

  const title = docRow?.title || (isPrivacy ? 'Privacy Policy | CINE FRAME MEDIA' : 'Terms & Conditions | CINE FRAME MEDIA');
  const heading = docRow?.heading || (isPrivacy ? 'Privacy Policy' : 'Terms & Conditions');
  const desc = isPrivacy
    ? 'How CINE FRAME MEDIA collects, protects, and processes client enquiry and analytics data across Mumbai, Ratnagiri, India, and global clients.'
    : 'Terms and conditions governing creative production, digital marketing, software development, and analytics engagements with CINE FRAME MEDIA.';
  const canonical = `${siteUrl}/${docSlug}`;
  const ogImg = `${siteUrl}/assets/og-preview.webp`;
  const servicesHref = firstSrvSlug ? `/services/${escHtml(firstSrvSlug)}` : '/#services';

  const fallbackBody = isPrivacy
    ? `<p>Effective Date: December 2026 &middot; Applicable to clients in Mumbai, Ratnagiri, Maharashtra, across India, and worldwide.</p>
      <h2>1. Information We Collect</h2>
      <p>When you submit an enquiry, career application, or newsletter request on <strong>cineframemedia.in</strong>, we collect only the details you voluntarily provide: your full name, optional email address, phone/WhatsApp number, company or brand name, project requirements, and optional resume attachments.</p>
      <h2>2. How We Use Your Data</h2>
      <p>We use your information strictly to respond to your enquiry, prepare project proposals, deliver contracted creative or technical services, and send service-related communications. We never sell, rent, or trade your personal data to third-party brokers.</p>
      <h2>3. Cookies &amp; Consent (DPDP Act &amp; GDPR)</h2>
      <p>We use strictly necessary storage (such as theme preference and cookie consent choice) and essential security cookies for authenticated Studio Portal sessions. You may choose <em>Accept</em> or <em>Essential Only</em> via our Cookie Consent banner at any time.</p>
      <h2>4. Data Security &amp; Retention</h2>
      <p>All traffic is encrypted over HTTPS (TLS). Enquiries and project files are stored securely on Cloudflare D1 and R2 infrastructure with role-based access control. You may request access, correction, or deletion of your personal data by emailing <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a>.</p>`
    : `<p>Effective Date: December 2026 &middot; CINE FRAME MEDIA (Mumbai &amp; Ratnagiri, Maharashtra, India).</p>
      <h2>1. Scope of Services</h2>
      <p>CINE FRAME MEDIA provides Graphic Design &amp; Brand Identity, Photography &amp; Videography, Digital Marketing &amp; Advertising, Web/Application/AI Development, and Data Analytics &amp; Business Intelligence services under mutually agreed written proposals or statements of work.</p>
      <h2>2. Proposals, Payments &amp; Timelines</h2>
      <p>Project timelines begin upon receipt of the agreed advance milestone and complete client inputs (brand assets, product samples, or data access). Package pricing listed on our website is indicative and subject to custom scope confirmation.</p>
      <h2>3. Intellectual Property</h2>
      <p>Upon full and final payment, final approved deliverables transfer to the client as specified in the project agreement. CINE FRAME MEDIA retains the right to showcase completed work in our portfolio unless a written NDA specifies otherwise.</p>
      <h2>4. Governing Law &amp; Contact</h2>
      <p>These terms are governed by the laws of India, with jurisdiction in Maharashtra. For questions, contact <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a> or call <a href="tel:+919322018434">+91 93220 18434</a>.</p>`;

  const bodyHtml = docRow?.body_html ? sanitizeLegalHtml(docRow.body_html) : fallbackBody;

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}"/>
  <meta name="robots" content="${isPreview ? 'noindex, nofollow' : 'index, follow'}"/>
  <link rel="canonical" href="${escHtml(canonical)}"/>
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="${escHtml(canonical)}"/>
  <meta property="og:title" content="${escHtml(title)}"/>
  <meta property="og:description" content="${escHtml(desc)}"/>
  <meta property="og:image" content="${escHtml(ogImg)}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <link rel="icon" type="image/png" href="/assets/favicon.png"/>
  <link rel="stylesheet" href="/assets/css/service-page.css"/>
  <script nonce="__CF_CSP_NONCE__">try{var t=localStorage.getItem('cf_theme')||localStorage.getItem('cf-theme')||'light';document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}</script>
  <style>
    .legal-topbar{max-width:860px;margin:0 auto;padding:20px 24px 0;display:flex;align-items:center;justify-content:space-between;gap:12px}
    .legal-wrap{max-width:860px;margin:0 auto;padding:24px 24px 64px}
    .legal-card{background:var(--bg-surface,#fff);border:1px solid var(--line,rgba(22,22,24,0.1));border-radius:20px;padding:clamp(24px,4vw,44px);box-shadow:0 16px 40px rgba(0,0,0,0.06)}
    .legal-card h1{font-family:'Playfair Display',Georgia,serif;font-size:clamp(28px,4vw,42px);margin:8px 0 14px}
    .legal-card h2{font-size:19px;margin:26px 0 8px;color:var(--ink-900,#161618)}
    .legal-card p,.legal-card li{color:var(--ink-600,#4A4741);line-height:1.72;font-size:15px;margin:0 0 12px}
    .legal-card a{color:#B87209;font-weight:600}
  </style>
</head>
<body>
  <div class="legal-topbar">
    <a class="brand-logo" href="/" aria-label="CINE FRAME MEDIA Home">
      <img src="/assets/logo.webp" alt="CINE FRAME MEDIA" width="150" height="40" style="height:38px;width:auto;display:block;object-fit:contain;"/>
    </a>
    <div style="display:flex;align-items:center;gap:10px;">
      <button type="button" class="standalone-theme-btn" id="legalThemeBtn" aria-label="Switch Theme">&#9788;</button>
      <a class="btn-primary" href="/" style="padding:10px 18px;font-size:13px;text-decoration:none;">&larr; Back to Website</a>
    </div>
  </div>
  <main class="legal-wrap">
    <article class="legal-card">
      <span class="kicker">CINE FRAME MEDIA · LEGAL</span>
      <h1>${escHtml(heading)}</h1>
      ${bodyHtml}
      <div style="margin-top:28px;padding-top:20px;border-top:1px solid var(--line,rgba(22,22,24,0.1));display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <a class="btn-primary" href="/" style="text-decoration:none;">&larr; Back to Website</a>
        <a class="btn-outline" href="${isPrivacy ? '/terms-and-conditions' : '/privacy-policy'}" style="text-decoration:none;">${isPrivacy ? 'Read Terms &amp; Conditions' : 'Read Privacy Policy'} &rarr;</a>
      </div>
    </article>
  </main>
  <script nonce="__CF_CSP_NONCE__">
    (function(){
      var tb=document.getElementById('legalThemeBtn');
      if(tb){ tb.onclick=function(){ var c=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'; document.documentElement.setAttribute('data-theme',c); try{localStorage.setItem('cf_theme',c);localStorage.setItem('cf-theme',c);}catch(e){} }; }
    })();
  </script>
</body>
</html>`;
}

export async function renderVerifyPageHtml(env: Env, rawCode?: string): Promise<{ html: string; status: number }> {
  const siteUrl = env.SITE_URL.replace(/\/$/, '');
  const certCode = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
  let cert: Record<string, string> | null = null;
  let searched = Boolean(certCode);

  if (certCode) {
    try {
      cert = await env.DB.prepare(
        `SELECT cert_code, recipient_name, role_or_work, department, work_type, start_date, end_date, issued_at, description, issuer_name, status
         FROM certificates WHERE UPPER(cert_code) = ? LIMIT 1`
      ).bind(certCode).first<Record<string, string>>();
    } catch {
      cert = null;
    }
  }

  const isValid = Boolean(cert && cert.status === 'valid');
  const title = cert
    ? `Certificate ${escHtml(cert.cert_code)} — ${escHtml(cert.recipient_name)} | CINE FRAME MEDIA`
    : 'Certificate Verification | CINE FRAME MEDIA';
  const canonical = certCode ? `${siteUrl}/verify/${encodeURIComponent(certCode)}` : `${siteUrl}/verify`;

  const statusCard = cert
    ? `<div class="verify-result ${isValid ? 'is-valid' : 'is-revoked'}" role="status">
        <div class="verify-badge">${isValid ? '✓ Verified Authentic Certificate' : '✕ Certificate Revoked'}</div>
        <h2 class="verify-recipient">${escHtml(cert.recipient_name)}</h2>
        <p class="verify-role">${escHtml(cert.role_or_work)}${cert.department ? ' · ' + escHtml(cert.department) : ''}</p>
        <dl class="verify-meta">
          <div><dt>Certificate ID</dt><dd><code>${escHtml(cert.cert_code)}</code></dd></div>
          <div><dt>Engagement Type</dt><dd>${escHtml(cert.work_type || 'Internship')}</dd></div>
          <div><dt>Duration</dt><dd>${cert.start_date || cert.end_date ? escHtml((cert.start_date || '—') + ' to ' + (cert.end_date || '—')) : 'Completed'}</dd></div>
          <div><dt>Issued On</dt><dd>${escHtml(cert.issued_at || '—')}</dd></div>
          <div><dt>Issuing Authority</dt><dd>${escHtml(cert.issuer_name || 'CINE FRAME MEDIA')}</dd></div>
        </dl>
        ${cert.description ? `<p class="verify-desc">${escHtml(cert.description)}</p>` : ''}
      </div>`
    : (searched
      ? `<div class="verify-result is-missing" role="status">
          <div class="verify-badge">! Certificate Not Found</div>
          <p class="verify-desc">No record matched Certificate ID <code>${escHtml(certCode)}</code>. Please verify the code printed on your certificate or contact <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a>.</p>
        </div>`
      : '');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
  <meta name="description" content="Verify official internship, freelance, project, and employment completion certificates issued by CINE FRAME MEDIA."/>
  <meta name="robots" content="${certCode ? 'noindex, follow' : 'index, follow'}"/>
  <link rel="canonical" href="${escHtml(canonical)}"/>
  <link rel="icon" type="image/png" href="/assets/favicon.png"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="/assets/css/service-page.css"/>
  <script nonce="__CF_CSP_NONCE__">try{var t=localStorage.getItem('cf_theme')||localStorage.getItem('cf-theme')||'light';document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}</script>
  <style>
    .verify-topbar{max-width:820px;margin:0 auto;padding:22px 24px 0;display:flex;align-items:center;justify-content:space-between;gap:12px}
    .verify-wrap{max-width:820px;margin:0 auto;padding:24px 24px 64px}
    .verify-card{background:var(--bg-surface,#fff);border:1px solid var(--line,rgba(22,22,24,0.1));border-radius:22px;padding:clamp(24px,4vw,44px);box-shadow:0 18px 44px rgba(0,0,0,0.06)}
    .verify-eyebrow{font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#9A5800;font-weight:700}
    [data-theme="dark"] .verify-eyebrow{color:#F3A91C}
    .verify-card h1{font-family:'Playfair Display',Georgia,serif;font-size:clamp(28px,4vw,40px);margin:8px 0 10px}
    .verify-sub{color:var(--text-muted,#5A5751);font-size:15px;line-height:1.6;margin:0 0 22px}
    .verify-form{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:24px}
    .verify-form input{flex:1;min-width:220px;padding:13px 16px;border-radius:12px;border:1px solid var(--line,rgba(22,22,24,0.16));background:var(--bg-page,#FAF8F3);color:inherit;font-size:15px;font-weight:600;text-transform:uppercase}
    .verify-form button{padding:13px 24px;border-radius:12px;border:0;background:#F3A91C;color:#161618;font-weight:700;font-size:14px;cursor:pointer}
    .verify-result{border-radius:16px;padding:24px;border:1px solid var(--line,rgba(22,22,24,0.12));background:var(--bg-page,#FAF8F3)}
    .verify-result.is-valid{border-color:#15803d;background:rgba(22,163,74,0.07)}
    .verify-result.is-revoked,.verify-result.is-missing{border-color:#b91c1c;background:rgba(185,28,28,0.07)}
    .verify-badge{display:inline-block;padding:6px 14px;border-radius:999px;font-size:12.5px;font-weight:700;margin-bottom:14px;background:#161618;color:#fff}
    .verify-result.is-valid .verify-badge{background:#15803d;color:#fff}
    .verify-result.is-revoked .verify-badge,.verify-result.is-missing .verify-badge{background:#b91c1c;color:#fff}
    .verify-recipient{font-family:'Playfair Display',Georgia,serif;font-size:clamp(22px,3vw,30px);margin:0 0 6px}
    .verify-role{font-weight:600;color:var(--text-muted,#4B4842);margin:0 0 18px}
    .verify-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:0 0 16px}
    .verify-meta dt{font-size:11.5px;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-muted,#6B6760);margin-bottom:4px}
    .verify-meta dd{margin:0;font-weight:600;font-size:14.5px}
    .verify-desc{margin:0;line-height:1.65;font-size:14.5px}
  </style>
</head>
<body>
  <header class="verify-topbar">
    <a class="brand-logo" href="/" aria-label="CINE FRAME MEDIA Home">
      <img src="/assets/logo.webp" alt="CINE FRAME MEDIA" width="150" height="40" style="height:40px;width:auto;display:block;object-fit:contain;"/>
    </a>
    <a class="btn-outline" href="/" style="text-decoration:none;padding:9px 16px;font-size:13px;">&#8592; Back to Home</a>
  </header>
  <main class="verify-wrap">
    <section class="verify-card">
      <div class="verify-eyebrow">Official Credential Registry</div>
      <h1>Verify a Certificate</h1>
      <p class="verify-sub">Enter the Certificate ID printed on an internship, freelance, project, or employment completion certificate issued by CINE FRAME MEDIA.</p>
      <form class="verify-form" id="verifySearchForm" action="/verify" method="get">
        <label for="verifyCodeInput" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">Certificate ID</label>
        <input id="verifyCodeInput" type="text" name="code" value="${escHtml(certCode)}" placeholder="e.g. CFM-2026-A1B2C3" autocomplete="off" required/>
        <button type="submit">Verify Now</button>
      </form>
      ${statusCard}
    </section>
  </main>
  <script nonce="__CF_CSP_NONCE__">
    (function(){
      var f=document.getElementById('verifySearchForm');
      if(f){
        f.addEventListener('submit', function(e){
          e.preventDefault();
          var inp=document.getElementById('verifyCodeInput');
          var code=(inp?inp.value:'').trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');
          if(code){ window.location.href='/verify/'+encodeURIComponent(code); }
        });
      }
    })();
  </script>
</body>
</html>`;
  return { html, status: searched && !cert ? 404 : 200 };
}

export function render500Html(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="robots" content="noindex, nofollow"/>
  <title>Temporary Service Notice | CINE FRAME MEDIA</title>
  <link rel="icon" type="image/png" href="/assets/favicon.png"/>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#0B101C;color:#F7F4EC;font-family:system-ui,-apple-system,sans-serif}
    main{max-width:520px;width:100%;background:#12192A;border:1px solid rgba(255,255,255,0.1);border-radius:22px;padding:36px 28px;text-align:center}
    h1{font-family:Georgia,serif;font-size:30px;margin:0 0 12px}
    p{color:#A5B0C5;line-height:1.6;margin:0 0 22px}
    a{display:inline-block;padding:12px 24px;border-radius:999px;background:#F3A91C;color:#161618;font-weight:700;text-decoration:none}
  </style>
</head>
<body>
  <main>
    <h1>We'll be right back.</h1>
    <p>A temporary issue occurred while loading this page. Please refresh or return to the homepage.</p>
    <a href="/">Return to Homepage</a>
  </main>
</body>
</html>`;
}
