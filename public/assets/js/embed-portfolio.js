try {
      var t = new URLSearchParams(location.search).get('theme') || localStorage.getItem('cf-theme') || 'light';
      document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    } catch (e) {}

function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

(function () {
    const SERVICES = [
      { num: "01", title: "Graphic Design & Brand Identity", shortTitle: "Brand Identity", thumb: "../assets/portfolio/pf-05.webp", theme: { accent: "#DE8E0B", dark: "#BA6D00", soft: "rgba(222, 142, 11, 0.24)" }, categories: ["Logo & Brand Marks", "Brand Identity Systems", "Social Media Creatives", "Packaging & Label Design", "Marketing & Print Design"] },
      { num: "02", title: "Photography, Videography & Video Editing", shortTitle: "Photography & Video", thumb: "../assets/portfolio/pf-07.webp", theme: { accent: "#DE8E0B", dark: "#BA6D00", soft: "rgba(222, 142, 11, 0.24)" }, categories: ["Product Photography", "Food & Beverage Photography", "Commercial & Brand Photography", "Event Photography & Films", "Video Production & Editing"] },
      { num: "03", title: "Digital Marketing & Advertising", shortTitle: "Digital Marketing", thumb: "../assets/portfolio/pf-09.webp", theme: { accent: "#DE8E0B", dark: "#BA6D00", soft: "rgba(222, 142, 11, 0.24)" }, categories: ["Social Media Management", "Meta Advertising", "Google Advertising", "SEO & Organic Growth", "Digital Campaigns & Strategy"] },
      { num: "04", title: "Web, Application & AI Development", shortTitle: "Web, App & AI", thumb: "../assets/portfolio/pf-11.webp", theme: { accent: "#DE8E0B", dark: "#BA6D00", soft: "rgba(222, 142, 11, 0.24)" }, categories: ["Website Design & Development", "E-commerce Development", "UI/UX & Mobile Applications", "Web Applications & Software", "AI Solutions & Automation"] },
      { num: "05", title: "Data Analytics & Business Intelligence", shortTitle: "Data Analytics", thumb: "../assets/portfolio/pf-12.webp", theme: { accent: "#DE8E0B", dark: "#BA6D00", soft: "rgba(222, 142, 11, 0.24)" }, categories: ["Power BI Dashboards", "Excel & MIS Reporting", "SQL & Data Visualisation", "Sales & Revenue Analytics", "Business Intelligence & KPI Reports"] }
    ];

    const WORKS_LIST = [
      {"srvIdx": 0, "cat": "Logo & Brand Marks", "title": "AAROH Interiors — Gold Foil Monogram", "img": "../assets/portfolio/pf-05.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Brand Identity Systems", "title": "Broken Form — Editorial Identity System", "img": "../assets/portfolio/pf-14.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Social Media Creatives", "title": "IELTS Zone — Admissions Open", "img": "../assets/portfolio/pf-16.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Social Media Creatives", "title": "Hauser — Step Into a World of Creativity", "img": "../assets/portfolio/pf-22.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Social Media Creatives", "title": "Creative Block — Watchlist", "img": "../assets/portfolio/pf-19.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Social Media Creatives", "title": "Still in Progress 02/26", "img": "../assets/portfolio/pf-20.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Social Media Creatives", "title": "Level Up — ACCA Session Creative", "img": "../assets/portfolio/pf-23.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Packaging & Label Design", "title": "Media Crimson — Retail Packaging Suite", "img": "../assets/portfolio/pf-18.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Marketing & Print Design", "title": "I’m a Designer — Poster", "img": "../assets/portfolio/pf-17.webp", "kind": "client"},
      {"srvIdx": 0, "cat": "Marketing & Print Design", "title": "Animeal — Brand Stationery & Collateral", "img": "../assets/portfolio/pf-15.webp", "kind": "client"},
      {"srvIdx": 1, "cat": "Product Photography", "title": "Cinema Prime Rig — Commercial Hardware Shoot", "img": "../assets/portfolio/pf-07.webp", "kind": "client"},
      {"srvIdx": 1, "cat": "Food & Beverage Photography", "title": "Artisanal Culinary & Menu Shoot", "img": "../assets/wall/wall-12.webp", "kind": "client"},
      {"srvIdx": 1, "cat": "Commercial & Brand Photography", "title": "4K Brand Film & Commercial Campaign", "img": "../assets/portfolio/pf-08.webp", "kind": "client"},
      {"srvIdx": 1, "cat": "Event Photography & Films", "title": "CineFrame Weddings — Film Banner", "img": "../assets/portfolio/pf-21.webp", "kind": "client"},
      {"srvIdx": 1, "cat": "Video Production & Editing", "title": "Product Launch Reel — Vertical Edit", "img": "../assets/reels/reel-01.webp", "kind": "client"},
      {"srvIdx": 2, "cat": "Social Media Management", "title": "Growth Command — Managed Brand Grid", "img": "../assets/portfolio/pf-10.webp", "kind": "client"},
      {"srvIdx": 2, "cat": "Meta Advertising", "title": "VERICA Apparel — Paid Social Campaign", "img": "../assets/portfolio/pf-09.webp", "kind": "client"},
      {"srvIdx": 2, "cat": "Google Advertising", "title": "Search & YouTube Conversion Funnel", "img": "../assets/wall/wall-15.webp", "kind": "concept"},
      {"srvIdx": 2, "cat": "SEO & Organic Growth", "title": "Organic Visibility & Search Growth Audit", "img": "../assets/wall/wall-16.webp", "kind": "concept"},
      {"srvIdx": 2, "cat": "Digital Campaigns & Strategy", "title": "Full-Funnel Launch Campaign Strategy", "img": "../assets/wall/wall-17.webp", "kind": "concept"},
      {"srvIdx": 3, "cat": "Website Design & Development", "title": "Trekora — Expedition & Travel Platform", "img": "../assets/portfolio/pf-11.webp", "kind": "client"},
      {"srvIdx": 3, "cat": "E-commerce Development", "title": "Custom Full-Stack D2C Storefront", "img": "../assets/portfolio/pf-24.webp", "kind": "client"},
      {"srvIdx": 3, "cat": "UI/UX & Mobile Applications", "title": "Responsive Mobile & UI/UX Experience", "img": "../assets/wall/wall-20.webp", "kind": "concept"},
      {"srvIdx": 3, "cat": "Web Applications & Software", "title": "Web3 & SaaS Product Interface", "img": "../assets/wall/wall-19.webp", "kind": "concept"},
      {"srvIdx": 3, "cat": "AI Solutions & Automation", "title": "AI Chatbot & Workflow Automation Suite", "img": "../assets/portfolio/pf-02.webp", "kind": "concept"},
      {"srvIdx": 4, "cat": "Power BI Dashboards", "title": "Executive Revenue & SKU Margin Suite", "img": "../assets/portfolio/pf-12.webp", "kind": "client"},
      {"srvIdx": 4, "cat": "Excel & MIS Reporting", "title": "Automated MIS & Excel Management System", "img": "../assets/wall/wall-25.webp", "kind": "concept"},
      {"srvIdx": 4, "cat": "SQL & Data Visualisation", "title": "Unified Sales & Inventory SQL Command", "img": "../assets/portfolio/pf-13.webp", "kind": "client"},
      {"srvIdx": 4, "cat": "Sales & Revenue Analytics", "title": "Channel Margin & Revenue Insights", "img": "../assets/wall/wall-26.webp", "kind": "concept"},
      {"srvIdx": 4, "cat": "Business Intelligence & KPI Reports", "title": "Executive KPI Performance Scorecard", "img": "../assets/wall/wall-27.webp", "kind": "concept"}
    ];

    let activeWorksSrvIdx = 0;
    let activeWorksFilter = "all";
    let lbList = [];
    let lbIdx = 0;
    let lastReported = 0;

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    }

    function applyServiceTheme(idx) {
      const t = (SERVICES[idx] && SERVICES[idx].theme) || {};
      const root = document.documentElement;
      if (t.accent) root.style.setProperty("--accent", t.accent);
      if (t.dark) root.style.setProperty("--accent-hover", t.dark);
      if (t.soft) root.style.setProperty("--accent-soft", t.soft);
    }

    function reportHeight(force) {
      if (window.parent === window) return;
      const pp = document.getElementById("page-portfolio");
      if (!pp) return;
      const h = Math.ceil(Math.max(pp.scrollHeight, pp.getBoundingClientRect().height)) + 40;
      if (h > 260 && (force || Math.abs(h - lastReported) >= 4)) {
        lastReported = h;
        window.parent.postMessage({ type: "cf-embed-height", height: h, role: "portfolio" }, "*");
      }
    }

    function renderStrip() {
      const el = document.getElementById("worksVisualStrip");
      if (!el) return;
      el.innerHTML = SERVICES.map(function (s, i) {
        return '<button type="button" role="tab" aria-selected="' + (i === activeWorksSrvIdx) + '" class="pf-vis-card' + (i === activeWorksSrvIdx ? ' active' : '') + '" data-pf-action="select-service" data-pf-idx="' + i + '">' +
          '<img src="' + s.thumb + '" alt="' + s.shortTitle + '" loading="lazy" decoding="async"/>' +
          '<div class="pf-vis-meta">' +
            '<span class="pf-vis-num">' + escHtml(s.num) + '</span>' +
            '<span class="pf-vis-title">' + s.shortTitle + '</span>' +
          '</div>' +
        '</button>';
      }).join("");
    }

    function renderWorksPage() {
      const srv = SERVICES[activeWorksSrvIdx] || SERVICES[0];
      applyServiceTheme(activeWorksSrvIdx);
      renderStrip();
      const titleEl = document.getElementById("portfolioTitle");
      if (titleEl) titleEl.textContent = srv.title;

      const all = WORKS_LIST.filter(function (w) { return w.srvIdx === activeWorksSrvIdx; });
      const baseCats = srv.categories || [];
      const extraCats = Array.from(new Set(all.map(function (w) { return w.cat; }))).filter(function (c) { return c && !baseCats.includes(c); });
      const nonEmptyCats = baseCats.concat(extraCats).filter(function (c) { return all.some(function (w) { return w.cat === c; }); });

      const pillsEl = document.getElementById("portfolioCatPills");
      if (pillsEl) {
        let htmlStr = '<button type="button" class="cat-pill' + (activeWorksFilter === "all" ? ' active' : '') + '" data-pf-action="filter-cat" data-pf-cat="all">All Works <span class="cat-n">' + all.length + '</span></button>';
        nonEmptyCats.forEach(function (catName) {
          const count = all.filter(function (w) { return w.cat === catName; }).length;
          const jsCat = catName.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
          htmlStr += '<button type="button" class="cat-pill' + (activeWorksFilter === catName ? ' active' : '') + '" data-pf-action="filter-cat" data-pf-cat="' + escHtml(catName) + '">' + catName + ' <span class="cat-n">' + count + '</span></button>';
        });
        pillsEl.innerHTML = htmlStr;
      }

      const list = activeWorksFilter === "all" ? all : all.filter(function (w) { return w.cat === activeWorksFilter; });
      lbList = list;

      const countEl = document.getElementById("portfolioCount");
      if (countEl) {
        countEl.textContent = list.length + (list.length === 1 ? " project shown" : " projects shown");
      }

      const grid = document.getElementById("portfolioGrid4");
      if (!grid) return;
      if (!list.length) {
        const jsTitle = srv.title.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        grid.innerHTML = '<div class="pf-empty" style="grid-column:1/-1;text-align:center;padding:42px 24px;border-radius:16px;">' +
          '<h3 style="margin:0 0 8px;">' + srv.title + '</h3>' +
          '<p style="margin:0 0 18px;color:var(--ink-500);">Request our project deck with live client case studies and deliverables for this discipline.</p>' +
          '<button type="button" class="btn-primary" data-pf-action="request-deck" data-pf-title="' + escHtml(srv.title) + '">Request Case Studies &#8594;</button>' +
        '</div>';
      } else {
        const kindTag = { client: "Client Work", concept: "Concept" };
        grid.innerHTML = list.map(function (item, idx) {
          const badge = kindTag[item.kind] ? '<span class="pf-kind">' + kindTag[item.kind] + '</span>' : '';
          return '<article class="pf-tile" role="button" tabindex="0" data-pf-action="open-lightbox" data-pf-idx="' + idx + '">' +
            '<div class="pf-thumb"><img src="' + item.img + '" alt="' + escHtml(item.title) + '" loading="lazy" decoding="async"/>' + badge + '</div>' +
            '<div class="pf-meta"><span class="pf-cat">' + item.cat + '</span><h3>' + item.title + '</h3></div>' +
          '</article>';
        }).join("");
      }

      setTimeout(function () { reportHeight(true); }, 60);
      setTimeout(function () { reportHeight(true); }, 300);
    }

    window.selectWorksService = function (idx) {
      activeWorksSrvIdx = Number.isInteger(idx) ? idx : 0;
      activeWorksFilter = "all";
      renderWorksPage();
    Promise.all([
      fetch('/api/services').then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }),
      fetch('/api/portfolio').then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
    ]).then(function(results){
      var sData = results[0], pData = results[1];
      if (sData && Array.isArray(sData.services) && sData.services.length) {
        SERVICES.length = 0;
        sData.services.forEach(function(s, i){
          var th = s.theme || {};
          SERVICES.push({
            idx: i,
            id: s.id,
            num: s.num || String(i + 1).padStart(2, '0'),
            title: s.title,
            shortTitle: s.short_title || s.title,
            thumb: (s.hero_img && s.hero_img.startsWith('/')) ? ('..' + s.hero_img) : (s.hero_img || '../assets/portfolio/pf-01.webp'),
            theme: { accent: th.accent || '#F3A91C', dark: th.dark || '#B87209', soft: th.soft || 'rgba(243,169,28,0.12)' },
            categories: (s.subcategories || []).map(function(sb){ return sb.name; })
          });
        });
      }
      if (pData && Array.isArray(pData.items) && pData.items.length) {
        WORKS_LIST.length = 0;
        pData.items.forEach(function(w){
          var mappedIdx = SERVICES.findIndex(function(s){ return s.id === w.service_id; });
          if (mappedIdx < 0) mappedIdx = typeof w.srv_idx === 'number' ? w.srv_idx : 0;
          WORKS_LIST.push({
            srvIdx: Math.max(0, mappedIdx),
            cat: w.subcategory_name || 'General',
            title: w.title,
            img: (w.img_url && w.img_url.startsWith('/')) ? ('..' + w.img_url) : (w.img_url || '../assets/portfolio/pf-01.webp'),
            kind: w.kind || 'client',
            video_url: w.video_url || ''
          });
        });
      }
      if (activeWorksSrvIdx >= SERVICES.length) activeWorksSrvIdx = 0;
      renderWorksPage();
    });
    };

    window.filterPortfolioCat = function (cat) {
      activeWorksFilter = cat || "all";
      renderWorksPage();
    };

    window.requestDeck = function (srvTitle) {
      if (window.parent !== window) {
        window.parent.postMessage({ type: "cf-open-enquiry", service: srvTitle, detail: "Requesting project case studies for " + srvTitle }, "*");
      }
    };

    window.openLightbox = function (i) {
      if (!lbList[i]) return;
      if (window.parent !== window) {
        const srv = SERVICES[activeWorksSrvIdx] || SERVICES[0];
        const payload = lbList.map(function (w) {
          return { img: w.img.replace(/^\.\.\//, ""), title: w.title, cat: w.cat, srvTitle: srv.title };
        });
        window.parent.postMessage({ type: "cf-open-lightbox", items: payload, index: i }, "*");
        return;
      }
      lbIdx = i;
      const item = lbList[i];
      document.getElementById("lbImg").src = item.img;
      document.getElementById("lbCat").textContent = item.cat;
      document.getElementById("lbTitle").textContent = item.title;
      document.getElementById("lbPos").textContent = (i + 1) + " / " + lbList.length;
      document.getElementById("portfolioLightbox").classList.add("open");
    };

    window.stepLightbox = function (d) {
      if (lbList.length <= 1) return;
      openLightbox((lbIdx + d + lbList.length) % lbList.length);
    };

    window.closeLightbox = function () {
      document.getElementById("portfolioLightbox").classList.remove("open");
    };

    window.enquireFromLightbox = function () {
      const cur = lbList[lbIdx];
      closeLightbox();
      if (cur && window.parent !== window) {
        window.parent.postMessage({ type: "cf-open-enquiry", service: SERVICES[cur.srvIdx].title, detail: "Similar to: " + cur.title }, "*");
      } else if (cur) {
        window.location.href = "/#contact";
      }
    };

    window.addEventListener("message", function (event) {
      const d = event.data || {};
      if (d.type === "cf-theme" && d.theme) applyTheme(d.theme);
      if (d.type === "cf-set-page") {
        if (d.theme) applyTheme(d.theme);
        if (Number.isInteger(d.index)) activeWorksSrvIdx = Math.max(0, Math.min(SERVICES.length - 1, d.index));
        activeWorksFilter = d.category || "all";
        renderWorksPage();
      }
    });

    const qs = new URLSearchParams(location.search);
    const qIdx = parseInt(qs.get("index") || "0", 10);
    if (!isNaN(qIdx) && qIdx >= 0 && qIdx < SERVICES.length) activeWorksSrvIdx = qIdx;
    if (qs.get("category")) activeWorksFilter = qs.get("category");
    renderWorksPage();

    if (window.ResizeObserver) {
      const pp = document.getElementById("page-portfolio");
      if (pp) new ResizeObserver(function () { reportHeight(false); }).observe(pp);
    }
    window.addEventListener("load", function () { reportHeight(true); setTimeout(function () { reportHeight(true); }, 300); });
    window.addEventListener("resize", function () { reportHeight(false); });
  })();

document.addEventListener('click', function (ev) {
  var el = ev.target && ev.target.closest ? ev.target.closest('[data-pf-action]') : null;
  if (!el) return;
  var act = el.getAttribute('data-pf-action');
  if (act === 'overlay-close') {
    if (ev.target === el && typeof closeLightbox === 'function') closeLightbox();
  } else if (act === 'close-lb') {
    if (typeof closeLightbox === 'function') closeLightbox();
  } else if (act === 'step-lb') {
    if (typeof stepLightbox === 'function') stepLightbox(parseInt(el.getAttribute('data-pf-step') || '1', 10));
  } else if (act === 'enquire-lb') {
    if (typeof enquireFromLightbox === 'function') enquireFromLightbox();
  } else if (act === 'select-service') {
    if (typeof selectWorksService === 'function') selectWorksService(parseInt(el.getAttribute('data-pf-idx') || '0', 10));
  } else if (act === 'filter-cat') {
    if (typeof filterPortfolioCat === 'function') filterPortfolioCat(el.getAttribute('data-pf-cat') || 'all');
  } else if (act === 'request-deck') {
    if (typeof requestDeck === 'function') requestDeck(el.getAttribute('data-pf-title') || '');
  } else if (act === 'open-lightbox') {
    if (typeof openLightbox === 'function') openLightbox(parseInt(el.getAttribute('data-pf-idx') || '0', 10));
  }
});
document.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Enter' && ev.key !== ' ') return;
  var el = ev.target && ev.target.closest ? ev.target.closest('[data-pf-action="open-lightbox"]') : null;
  if (!el) return;
  ev.preventDefault();
  if (typeof openLightbox === 'function') openLightbox(parseInt(el.getAttribute('data-pf-idx') || '0', 10));
});
