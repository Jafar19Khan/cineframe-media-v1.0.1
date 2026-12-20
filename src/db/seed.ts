import { Env } from '../types';
import { ALL_PERMISSIONS_TRUE, hashPassword, randomHex } from '../services/security';

export const SEED_SETTINGS = {
  brand: {
    name: 'CINE FRAME MEDIA',
    wordmarkMain: 'CINEFRAME',
    wordmarkSub: 'MEDIA',
    tagline: 'A creative media team for brands that want to stand out, grow and create real impact.',
    heroKicker: 'CINE FRAME MEDIA',
    heroHeadline: 'Make your Brand Unforgettable with us.',
    heroSubcopy:
      'Creative, digital and data-driven solutions that help businesses build a stronger presence—from brand identity and film production to websites and BI reporting.'
  },
  contact: {
    email: 'cineframemedia.in@gmail.com',
    phone: '+91 93220 18434',
    whatsappNumber: '919322018434',
    workingHours: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
    instagram: 'https://www.instagram.com/cineframe_media?gwpx=MWkxb2hyazRnMDM2Ng==',
    linkedin: 'https://www.linkedin.com/company/cineframemedia/',
    offices: [
      {
        city: 'Mumbai',
        region: 'Maharashtra',
        country: 'IN',
        postalCode: '400001',
        lat: 19.076,
        lng: 72.8777,
        label: 'Mumbai Studio & Strategy Hub, Maharashtra, India'
      },
      {
        city: 'Ratnagiri',
        region: 'Maharashtra',
        country: 'IN',
        postalCode: '415612',
        lat: 16.9902,
        lng: 73.312,
        label: 'Ratnagiri Creative & Production Office, Maharashtra, India'
      }
    ]
  },
  impactStats: [
    { value: '3+', label: 'Years Experience' },
    { value: '23+', label: 'Global Clients' },
    { value: '168+', label: 'Projects Completed' },
    { value: '49+', label: 'Services Provided' },
    { value: '100%', label: 'Client Satisfaction' }
  ]
};

export const SEED_SERVICES = [
  {
    idx: 0,
    num: '01',
    slug: 'graphic-design',
    title: 'Graphic Design & Brand Identity',
    shortTitle: 'Brand Identity',
    heroTitle: 'Craft Identities That Stand Out',
    heroSub: 'Logos, packaging, and complete visual systems built for instant brand recognition.',
    summary:
      'We build cohesive brand identity systems—from original logomarks and typography rules to tactile retail packaging and campaign creatives—so your business earns trust at first glance.',
    purpose:
      'Establish a cohesive, memorable brand identity that builds immediate recognition and trust across print and digital touchpoints.',
    who: ['D2C & Retail Brands', 'New Startups', 'Cafes & Restaurants', 'Rebranding SMEs', 'Corporate Teams', 'Event Organizers'],
    why: 'Build instant trust with a distinctive logo, cohesive packaging, and ready-to-post social creatives.',
    impact:
      'Complete print & digital brand guidelines, editable vector master files, and unified visual recall across every touchpoint.',
    heroImg: '/assets/portfolio/pf-06.webp',
    theme: { accent: '#DE8E0B', dark: '#BA6D00', hover: '#BA6D00', soft: 'rgba(222, 142, 11, 0.22)', border: 'rgba(222, 142, 11, 0.35)', tint: '#FFFBEB' },
    seoTitle: 'Graphic Design & Brand Identity Agency in Mumbai & Ratnagiri | CINE FRAME MEDIA',
    seoDescription:
      'Custom logo design, brand identity systems, retail packaging dielines, social creatives, and print collateral by CINE FRAME MEDIA in Mumbai and Ratnagiri.',
    subcategories: [
      { num: '01.1', slug: 'logo-brand-marks', name: 'Logo & Brand Marks', forWho: 'For: Startups, founders & rebranding businesses', brief: 'Logo designs, symbols, and monograms engineered for instant recognition across digital and print.', turnaround: '5 – 7 Working Days' },
      { num: '01.2', slug: 'brand-identity-systems', name: 'Brand Identity Systems', forWho: 'For: Brands scaling across multiple channels', brief: 'Complete branding, typography, and colour systems compiled into an actionable brand guide.', turnaround: '7 – 10 Working Days' },
      { num: '01.3', slug: 'social-media-creatives', name: 'Social Media Creatives', forWho: 'For: Instagram, LinkedIn & Facebook campaigns', brief: 'Instagram posts, carousels, and ad creatives built to stop the scroll and drive engagement.', turnaround: '2 – 4 Working Days' },
      { num: '01.4', slug: 'packaging-label-design', name: 'Packaging & Label Design', forWho: 'For: FMCG, D2C, food & retail products', brief: 'Boxes, bottles, labels, and product packaging structured with print-ready dielines.', turnaround: '5 – 8 Working Days' },
      { num: '01.5', slug: 'marketing-print-design', name: 'Marketing & Print Design', forWho: 'For: Events, corporate teams & retail', brief: 'Posters, brochures, banners, and stationery designed for high-impact offline and corporate presence.', turnaround: '3 – 6 Working Days' }
    ]
  },
  {
    idx: 1,
    num: '02',
    slug: 'photography-videography',
    title: 'Photography, Videography & Video Editing',
    shortTitle: 'Photography & Video',
    heroTitle: 'Frame Stories That Captivate',
    heroSub: 'Commercial product shoots, food photography, event films, and high-retention social reels.',
    summary:
      'From product and food shoots to commercial campaigns, event films, and high-retention video editing, we handle direction, production, and post-production.',
    purpose: 'Capture authentic brand stories and high-converting product visuals engineered for modern digital platforms.',
    who: ['E-Commerce Stores', 'Restaurants & Hotels', 'Corporate Teams', 'Wedding Clients', 'D2C Launches', 'Personal Brands'],
    why: 'Showcase products, venues, and stories with crisp commercial visuals and high-retention short-form reels.',
    impact: 'Multi-aspect visual library ready for ads, websites, and reels with stronger 3-second viewer retention.',
    heroImg: '/assets/portfolio/pf-08.webp',
    theme: { accent: '#DC2626', dark: '#991B1B', hover: '#991B1B', soft: 'rgba(220, 38, 38, 0.22)', border: 'rgba(220, 38, 38, 0.35)', tint: '#FEF2F2' },
    seoTitle: 'Commercial Photography, Videography & Reels Production in Mumbai & Ratnagiri | CINE FRAME MEDIA',
    seoDescription:
      'Product photography, food shoots, commercial brand films, wedding cinema, and high-retention Reels editing by CINE FRAME MEDIA across Mumbai and Ratnagiri.',
    subcategories: [
      { num: '02.1', slug: 'product-photography', name: 'Product Photography', forWho: 'For: D2C websites, marketplaces & catalogs', brief: 'Product shoots and advertising photography with controlled studio lighting and colour retouching.', turnaround: '3 – 5 Working Days' },
      { num: '02.2', slug: 'food-beverage-photography', name: 'Food & Beverage Photography', forWho: 'For: Restaurants, cafes & hospitality brands', brief: 'Food, restaurant, and menu shoots styled to showcase plating, texture, and ambience.', turnaround: '2 – 4 Working Days' },
      { num: '02.3', slug: 'commercial-brand-photography', name: 'Commercial & Brand Photography', forWho: 'For: Corporate teams, lifestyle & campaigns', brief: 'Corporate shoots, lifestyle imagery, and brand campaigns that establish real credibility.', turnaround: '4 – 7 Working Days' },
      { num: '02.4', slug: 'event-photography-films', name: 'Event Photography & Films', forWho: 'For: Weddings, launches & corporate events', brief: 'Events, weddings, and corporate coverage preserving every candid moment and milestone.', turnaround: '5 – 10 Working Days' },
      { num: '02.5', slug: 'video-production-editing', name: 'Video Production & Editing', forWho: 'For: Brands, creators & video ads', brief: 'Brand films, commercials, reels, and promotional videos with motion graphics and colour grading.', turnaround: '3 – 6 Working Days' }
    ]
  },
  {
    idx: 2,
    num: '03',
    slug: 'digital-marketing',
    title: 'Digital Marketing & Advertising',
    shortTitle: 'Digital Marketing',
    heroTitle: 'Scale Campaigns That Convert',
    heroSub: 'Meta & Google Ads, SEO, and managed social media engineered for measurable enquiries.',
    summary:
      'We combine scroll-stopping ad creatives with disciplined Meta & Google targeting, SEO, and campaign strategy so every rupee of ad spend drives measurable enquiries.',
    purpose: 'Increase digital visibility, engage qualified audiences, and drive measurable customer enquiries.',
    who: ['Local Businesses', 'D2C E-Commerce', 'Clinics & Institutes', 'Real Estate', 'Service Companies', 'Startups'],
    why: 'Reach verified local and national buyers through targeted Meta & Google campaigns, SEO, and consistent social presence.',
    impact: 'Clear reporting on reach, enquiries, and cost per lead, so every scaling decision is backed by numbers.',
    heroImg: '/assets/portfolio/pf-10.webp',
    theme: { accent: '#059669', dark: '#047857', hover: '#047857', soft: 'rgba(5, 150, 105, 0.22)', border: 'rgba(5, 150, 105, 0.35)', tint: '#ECFDF5' },
    seoTitle: 'Digital Marketing, Meta & Google Ads & SEO Agency in Mumbai & Ratnagiri | CINE FRAME MEDIA',
    seoDescription:
      'Performance Meta and Google Ads, local SEO, social media management, and full-funnel digital campaigns by CINE FRAME MEDIA in Mumbai and Ratnagiri.',
    subcategories: [
      { num: '03.1', slug: 'social-media-management', name: 'Social Media Management', forWho: 'For: Brands building consistent daily presence', brief: 'Managed brand profiles, monthly content calendars, creative publishing, and community growth.', turnaround: 'Monthly Retainer' },
      { num: '03.2', slug: 'meta-advertising', name: 'Meta Advertising', forWho: 'For: Lead generation & D2C conversion campaigns', brief: 'Facebook and Instagram ad campaigns with Pixel & CAPI setup, A/B testing, and retargeting.', turnaround: '3 – 5 Working Days Launch' },
      { num: '03.3', slug: 'google-advertising', name: 'Google Advertising', forWho: 'For: High-intent service & product searches', brief: 'Search, display, and YouTube ads capturing buyers actively searching for your offering.', turnaround: '3 – 5 Working Days Launch' },
      { num: '03.4', slug: 'seo-organic-growth', name: 'SEO & Organic Growth', forWho: 'For: Websites & local businesses', brief: 'Search optimisation and organic visibility built for sustainable, compounding inbound traffic.', turnaround: 'Ongoing Monthly' },
      { num: '03.5', slug: 'digital-campaigns-strategy', name: 'Digital Campaigns & Strategy', forWho: 'For: Product launches & growth-focused brands', brief: 'Campaign planning, content strategy, and promotions aligning every channel to revenue.', turnaround: '5 – 7 Working Days' }
    ]
  },
  {
    idx: 3,
    num: '04',
    slug: 'web-development',
    title: 'Web, Application & AI Development',
    shortTitle: 'Web, App & AI',
    heroTitle: 'Web, Apps & AI Built to Scale',
    heroSub: 'Fast mobile-first websites, e-commerce storefronts, custom web apps, and AI workflow automation.',
    summary:
      'We design and develop modern websites, e-commerce platforms, UI/UX & mobile apps, custom web software, and AI automation systems built for scale.',
    purpose: 'Turn ideas into scalable, user-friendly and business-focused web, mobile, and AI-powered digital solutions.',
    who: ['Startups & SaaS', 'D2C & E-Commerce', 'Corporate & SMEs', 'Clinics & EdTech', 'Retail & Logistics', 'Service Brands'],
    why: 'Launch a fast corporate site or online store, ship mobile apps, automate workflows with AI, or build custom software.',
    impact: 'Higher visitor-to-lead conversion, automated operations that cut manual hours, and a scalable digital product.',
    heroImg: '/assets/portfolio/pf-02.webp',
    theme: { accent: '#F26419', dark: '#D6510B', hover: '#D6510B', soft: 'rgba(242, 100, 25, 0.24)', border: 'rgba(242, 100, 25, 0.35)', tint: '#FFF6F1' },
    seoTitle: 'Web Development, E-Commerce, Mobile Apps & AI Automation in Mumbai & Ratnagiri | CINE FRAME MEDIA',
    seoDescription:
      'Custom websites, D2C e-commerce storefronts, mobile UI/UX apps, MERN web applications, and AI chatbots/automation by CINE FRAME MEDIA.',
    subcategories: [
      { num: '04.1', slug: 'website-design-development', name: 'Website Design & Development', forWho: 'For: Businesses, startups & service brands', brief: 'Corporate and business websites engineered for speed, mobile clarity, and lead conversion.', turnaround: '7 – 14 Working Days' },
      { num: '04.2', slug: 'ecommerce-development', name: 'E-commerce Development', forWho: 'For: D2C brands & retail stores', brief: 'Online stores and shopping platforms with seamless checkout, catalog filtering, and payment gateways.', turnaround: '12 – 21 Working Days' },
      { num: '04.3', slug: 'ui-ux-mobile-applications', name: 'UI/UX & Mobile Applications', forWho: 'For: Consumer apps & digital products', brief: 'App interfaces and user experiences across Android, iOS, and responsive mobile platforms.', turnaround: '14 – 28 Working Days' },
      { num: '04.4', slug: 'web-applications-software', name: 'Web Applications & Software', forWho: 'For: SaaS teams, operations & enterprises', brief: 'Custom platforms, portals, CRM/CMS dashboards, and full-stack software built for scale.', turnaround: 'Custom Milestone' },
      { num: '04.5', slug: 'ai-solutions-automation', name: 'AI Solutions & Automation', forWho: 'For: Growth teams & operations-heavy SMEs', brief: 'AI chatbots, third-party integrations, and workflow automation cutting repetitive manual work.', turnaround: '5 – 12 Working Days' }
    ]
  },
  {
    idx: 4,
    num: '05',
    slug: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    shortTitle: 'Data Analytics',
    heroTitle: 'Turn Raw Data Into Clear Decisions',
    heroSub: 'Live Power BI dashboards, SQL data models, and automated MIS reporting for founders.',
    summary:
      'We transform scattered POS, ERP, CRM, and spreadsheet exports into live Power BI dashboards, SQL visuals, and MIS reports so founders can scale profitably.',
    purpose: 'Eliminate spreadsheet guesswork with live visual dashboards and reliable business intelligence.',
    who: ['Multi-Store Retail', 'E-Commerce Sellers', 'Operations & Supply Chain', 'Growing SMEs', 'Finance & Sales', 'Founders'],
    why: 'Replace manual Excel copy-pasting with auto-refreshing sales, margin, and KPI dashboards on desktop and mobile.',
    impact: 'Zero spreadsheet guesswork, faster leadership decisions, clear SKU margin visibility, and hours saved weekly.',
    heroImg: '/assets/portfolio/pf-13.webp',
    theme: { accent: '#2563EB', dark: '#1D4ED8', hover: '#1D4ED8', soft: 'rgba(37, 99, 235, 0.22)', border: 'rgba(37, 99, 235, 0.35)', tint: '#EFF6FF' },
    seoTitle: 'Power BI Dashboards, SQL & Data Analytics Consulting in Mumbai & Ratnagiri | CINE FRAME MEDIA',
    seoDescription:
      'Power BI executive dashboards, automated Excel MIS reporting, SQL data modeling, and sales & margin analytics by CINE FRAME MEDIA.',
    subcategories: [
      { num: '05.1', slug: 'power-bi-dashboards', name: 'Power BI Dashboards', forWho: 'For: Founders & leadership tracking live KPIs', brief: 'Interactive dashboard designs monitoring revenue, margins, inventory turnover, and regional growth.', turnaround: '5 – 10 Working Days' },
      { num: '05.2', slug: 'excel-mis-reporting', name: 'Excel & MIS Reporting', forWho: 'For: Finance, operations & management teams', brief: 'Excel reports and management systems replacing repetitive manual spreadsheet work.', turnaround: '3 – 6 Working Days' },
      { num: '05.3', slug: 'sql-data-visualisation', name: 'SQL & Data Visualisation', forWho: 'For: Teams with multi-table ERP or CRM data', brief: 'Data queries, charts, and visual reports uniting sales, inventory, and marketing databases.', turnaround: '5 – 8 Working Days' },
      { num: '05.4', slug: 'sales-revenue-analytics', name: 'Sales & Revenue Analytics', forWho: 'For: D2C, retail & B2B sales leaders', brief: 'Sales, revenue, and financial insights revealing high-margin SKUs and channel ROI.', turnaround: '4 – 7 Working Days' },
      { num: '05.5', slug: 'business-intelligence-kpi-reports', name: 'Business Intelligence & KPI Reports', forWho: 'For: Growing companies scaling with data', brief: 'Business performance and KPI dashboards aligning every team around measurable targets.', turnaround: '5 – 10 Working Days' }
    ]
  }
];

export const SEED_PORTFOLIO = [
  { srvIdx: 0, cat: 'Logo & Brand Marks', title: 'AAROH Interiors — Gold Foil Monogram', img: '/assets/portfolio/pf-05.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Brand Identity Systems', title: 'Broken Form — Editorial Identity System', img: '/assets/portfolio/pf-14.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Social Media Creatives', title: 'IELTS Zone — Admissions Open', img: '/assets/portfolio/pf-16.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Social Media Creatives', title: 'Hauser — Step Into a World of Creativity', img: '/assets/portfolio/pf-22.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Social Media Creatives', title: 'Creative Block — Watchlist', img: '/assets/portfolio/pf-19.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Social Media Creatives', title: 'Still in Progress 02/26', img: '/assets/portfolio/pf-20.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Social Media Creatives', title: 'Level Up — ACCA Session Creative', img: '/assets/portfolio/pf-23.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Packaging & Label Design', title: 'Media Crimson — Retail Packaging Suite', img: '/assets/portfolio/pf-18.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Marketing & Print Design', title: 'I’m a Designer — Poster', img: '/assets/portfolio/pf-17.webp', kind: 'client' },
  { srvIdx: 0, cat: 'Marketing & Print Design', title: 'Animeal — Brand Stationery & Collateral', img: '/assets/portfolio/pf-15.webp', kind: 'client' },
  { srvIdx: 1, cat: 'Product Photography', title: 'Cinema Prime Rig — Commercial Hardware Shoot', img: '/assets/portfolio/pf-07.webp', kind: 'client' },
  { srvIdx: 1, cat: 'Food & Beverage Photography', title: 'Artisanal Culinary & Menu Shoot', img: '/assets/wall/wall-12.webp', kind: 'client' },
  { srvIdx: 1, cat: 'Commercial & Brand Photography', title: '4K Brand Film & Commercial Campaign', img: '/assets/portfolio/pf-08.webp', kind: 'client' },
  { srvIdx: 1, cat: 'Event Photography & Films', title: 'CineFrame Weddings — Film Banner', img: '/assets/portfolio/pf-21.webp', kind: 'client' },
  { srvIdx: 1, cat: 'Video Production & Editing', title: 'Product Launch Reel — Vertical Edit', img: '/assets/reels/reel-01.webp', kind: 'client' },
  { srvIdx: 2, cat: 'Social Media Management', title: 'Growth Command — Managed Brand Grid', img: '/assets/portfolio/pf-10.webp', kind: 'client' },
  { srvIdx: 2, cat: 'Meta Advertising', title: 'VERICA Apparel — Paid Social Campaign', img: '/assets/portfolio/pf-09.webp', kind: 'client' },
  { srvIdx: 2, cat: 'Google Advertising', title: 'Search & YouTube Conversion Funnel', img: '/assets/wall/wall-15.webp', kind: 'concept' },
  { srvIdx: 2, cat: 'SEO & Organic Growth', title: 'Organic Visibility & Search Growth Audit', img: '/assets/wall/wall-16.webp', kind: 'concept' },
  { srvIdx: 2, cat: 'Digital Campaigns & Strategy', title: 'Full-Funnel Launch Campaign Strategy', img: '/assets/wall/wall-17.webp', kind: 'concept' },
  { srvIdx: 3, cat: 'Website Design & Development', title: 'Trekora — Expedition & Travel Platform', img: '/assets/portfolio/pf-11.webp', kind: 'client' },
  { srvIdx: 3, cat: 'E-commerce Development', title: 'Custom Full-Stack D2C Storefront', img: '/assets/portfolio/pf-24.webp', kind: 'client' },
  { srvIdx: 3, cat: 'UI/UX & Mobile Applications', title: 'Responsive Mobile & UI/UX Experience', img: '/assets/wall/wall-20.webp', kind: 'concept' },
  { srvIdx: 3, cat: 'Web Applications & Software', title: 'Web3 & SaaS Product Interface', img: '/assets/wall/wall-19.webp', kind: 'concept' },
  { srvIdx: 3, cat: 'AI Solutions & Automation', title: 'AI Chatbot & Workflow Automation Suite', img: '/assets/portfolio/pf-02.webp', kind: 'concept' },
  { srvIdx: 4, cat: 'Power BI Dashboards', title: 'Executive Revenue & SKU Margin Suite', img: '/assets/portfolio/pf-12.webp', kind: 'client' },
  { srvIdx: 4, cat: 'Excel & MIS Reporting', title: 'Automated MIS & Excel Management System', img: '/assets/wall/wall-25.webp', kind: 'concept' },
  { srvIdx: 4, cat: 'SQL & Data Visualisation', title: 'Unified Sales & Inventory SQL Command', img: '/assets/portfolio/pf-13.webp', kind: 'client' },
  { srvIdx: 4, cat: 'Sales & Revenue Analytics', title: 'Channel Margin & Revenue Insights', img: '/assets/wall/wall-26.webp', kind: 'concept' },
  { srvIdx: 4, cat: 'Business Intelligence & KPI Reports', title: 'Executive KPI Performance Scorecard', img: '/assets/wall/wall-27.webp', kind: 'concept' }
];

export const SEED_TEAM = [
  { groupName: 'Founders & Main Leadership', initials: 'JK', name: 'Jafarali Khan', roleTitle: 'Founder & Head of Operations', skills: 'Operations & Delivery · Client Success · Business Management · Team Coordination' },
  { groupName: 'Founders & Main Leadership', initials: 'AP', name: 'Abhishek Pandit', roleTitle: 'Co-Founder & Head of Marketing & Growth', skills: 'Digital Strategy · Paid Advertising · SEO · Social Media · Business Growth' },
  { groupName: 'Core Leadership', initials: 'SK', name: 'Shafiuddin Khan', roleTitle: 'Head of Business Strategy & Management', skills: 'Business Strategy · Creative Direction · Client Relations · Strategic Planning' },
  { groupName: 'Core Leadership', initials: 'SH', name: 'Shoaib Khan', roleTitle: 'Head of Technology & Engineering', skills: 'Technical Architecture · Product Strategy · Quality Assurance · Technology Leadership' },
  { groupName: 'Technology & Engineering Team', initials: 'AI', name: 'Aisha', roleTitle: 'Website & E-commerce Developer', skills: 'Websites · Shopify · UI/UX · Conversion' },
  { groupName: 'Technology & Engineering Team', initials: 'UM', name: 'Umaima', roleTitle: 'App & AI Automation Developer', skills: 'Applications · AI Workflows · Automation · Chatbots' },
  { groupName: 'Technology & Engineering Team', initials: 'HS', name: 'Haseem', roleTitle: 'Full-Stack MERN Developer', skills: 'MERN Stack · APIs · Dashboards · CRM' },
  { groupName: 'Creative & Production Team', initials: 'SM', name: 'Samuel', roleTitle: 'Brand Identity & Packaging Designer', skills: 'Branding · Packaging · Logo Design · Visual Systems' },
  { groupName: 'Creative & Production Team', initials: 'FT', name: 'Fatima', roleTitle: 'Graphic & Marketing Designer', skills: 'Social Media Design · Posters · Reels · Ad Creatives' },
  { groupName: 'Creative & Production Team', initials: 'AY', name: 'Ayush', roleTitle: 'Lead Cinematographer & Visual Producer', skills: 'Film Production · Visual Storytelling · Camera · Lighting' },
  { groupName: 'Creative & Production Team', initials: 'JT', name: 'Jatin', roleTitle: 'Lead Video Editor & Post-Production Specialist', skills: 'Video Editing · Motion Graphics · Colour Grading · Sound' },
  { groupName: 'Data & Business Intelligence Team', initials: 'SL', name: 'Salim', roleTitle: 'Business & Marketing Data Analyst', skills: 'Business Analysis · Marketing Data · Reports · Insights' },
  { groupName: 'Data & Business Intelligence Team', initials: 'FZ', name: 'Faizan', roleTitle: 'Data Analytics & Power BI Specialist', skills: 'Power BI · Dashboards · Excel · Reporting' }
];


async function ensureWallAndLegalSeeded(env: Env, now: string): Promise<void> {
  try {
    const wallCount = await env.DB.prepare('SELECT COUNT(*) AS c FROM wall_items').first<{ c: number }>();
    if ((wallCount?.c ?? 0) === 0) {
      const defaults = [
        { title: 'AAROH Luxury Identity', category: 'Branding', img: '/assets/wall/wall-01.webp' },
        { title: 'Editorial Product Keyframe', category: 'Photography', img: '/assets/wall/wall-02.webp' },
        { title: 'Commercial Film Grade', category: 'Video', img: '/assets/wall/wall-03.webp' },
        { title: 'D2C Packaging System', category: 'Branding', img: '/assets/wall/wall-04.webp' },
        { title: 'Performance Ad Creative', category: 'Marketing', img: '/assets/wall/wall-05.webp' },
        { title: 'SaaS Dashboard UI', category: 'Web & AI', img: '/assets/wall/wall-06.webp' },
        { title: 'Power BI Revenue Pulse', category: 'Data BI', img: '/assets/wall/wall-07.webp' },
        { title: 'Studio Portrait Lighting', category: 'Photography', img: '/assets/wall/wall-08.webp' },
        { title: 'Retail Launch Reel', category: 'Video', img: '/assets/wall/wall-09.webp' },
        { title: 'Typography & Grid System', category: 'Branding', img: '/assets/wall/wall-10.webp' },
        { title: 'AI Lead Funnel Interface', category: 'Web & AI', img: '/assets/wall/wall-11.webp' },
        { title: 'Executive KPI Suite', category: 'Data BI', img: '/assets/wall/wall-12.webp' }
      ];
      for (let i = 0; i < defaults.length; i++) {
        const w = defaults[i];
        await env.DB.prepare(
          `INSERT INTO wall_items (title, category, img_url, alt_text, sort_order, is_published, created_at)
           VALUES (?, ?, ?, ?, ?, 1, ?)`
        ).bind(w.title, w.category, w.img, `${w.title} — CINE FRAME MEDIA`, i, now).run();
      }
    }
  } catch {}

  try {
    const priv = await env.DB.prepare("SELECT slug FROM legal_docs WHERE slug = 'privacy-policy'").first();
    if (!priv) {
      await env.DB.prepare(
        `INSERT INTO legal_docs (slug, title, heading, body_html, updated_at) VALUES (?, ?, ?, ?, ?)`
      ).bind(
        'privacy-policy',
        'Privacy Policy | CINE FRAME MEDIA',
        'Privacy Policy',
        `<h2>1. Information We Collect</h2><p>When you submit an enquiry, career application, or newsletter request on <strong>cineframemedia.in</strong>, we collect only the details you voluntarily provide: your full name, optional email address, phone/WhatsApp number, company or brand name, project requirements, and optional resume attachments.</p><h2>2. How We Use Your Data</h2><p>We use your information strictly to respond to your enquiry, prepare project proposals, deliver contracted creative or technical services, and send service-related communications. We never sell, rent, or trade your personal data to third-party brokers.</p><h2>3. Cookies & Consent (DPDP Act & GDPR)</h2><p>We use strictly necessary storage (such as theme preference and cookie consent choice) and essential security cookies for authenticated Studio Portal sessions. We do not use invasive third-party advertising trackers.</p><h2>4. Data Security & Retention</h2><p>All submissions are transmitted over HTTPS/TLS and stored in encrypted Cloudflare D1 and R2 storage. Private attachments (resumes and deliverables) are never publicly exposed without authenticated authorization.</p><h2>5. Your Rights & Contact</h2><p>Under India's Digital Personal Data Protection (DPDP) Act and applicable global privacy laws, you may request access, correction, or deletion of your data at any time by emailing <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a>.</p>`,
        now
      ).run();
    }
    const terms = await env.DB.prepare("SELECT slug FROM legal_docs WHERE slug = 'terms-and-conditions'").first();
    if (!terms) {
      await env.DB.prepare(
        `INSERT INTO legal_docs (slug, title, heading, body_html, updated_at) VALUES (?, ?, ?, ?, ?)`
      ).bind(
        'terms-and-conditions',
        'Terms & Conditions | CINE FRAME MEDIA',
        'Terms & Conditions',
        `<h2>1. Scope of Services</h2><p>CINE FRAME MEDIA provides Graphic Design &amp; Brand Identity, Photography &amp; Videography, Digital Marketing, Web, App &amp; AI Development, and Data Analytics services across Mumbai, Ratnagiri, India, and worldwide. Specific deliverables, timelines, and revision rounds are governed by each approved project proposal.</p><h2>2. Proposals, Pricing & Payments</h2><p>Published starting prices serve as baseline guidance. Final project fees are confirmed in writing prior to kickoff. Work commences upon receipt of the agreed advance milestone.</p><h2>3. Intellectual Property</h2><p>Upon full and final payment, agreed final deliverables transfer to the client as specified in the project agreement. CINE FRAME MEDIA retains the right to showcase completed non-NDA work in its studio portfolio.</p><h2>4. Client Responsibilities</h2><p>Clients agree to provide timely feedback, accurate brand assets, and required approvals to maintain agreed delivery timelines.</p><h2>5. Governing Law & Contact</h2><p>These terms are governed by the laws of India, with jurisdiction in Maharashtra. For contract or compliance questions, contact <a href="mailto:cineframemedia.in@gmail.com">cineframemedia.in@gmail.com</a>.</p>`,
        now
      ).run();
    }
  } catch {}
}


async function ensureExpandedSiteSettings(env: Env, now: string): Promise<void> {
  const defaults: Record<string, unknown> = {
    hero: {
      eyebrow: 'CINE FRAME MEDIA',
      headlineLine1: 'Make your Brand',
      headlineAccent: 'Unforgettable',
      headlineLine3: 'with us.',
      subtitle: 'Creative, digital and data-driven solutions that help businesses build a stronger presence—from brand identity and film production to websites and BI reporting.',
      primaryCtaLabel: 'Explore Our Work',
      secondaryCtaLabel: 'Start a Project'
    },
    about: {
      eyebrow: 'About Studio',
      heading: 'A Creative & Technical Partner Built for Growth',
      description: 'We combine brand storytelling, commercial production, performance marketing, full-stack web & AI engineering, and executive BI dashboards under one roof.',
      approachHeading: 'Our Approach',
      approachCopy: 'Every project starts with business clarity—aligning visual craft, distribution, and measurable conversion outcomes.'
    },
    page_headers: {
      servicesEyebrow: 'OUR FIVE DISCIPLINES',
      servicesTitle: 'Creative, Digital & Data Solutions Built to Scale',
      servicesSub: 'Explore our five core services—click View Details on any card for full deliverables and scope.',
      worksEyebrow: 'SELECTED CLIENT WORK',
      worksTitle: 'Our Works & Case Studies',
      packagesEyebrow: 'Pricing & Packages',
      packagesTitle: 'Transparent Tiers & Custom Agency Quotations',
      packagesSub: 'Click any plan below to jump directly to the pre-filled enquiry form or connect with us on WhatsApp.',
      aboutEyebrow: 'About CineFrame Media',
      aboutTitle: 'Creative Craft Meets Digital & Data Execution',
      blogsEyebrow: 'Insights & Guides',
      blogsTitle: 'Creative, Marketing & Analytics Playbooks',
      careersEyebrow: 'Join Our Studio',
      careersTitle: 'Build With CineFrame Media',
      contactEyebrow: 'Start a Project',
      contactTitle: 'Let’s Build Something Unforgettable'
    },
    footer: {
      ctaHeading: 'Grow Your Brand with Creative Media & Marketing.',
      ctaButtonLabel: 'Start a Project',
      bio: 'A creative media team for brands that want to stand out, grow and create real impact.',
      newsletterTitle: 'Stay in the Loop',
      newsletterCopy: 'Get project updates, creative insights and more.',
      copyrightText: '© 2026 CINEFRAME MEDIA. All Rights Reserved.'
    }
  };
  for (const [k, v] of Object.entries(defaults)) {
    try {
      await env.DB.prepare(
        'INSERT OR IGNORE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)'
      ).bind(k, JSON.stringify(v), now).run();
    } catch {}
  }
}

export async function runSeed(env: Env): Promise<{ seeded: boolean; ownerCreated: boolean }> {
  const now = new Date().toISOString();

  // Check if already seeded
  const existingPublish = await env.DB.prepare('SELECT id FROM publish_state WHERE id = 1').first();
  let ownerCreated = false;

  // Create Owner account ONLY if no owner exists yet (or upgrade placeholder fallback when bootstrap env is configured)
  const existingOwner = await env.DB.prepare('SELECT id, email FROM users WHERE is_owner = 1').first<{ id: string; email: string }>();
  const configuredEmail = (env.ADMIN_BOOTSTRAP_EMAIL || env.SEED_OWNER_EMAIL || '').trim().toLowerCase();
  const configuredPassCheck = (env.ADMIN_BOOTSTRAP_PASSWORD || env.SEED_OWNER_PASSWORD || '').trim();
  if (existingOwner && existingOwner.email === 'owner@cineframemedia.in' && configuredEmail && configuredEmail !== 'owner@cineframemedia.in' && configuredPassCheck) {
    const pwHash = await hashPassword(configuredPassCheck);
    await env.DB.prepare('UPDATE users SET email = ?, password_hash = ?, is_active = 1 WHERE id = ?')
      .bind(configuredEmail, pwHash, existingOwner.id).run();
    ownerCreated = true;
  } else if (!existingOwner) {
    const ownerEmail = (env.ADMIN_BOOTSTRAP_EMAIL || env.SEED_OWNER_EMAIL || 'owner@cineframemedia.in').trim().toLowerCase();
    const configuredPass = (env.ADMIN_BOOTSTRAP_PASSWORD || env.SEED_OWNER_PASSWORD || '').trim();
    const isLocalEnv = (env.SITE_URL || '').includes('localhost') || (env.SITE_URL || '').includes('127.0.0.1');
    const ownerPass = configuredPass || (isLocalEnv ? randomHex(12) : '');
    if (ownerPass) {
      // Never log generated or configured credentials
      const ownerName = env.SEED_OWNER_NAME || 'Jafarali Khan';
      const pwHash = await hashPassword(ownerPass);
      try {
        await env.DB.prepare(
          `INSERT INTO users (id, email, name, role, is_owner, password_hash, totp_enabled, is_active, permissions_json, created_at)
           VALUES (?, ?, ?, 'Founder', 1, ?, 0, 1, ?, ?)`
        ).bind(randomHex(12), ownerEmail, ownerName, pwHash, JSON.stringify(ALL_PERMISSIONS_TRUE), now).run();
      } catch {
        await env.DB.prepare(
          `INSERT INTO users (id, email, name, role, is_owner, password_hash, totp_enabled, is_active, created_at)
           VALUES (?, ?, ?, 'Founder', 1, ?, 0, 1, ?)`
        ).bind(randomHex(12), ownerEmail, ownerName, pwHash, now).run();
      }
      ownerCreated = true;
    } else {
      console.warn('[Seed] Skipping owner bootstrap: set ADMIN_BOOTSTRAP_PASSWORD secret before seeding.');
    }
  }

  if (existingPublish) {
    await ensureWallAndLegalSeeded(env, now);
    await ensureExpandedSiteSettings(env, now);
    // Sync updated V1.0 team directory if legacy seed is still present
    try {
      const legacy = await env.DB.prepare("SELECT id FROM team_members WHERE name = 'Mohammad Safiuddin Khan' AND role_title = 'Founder & CEO'").first();
      if (legacy) {
        await env.DB.prepare('DELETE FROM team_members').run();
        for (let i = 0; i < SEED_TEAM.length; i++) {
          const m = SEED_TEAM[i];
          await env.DB.prepare(
            `INSERT INTO team_members (group_name, initials, name, role_title, skills, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, 1)`
          ).bind(m.groupName, m.initials, m.name, m.roleTitle, m.skills, i).run();
        }
      }
    } catch {}
    return { seeded: false, ownerCreated };
  }

  // Site settings
  await env.DB.prepare('INSERT OR REPLACE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)')
    .bind('brand', JSON.stringify(SEED_SETTINGS.brand), now).run();
  await env.DB.prepare('INSERT OR REPLACE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)')
    .bind('contact', JSON.stringify(SEED_SETTINGS.contact), now).run();
  await env.DB.prepare('INSERT OR REPLACE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)')
    .bind('impact_stats', JSON.stringify(SEED_SETTINGS.impactStats), now).run();
  await ensureExpandedSiteSettings(env, now);

  // Services & Subcategories
  const srvIdByIdx: Record<number, number> = {};
  for (const srv of SEED_SERVICES) {
    const res = await env.DB.prepare(
      `INSERT INTO services (idx, num, slug, title, short_title, hero_title, hero_sub, summary, purpose, who_json, why_text, impact_text, hero_img, theme_json, sort_order, is_published, seo_title, seo_description, og_image, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)`
    ).bind(
      srv.idx, srv.num, srv.slug, srv.title, srv.shortTitle, srv.heroTitle, srv.heroSub,
      srv.summary, srv.purpose, JSON.stringify(srv.who), srv.why, srv.impact,
      srv.heroImg, JSON.stringify(srv.theme), srv.idx, srv.seoTitle, srv.seoDescription, srv.heroImg, now
    ).run();
    const serviceId = Number(res.meta.last_row_id);
    srvIdByIdx[srv.idx] = serviceId;

    for (let j = 0; j < srv.subcategories.length; j++) {
      const sub = srv.subcategories[j];
      await env.DB.prepare(
        `INSERT INTO subcategories (service_id, num, slug, name, for_who, brief, specs_json, turnaround, sort_order, is_published, seo_title, seo_description, og_image, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, '[]', ?, ?, 1, ?, ?, ?, ?)`
      ).bind(
        serviceId, sub.num, sub.slug, sub.name, sub.forWho, sub.brief, sub.turnaround, j,
        `${sub.name} | ${srv.shortTitle} | CINE FRAME MEDIA`,
        `${sub.brief} Delivered by CINE FRAME MEDIA in Mumbai and Ratnagiri.`,
        srv.heroImg, now
      ).run();
    }
  }

  // Portfolio items
  for (let i = 0; i < SEED_PORTFOLIO.length; i++) {
    const pf = SEED_PORTFOLIO[i];
    await env.DB.prepare(
      `INSERT INTO portfolio_items (service_id, subcategory_name, title, kind, img_url, alt_text, sort_order, is_published, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`
    ).bind(srvIdByIdx[pf.srvIdx], pf.cat, pf.title, pf.kind, pf.img, pf.title, i, now).run();
  }

  // Reels
  const reels = [
    { cat: 'Brand Film', title: 'Commercial Brand Launch Cut', desc: 'A premium launch film that shows your brand, craft and story in cinematic detail, built to make a first impression that lasts.', img: '/assets/reels/reel-01.webp' },
    { cat: 'Instagram Reels', title: 'High-Retention Social Reels', desc: 'Hook-first reels with tight pacing, captions and sound design, cut to keep viewers watching to the last second.', img: '/assets/reels/reel-02.webp' },
    { cat: 'Product Shoot', title: 'Cafe & D2C Product Cinematography', desc: 'Clean, high-contrast product visuals for cafes and D2C brands, lit and graded to make people want it.', img: '/assets/reels/reel-03.webp' },
    { cat: 'Performance Ads', title: 'Meta & YouTube Video Campaigns', desc: 'Performance-driven video ads for Meta and YouTube, designed to lift click-through and lower your cost per lead.', img: '/assets/reels/reel-04.webp' }
  ];
  for (let i = 0; i < reels.length; i++) {
    const r = reels[i];
    await env.DB.prepare(
      `INSERT INTO reels (cat, title, desc_text, img_url, alt_text, video_url, sort_order, is_published) VALUES (?, ?, ?, ?, ?, '', ?, 1)`
    ).bind(r.cat, r.title, r.desc, r.img, r.title, i).run();
  }

  // Team
  for (let i = 0; i < SEED_TEAM.length; i++) {
    const m = SEED_TEAM[i];
    await env.DB.prepare(
      `INSERT INTO team_members (group_name, initials, name, role_title, skills, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, 1)`
    ).bind(m.groupName, m.initials, m.name, m.roleTitle, m.skills, i).run();
  }

  // Packages
  const pkgs = [
    { tier_group: 'main', service_id: null, name: 'SILVER', badge: 'BASIC', price: '₹6,999', features: ['6 Creative Posts', '3 Reels / Videos', '1:1 Call Support', '1 AI-Generated Video', 'Profile Setup & Optimization', 'Instagram & Facebook Handling'], featured: 0 },
    { tier_group: 'main', service_id: null, name: 'GOLD', badge: 'STANDARD', price: '₹9,999', features: ['6 Creative Posts', '5 Reels / Videos', '1:1 Call Support', '2 AI-Generated Videos', 'Ads Spend – ₹2,000', 'Google Meet Every Month', 'Profile Setup & Optimization', 'Instagram & Facebook Handling', 'Monthly Performance Optimization'], featured: 1 },
    { tier_group: 'main', service_id: null, name: 'PLATINUM', badge: 'PREMIUM', price: '₹12,999', features: ['12 Creative Posts', '7 Reels / Videos', '1:1 Call Support', 'Brand Integration', 'New Concept Ideas', '4 AI-Generated Videos', 'Ads Spend – ₹4,000', 'Google Meet Every Week', 'Profile Setup & Optimization', 'Instagram & Facebook Handling', 'Weekly Performance Optimization', 'Multiple Campaigns Management'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[0], name: 'Brand Starter', badge: '', price: '₹4,999', features: ['Primary Logo + 2 Concept Directions', 'Color Palette & Typography Sheet', 'Business Card & Social Profile Kit'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[0], name: 'Complete Identity Suite', badge: '', price: '₹11,999', features: ['Full Logo System & Brand Guidelines', 'Packaging / Print Collateral Design', '10 Editable Social Media Templates'], featured: 1 },
    { tier_group: 'service', service_id: srvIdByIdx[1], name: 'Reels & Product Shoot', badge: '', price: '₹8,999', features: ['Half-Day Commercial Product / Venue Shoot', '5 High-Retention Edited Reels', '15 Color-Graded Still Photographs'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[1], name: 'Brand Film & Campaign Pack', badge: '', price: '₹18,999', features: ['Full-Day Production + Lighting Setup', '1 Hero Brand Film + 8 Social Reels', 'Sound Design, Captions & Ad Cuts'], featured: 1 },
    { tier_group: 'service', service_id: srvIdByIdx[2], name: 'Performance Lead Gen', badge: '', price: '₹9,999 / mo', features: ['Meta & Google Ads Campaign Setup', 'Weekly Creative & Audience Optimization', 'Monthly Lead & CPL Performance Report'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[2], name: 'Full-Funnel Growth Retainer', badge: '', price: '₹16,999 / mo', features: ['Multi-Channel Paid Ads + Social Handling', 'Retargeting Funnel & Landing Optimization', 'Bi-Weekly Strategy Calls & ROI Tracking'], featured: 1 },
    { tier_group: 'service', service_id: srvIdByIdx[3], name: 'Business Website Pro', badge: '', price: '₹14,999', features: ['Custom Mobile-First Multi-Page Website', 'Technical SEO, Speed & SSL Deployment', 'Lead Form, Admin CMS & Analytics Setup'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[3], name: 'E-Commerce, App & AI System', badge: '', price: 'Custom Scope', features: ['E-Commerce Store / Android & iOS App', 'AI Chatbots, Workflow Automation & APIs', 'Payment Gateway, Admin Panel & Cloud Hosting'], featured: 1 },
    { tier_group: 'service', service_id: srvIdByIdx[4], name: 'Power BI & MIS Starter', badge: '', price: '₹9,999', features: ['Data Cleaning & Automated Excel/MIS Pack', '1 Interactive Power BI Executive Dashboard', 'KPI Framework & Team Walkthrough'], featured: 0 },
    { tier_group: 'service', service_id: srvIdByIdx[4], name: 'Enterprise SQL & BI Suite', badge: '', price: 'Custom Scope', features: ['SQL Star-Schema Modeling & Auto-Refresh', 'Multi-Department Revenue, Margin & Stock BI', 'Scheduled Cloud Pipelines & Support'], featured: 1 }
  ];
  for (let i = 0; i < pkgs.length; i++) {
    const p = pkgs[i];
    await env.DB.prepare(
      `INSERT INTO packages (tier_group, service_id, name, badge, price_label, features_json, is_featured, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`
    ).bind(p.tier_group, p.service_id, p.name, p.badge, p.price, JSON.stringify(p.features), p.featured, i).run();
  }

  // FAQs
  const faqs = [
    { q: 'What are the five core services offered by CINE FRAME MEDIA?', a: 'We operate across five unified disciplines: (1) Graphic Design & Brand Identity, (2) Photography, Videography & Video Editing, (3) Digital Marketing & Advertising, (4) Web, Application & AI Development, and (5) Data Analytics & Business Intelligence.' },
    { q: 'How do I request a custom quotation for a Website, App, AI tool, or Shoot?', a: 'Submit the project enquiry form below with your selected service, estimated budget, and timeline. Your request goes directly to our team so we can respond promptly with a clear, itemized proposal.' },
    { q: 'Do you build Mobile Apps, AI Chatbots, Admin Panels, and Payment Gateways?', a: 'Yes. Under our Web, Application & AI Development service, we build business & e-commerce websites, Android/iOS mobile apps, AI chatbots and workflow automation, custom CRM/CMS admin panels, and Razorpay/UPI payment integrations.' },
    { q: 'Is my contact information safe when I submit an enquiry?', a: 'Completely. We only use the details you share to contact you regarding your project and prepare your quotation. We never spam, sell, or share client data with third parties.' }
  ];
  for (let i = 0; i < faqs.length; i++) {
    await env.DB.prepare('INSERT INTO faqs (question, answer, sort_order, is_published) VALUES (?, ?, ?, 1)')
      .bind(faqs[i].q, faqs[i].a, i).run();
  }

  // Testimonials
  const testimonials = [
    { quote: 'CineFrame Media understood our brand from day one. Their creative approach, attention to detail and seamless execution helped us build a strong and consistent brand presence online.', rating: '4.9', author: 'Mr. Dushyant Sharma', role: 'Group Head, Marketing & Branding, JBM Group', initials: 'DS', slide: 0 },
    { quote: 'Working with CineFrame Media has been a great experience. Their team brings fresh ideas, strategic thinking and high-quality output that truly elevates our brand in the digital space.', rating: '4.8', author: 'Ms. Charu Goswami', role: 'Head of Corporate Communications, SLCM', initials: 'CG', slide: 0 },
    { quote: 'From packaging refresh to product reels and ad creatives, everything felt cohesive and on-schedule. Our online enquiries grew noticeably within the first two months.', rating: '5.0', author: 'Mr. Rohan Kulkarni', role: 'Founder, Konkan Craft Foods', initials: 'RK', slide: 1 },
    { quote: 'They rebuilt our website and connected our sales data into a clean Power BI view. Having both design and analytics under one roof saved us weeks of coordination.', rating: '4.9', author: 'Ms. Neha Patwardhan', role: 'Operations Lead, Verica Retail', initials: 'NP', slide: 1 },
    { quote: 'Clear communication, honest timelines, and visuals that actually match our audience. CineFrame Media feels less like an outside vendor and more like part of our own team.', rating: '4.9', author: 'Mr. Aditya Sawant', role: 'Director, Coastal Stay Hospitality', initials: 'AS', slide: 2 },
    { quote: 'Our brand film and social reel series gave us the exact polish we needed for our Mumbai launch. Every frame was thoughtfully lit, edited, and delivered ready for ads.', rating: '4.8', author: 'Ms. Priya Deshmukh', role: 'Brand Manager, Aaroh Interiors', initials: 'PD', slide: 2 }
  ];
  for (let i = 0; i < testimonials.length; i++) {
    const t = testimonials[i];
    await env.DB.prepare(
      `INSERT INTO testimonials (quote, rating, author_name, author_role, initials, slide_index, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, 1)`
    ).bind(t.quote, t.rating, t.author, t.role, t.initials, t.slide, i).run();
  }

  // Careers
  const roles = [
    { title: 'Video Editor & Motion Designer', type: 'Full-Time', mode: 'Mumbai / Ratnagiri · Hybrid', summary: 'Edit high-retention social reels, commercial brand films, and product ads with crisp pacing, sound design, and color grading.', resp: ['Cut vertical 9:16 reels and 16:9 brand films in Premiere Pro / DaVinci Resolve', 'Design clean kinetic typography, lower thirds, and motion callouts in After Effects', 'Collaborate with our shoot crew on storyboards and hook variations'] },
    { title: 'Frontend Developer', type: 'Full-Time', mode: 'Mumbai / Ratnagiri · Remote', summary: 'Build fast, responsive client websites, landing pages, and interactive web applications with clean HTML, CSS, and JavaScript.', resp: ['Translate Figma UI concepts into pixel-accurate, mobile-first web experiences', 'Optimize Core Web Vitals, accessibility, and cross-browser responsiveness', 'Integrate forms, analytics events, and lightweight API/AI workflows'] },
    { title: 'Social Media Strategist', type: 'Full-Time', mode: 'Mumbai / Ratnagiri · Hybrid', summary: 'Plan content calendars, campaign hooks, and Meta/Google ad funnels that turn attention into qualified client enquiries.', resp: ['Build monthly content strategies across Instagram, LinkedIn, and YouTube Shorts', 'Write clear, engaging captions, reel scripts, and ad copy', 'Track reach, retention, and cost-per-lead metrics in weekly client reports'] },
    { title: 'Graphic Designer', type: 'Full-Time', mode: 'Mumbai / Ratnagiri · Hybrid', summary: 'Craft brand identities, packaging systems, pitch decks, and scroll-stopping social creatives for D2C and corporate clients.', resp: ['Develop primary/secondary logos, typography systems, and brand guidelines', 'Design print-ready packaging dielines, brochures, and outdoor banners', 'Produce campaign carousels and ad variations in Illustrator & Photoshop'] }
  ];
  for (let i = 0; i < roles.length; i++) {
    const r = roles[i];
    await env.DB.prepare(
      `INSERT INTO careers_roles (title, job_type, work_mode, summary, responsibilities_json, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, 1)`
    ).bind(r.title, r.type, r.mode, r.summary, JSON.stringify(r.resp), i).run();
  }

  // Page SEO (Multi-Tier: Mumbai & Ratnagiri -> Maharashtra -> India -> Global)
  const pages = [
    { key: 'home', slug: '/', title: 'CINE FRAME MEDIA — Creative Production, Marketing, Web & AI, Data BI Agency | Mumbai, Ratnagiri & Global', desc: 'Full-service creative media, branding, commercial photography & reels, Meta/Google ads, web/app/AI development, and Power BI analytics agency in Mumbai & Ratnagiri, Maharashtra, serving India & global brands.', img: '/assets/og-preview.webp' },
    { key: 'services', slug: '/services', title: 'Creative, Digital Marketing, Web & AI, Power BI Services | CINE FRAME MEDIA Mumbai & Ratnagiri', desc: 'Explore five integrated services across Mumbai, Ratnagiri, Maharashtra, India & global clients: Brand Identity, Photo & Film, Performance Marketing, Web/App/AI Dev, and Data Analytics.', img: '/assets/og-preview.webp' },
    { key: 'portfolio', slug: '/works', title: 'Our Works & Case Studies | CINE FRAME MEDIA', desc: 'Browse 30+ client and concept projects across branding, commercial shoots, Meta ads, web apps, and Power BI dashboards.', img: '/assets/og-preview.webp' },
    { key: 'packages', slug: '/packages', title: 'Pricing & Packages | CINE FRAME MEDIA India & Global', desc: 'Transparent creative and digital growth packages starting at ₹4,999 across branding, reels, digital marketing, web development, and Power BI.', img: '/assets/og-preview.webp' },
    { key: 'about', slug: '/about', title: 'The People Behind CineFrame Media — Mumbai & Ratnagiri Team', desc: 'Meet our 13-member multidisciplinary team across Mumbai & Ratnagiri delivering creative production, engineering, marketing, and business intelligence.', img: '/assets/og-preview.webp' },
    { key: 'contact', slug: '/contact', title: 'Contact CINE FRAME MEDIA — Mumbai, Ratnagiri, India & Global', desc: 'Start your project with CINE FRAME MEDIA in Mumbai or Ratnagiri, Maharashtra, or remotely worldwide. Call, WhatsApp, or submit your brief for a 24-hour response.', img: '/assets/og-preview.webp' },
    { key: 'privacy-policy', slug: '/privacy-policy', title: 'Privacy Policy | CINE FRAME MEDIA', desc: 'Privacy Policy and data protection practices for CINE FRAME MEDIA across Mumbai, Ratnagiri, India, and global clients.', img: '/assets/og-preview.webp' },
    { key: 'terms-and-conditions', slug: '/terms-and-conditions', title: 'Terms & Conditions | CINE FRAME MEDIA', desc: 'Terms and conditions governing creative, digital marketing, development, and analytics services by CINE FRAME MEDIA.', img: '/assets/og-preview.webp' }
  ];
  for (const pg of pages) {
    await env.DB.prepare(
      `INSERT OR REPLACE INTO page_seo (page_key, slug, title, description, canonical_url, og_image, robots, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'index, follow', ?)`
    ).bind(pg.key, pg.slug, pg.title, pg.desc, `${env.SITE_URL}${pg.slug}`, `${env.SITE_URL}${pg.img}`, now).run();
  }

  // Default 301 Redirects
  await env.DB.prepare('INSERT OR IGNORE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)')
    .bind('/services', '/services/graphic-design.html', now).run();
  await env.DB.prepare('INSERT OR IGNORE INTO redirects (from_path, to_path, status_code, created_at) VALUES (?, ?, 301, ?)')
    .bind('/services/', '/services/graphic-design.html', now).run();

  await ensureWallAndLegalSeeded(env, now);
    await ensureExpandedSiteSettings(env, now);

  // Publish state
  await env.DB.prepare('INSERT INTO publish_state (id, draft_version, published_version, published_at, published_by) VALUES (1, 1, 1, ?, ?)')
    .bind(now, 'seed').run();

  return { seeded: true, ownerCreated };
}
