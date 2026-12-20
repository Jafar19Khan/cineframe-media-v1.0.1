// ==================== 5 OFFICIAL SERVICES DATA (WITH DEDICATED COLOR THEMES & HERO HEADLINES) ====================
    const OFFICIAL_SERVICES = [
      {
        num: "01",
        title: "Graphic Design & Brand Identity",
        heroTitle: "Craft Identities That Stand Out",
        accent: "#F3A91C",
        dialBg: "radial-gradient(circle at 28% 36%, #244572 0%, #13284A 48%, #0A132B 100%)",
        portfolioCat: "Logo & Brand Marks",
        shortDesc: "Complete visual identity systems, logo & brand marks, packaging, and high-impact marketing & print creatives.",
        purpose: "Establish a cohesive, memorable brand identity that builds immediate recognition and trust across print and digital touchpoints.",
        deliverables: ["Logo & Brand Marks", "Brand Identity Systems", "Social Media Creatives", "Packaging & Label Design", "Marketing & Print Design"],
        img: "assets/portfolio/pf-06.webp"
      },
      {
        num: "02",
        title: "Photography, Videography & Video Editing",
        heroTitle: "Frame Stories That Captivate",
        accent: "#F97316",
        dialBg: "radial-gradient(circle at 28% 36%, #5B3A16 0%, #2B1D0F 50%, #100D14 100%)",
        portfolioCat: "Product Photography",
        shortDesc: "Product, food & commercial photography, event films, and high-retention video production & editing.",
        purpose: "Capture authentic brand stories and high-converting product visuals engineered for modern digital platforms.",
        deliverables: ["Product Photography", "Food & Beverage Photography", "Commercial & Brand Photography", "Event Photography & Films", "Video Production & Editing"],
        img: "assets/portfolio/pf-08.webp"
      },
      {
        num: "03",
        title: "Digital Marketing & Advertising",
        heroTitle: "Scale Campaigns That Convert",
        accent: "#22C55E",
        dialBg: "radial-gradient(circle at 30% 42%, #166534 0%, #0F3D24 48%, #071F13 100%)",
        portfolioCat: "Social Media Management",
        shortDesc: "Social media management, Meta & Google advertising, SEO & organic growth, and full-funnel digital strategy.",
        purpose: "Increase digital visibility, engage qualified audiences, and drive measurable customer enquiries.",
        deliverables: ["Social Media Management", "Meta Advertising", "Google Advertising", "SEO & Organic Growth", "Digital Campaigns & Strategy"],
        img: "assets/portfolio/pf-10.webp"
      },
      {
        num: "04",
        title: "Web, Application & AI Development",
        heroTitle: "Innovating Ideas. Building Apps. Shaping Tomorrow.",
        accent: "#38BDF8",
        dialBg: "radial-gradient(circle at 30% 42%, #1D4ED8 0%, #1E3A8A 48%, #091536 100%)",
        portfolioCat: "Website Design & Development",
        shortDesc: "Modern websites, e-commerce platforms, UI/UX & mobile apps, custom web software, and AI automation.",
        purpose: "Turn ideas into scalable, user-friendly and business-focused web, mobile, and AI-powered digital solutions.",
        deliverables: ["Website Design & Development", "E-commerce Development", "UI/UX & Mobile Applications", "Web Applications & Software", "AI Solutions & Automation"],
        img: "assets/portfolio/pf-02.webp"
      },
      {
        num: "05",
        title: "Data Analytics & Business Intelligence",
        heroTitle: "Turn Raw Data Into Clear Decisions",
        accent: "#C084FC",
        dialBg: "radial-gradient(circle at 30% 42%, #581C87 0%, #3B0764 48%, #160429 100%)",
        portfolioCat: "Power BI Dashboards",
        shortDesc: "Power BI dashboards, Excel & MIS reporting, SQL visualisation, and sales & KPI business intelligence.",
        purpose: "Eliminate spreadsheet guesswork with live visual dashboards and reliable business intelligence.",
        deliverables: ["Power BI Dashboards", "Excel & MIS Reporting", "SQL & Data Visualisation", "Sales & Revenue Analytics", "Business Intelligence & KPI Reports"],
        img: "assets/portfolio/pf-13.webp"
      }
    ];

    // ==================== PORTFOLIO CONCEPT SHOWCASE DATA ====================
    const PORTFOLIO_WORKS = [
      {
        title: "Aurelia Identity & Packaging",
        category: "Brand Identity",
        label: "Concept Project",
        desc: "Complete logo system, warm ivory & gold packaging mockups, and brand stationery guidelines.",
        img: "assets/portfolio/pf-14.webp",
        serviceIdx: 0
      },
      {
        title: "Editorial Campaign Posters",
        category: "Social Media Creatives",
        label: "Concept Project",
        desc: "High-contrast social media carousel and campaign poster series built for organic reach.",
        img: "assets/portfolio/pf-17.webp",
        serviceIdx: 0
      },
      {
        title: "Luxe Commercial Product Shoot",
        category: "Photography",
        label: "Concept Project",
        desc: "Commercial lighting and product styling crafted for e-commerce listings and Meta ad creatives.",
        img: "assets/portfolio/pf-07.webp",
        serviceIdx: 1
      },
      {
        title: "Modern Commerce Web Platform",
        category: "Website Design",
        label: "Concept Project",
        desc: "Responsive UI/UX storefront with integrated WhatsApp enquiry flow and fast checkout.",
        img: "assets/portfolio/pf-11.webp",
        serviceIdx: 3
      },
      {
        title: "Executive Sales & MIS Dashboard",
        category: "Data Analytics",
        label: "Concept Project",
        desc: "Interactive Power BI & SQL-backed KPI dashboard tracking revenue, ad spend, and conversion cohorts.",
        img: "assets/portfolio/pf-12.webp",
        serviceIdx: 4
      },
      {
        title: "Brand Launch Film & Reels",
        category: "Social Media Creatives",
        label: "Concept Project",
        desc: "Dynamic vertical reels and promotional video editing engineered for high viewer retention.",
        img: "assets/reels/reel-01.webp",
        serviceIdx: 1
      },
      {
        title: "Performance Lead Gen Funnel",
        category: "Website Design",
        label: "Concept Project",
        desc: "High-converting landing page paired with Meta Ads & Google Ads tracking.",
        img: "assets/portfolio/pf-09.webp",
        serviceIdx: 2
      },
      {
        title: "Artisan Cafe Brand System",
        category: "Brand Identity",
        label: "Concept Project",
        desc: "Menu brochures, custom flyers, packaging sleeves, and visual identity system.",
        img: "assets/portfolio/pf-18.webp",
        serviceIdx: 0
      }
    ];

    // ==================== 1. POPULATE HERO 4-COLUMN INDEPENDENT SCROLLING FEED ====================
    const heroFeedGrid = document.getElementById("heroFeedGrid");
    const feedItems = [
      { title: "Brand Identity & Logo", tag: "Branding", img: "assets/portfolio/pf-05.webp", srv: 0 },
      { title: "Commercial Photography", tag: "Photo", img: "assets/portfolio/pf-07.webp", srv: 1 },
      { title: "Meta & Google Ads", tag: "Marketing", img: "assets/portfolio/pf-10.webp", srv: 2 },
      { title: "Custom Web UI/UX", tag: "Web Dev", img: "assets/portfolio/pf-11.webp", srv: 3 },
      { title: "Power BI Dashboards", tag: "Analytics", img: "assets/portfolio/pf-12.webp", srv: 4 },
      { title: "Packaging & Print", tag: "Design", img: "assets/portfolio/pf-18.webp", srv: 0 },
      { title: "Social Media Reels", tag: "Video", img: "assets/reels/reel-01.webp", srv: 1 },
      { title: "E-Commerce Websites", tag: "Store", img: "assets/portfolio/pf-24.webp", srv: 3 },
      { title: "Editorial Posters", tag: "Creative", img: "assets/portfolio/pf-17.webp", srv: 0 },
      { title: "SQL & MIS Reporting", tag: "BI Data", img: "assets/portfolio/pf-13.webp", srv: 4 },
      { title: "Lead Generation Ads", tag: "Growth", img: "assets/portfolio/pf-09.webp", srv: 2 },
      { title: "Product Styling", tag: "Commercial", img: "assets/portfolio/pf-07.webp", srv: 1 }
    ];

    for (let c = 0; c < 4; c++) {
      const col = document.createElement("div");
      col.className = `feed-col feed-col-${c + 1} ${c % 2 === 0 ? "feed-col-up" : "feed-col-down"}`;
      const slice = [feedItems[c], feedItems[(c + 4) % 12], feedItems[(c + 8) % 12]];
      const doubled = [...slice, ...slice];
      col.innerHTML = doubled.map(item => `
        <div class="feed-card" data-srv="${item.srv}" title="View ${item.title}" role="button" tabindex="0">
          <div class="feed-card-top">${item.title}</div>
          <div class="feed-card-meta">
            <div class="feed-badges">
              <span class="badge-new">${item.tag}</span>
              <span class="badge-post">Service</span>
            </div>
            <span class="badge-arrow">&#8594;</span>
          </div>
          <div class="feed-card-img"><img src="${item.img}" alt="${item.title}" width="240" height="150" loading="lazy" decoding="async" /></div>
        </div>
      `).join("");
      heroFeedGrid.appendChild(col);
    }

    // ==================== 2. CAMERA LENS 5-SERVICE DIAL ====================
    const bladesGroup = document.getElementById("lensBlades");
    for (let i = 0; i < 9; i++) {
      const angle = i * 40;
      const blade = document.createElementNS("http://www.w3.org/2000/svg", "path");
      blade.setAttribute("d", "M 130 22 L 210 68 L 158 126 L 110 98 Z");
      blade.setAttribute("transform", `rotate(${angle} 130 130)`);
      bladesGroup.appendChild(blade);
    }

    let activeServiceIdx = 0;
    const dialTitle = document.getElementById("dialTitle");
    const dialCardImg = document.getElementById("dialCardImg");
    const dialCardNum = document.getElementById("dialCardNum");
    const dialCardHeading = document.getElementById("dialCardHeading");
    const dialCardDesc = document.getElementById("dialCardDesc");
    const dialCardTags = document.getElementById("dialCardTags");
    const apertureLens = document.getElementById("apertureLens");
    const dotBtns = document.querySelectorAll(".lens-dot-btn");
    const msPills = document.querySelectorAll(".ms-pill");

    function setServiceDial(idx) {
      activeServiceIdx = idx % OFFICIAL_SERVICES.length;
      const srv = OFFICIAL_SERVICES[activeServiceIdx];
      const dialSection = document.getElementById("services-dial");
      dialSection.style.background = srv.dialBg;
      dialSection.style.setProperty("--dial-accent", srv.accent);
      dotBtns.forEach((b, i) => b.classList.toggle("active", i === activeServiceIdx));
      msPills.forEach((p, i) => {
        p.classList.toggle("active", i === activeServiceIdx);
        p.style.background = i === activeServiceIdx ? srv.accent : "rgba(255, 255, 255, 0.14)";
        p.style.borderColor = i === activeServiceIdx ? srv.accent : "rgba(255, 255, 255, 0.25)";
      });
      const totalSrvs = Math.max(1, OFFICIAL_SERVICES.length);
      apertureLens.style.transform = `rotate(${activeServiceIdx * (360 / totalSrvs)}deg)`;
      dialTitle.textContent = srv.title;
      dialCardNum.textContent = `SERVICE ${srv.num} / ${String(totalSrvs).padStart(2, '0')}`;
      dialCardNum.style.color = srv.accent;
      dialCardHeading.textContent = srv.title;
      dialCardDesc.textContent = srv.shortDesc;
      dialCardImg.src = srv.img;
      dialCardImg.alt = srv.title;
      dialCardTags.innerHTML = srv.deliverables.slice(0, 4).map(t => `<span class="brand-tag">${t}</span>`).join("");
    }

    function nextServiceDial() {
      setServiceDial(activeServiceIdx + 1);
    }

    dotBtns.forEach(btn => btn.addEventListener("click", () => setServiceDial(Number(btn.dataset.idx))));
    msPills.forEach(pill => pill.addEventListener("click", () => setServiceDial(Number(pill.dataset.idx))));

    let dialInterval = setInterval(nextServiceDial, 3000);


    // ==================== 4. SPOTLIGHT ADVERTISEMENT CAROUSEL ====================
    const adSlides = document.querySelectorAll(".ad-slide");
    const adDots = document.querySelectorAll(".ad-dot");
    let currentAdIdx = 0;

    function showAdSlide(idx) {
      currentAdIdx = (idx + adSlides.length) % adSlides.length;
      adSlides.forEach((s, i) => s.classList.toggle("active", i === currentAdIdx));
      adDots.forEach((d, i) => d.classList.toggle("active", i === currentAdIdx));
    }

    function nextAdSlide() { showAdSlide(currentAdIdx + 1); }
    function prevAdSlide() { showAdSlide(currentAdIdx - 1); }

    adDots.forEach(dot => dot.addEventListener("click", () => showAdSlide(Number(dot.dataset.slide))));

    let adTimer = setInterval(nextAdSlide, 3000);


    // ==================== 5. POPULATE 5 DEDICATED SERVICE PAGES + INLINE ENQUIRE & CANCEL ====================
    let currentSrvDetailIdx = 0;
    const allServicesGrid = document.getElementById("allServicesGrid");

    function renderDedicatedServiceView(idx) {
      currentSrvDetailIdx = idx;
      if (!document.getElementById("serviceHeroTabs") || !allServicesGrid) return;
      const srv = OFFICIAL_SERVICES[idx];

      document.getElementById("serviceHeroTabs").innerHTML = OFFICIAL_SERVICES.map((s, i) => `
        <button type="button" class="ghost-btn" style="${i === idx ? 'background:' + s.accent + ';color:#111111;border-color:' + s.accent + ';font-weight:600;' : ''}" data-cf-act="renderDedicatedServiceView" data-cf-arg0="${i}">
          ${s.num}. ${s.title}
        </button>
      `).join("");

      const banner = document.getElementById("dedicatedSrvBanner");
      banner.style.background = `linear-gradient(180deg, rgba(10,19,50,0.68) 0%, rgba(10,19,50,0.88) 100%), url('${srv.img}') center/cover no-repeat`;
      banner.style.borderBottom = `5px solid ${srv.accent}`;
      document.getElementById("dSrvEyebrow").textContent = `OFFICIAL SERVICE ${srv.num} / 05 • CINE FRAME MEDIA`;
      document.getElementById("dSrvEyebrow").style.color = srv.accent;
      document.getElementById("dSrvTitle").textContent = srv.heroTitle;
      document.getElementById("dSrvPurpose").textContent = srv.purpose;

      allServicesGrid.innerHTML = OFFICIAL_SERVICES.map((item, i) => `
        <div class="service-detail-card" id="service-detail-${i}" style="${i === idx ? 'border:2px solid ' + item.accent + ';' : ''}">
          <div>
            <img src="${item.img}" alt="${item.title}" style="width:100%;height:190px;object-fit:cover;border-radius:16px;margin-bottom:16px;" />
            <span class="section-eyebrow">Official Service ${item.num}</span>
            <h3>${item.title}</h3>
            <p><strong>Purpose:</strong> ${item.purpose}</p>
            <div class="deliverable-tags">
              ${item.deliverables.map(d => `<span>${d}</span>`).join("")}
            </div>
          </div>
          <div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="gold-btn" data-cf-act="openInlineEnquire" data-cf-arg0="${i}">
                Enquire Now <span>&#8599;</span>
              </button>
              <button type="button" class="ghost-btn" data-cf-act="openRelatedWorksForService" data-cf-arg0="${i}">See Related Works &#8594;</button>
            </div>

            <!-- Inline Form on the Same Service Page (With Cancel Button) -->
            <div class="inline-srv-enquire" id="inlineSrvForm-${i}">
              <input aria-hidden="true" autocomplete="off" class="cf-hp-field" id="inSrvHp-${i}" name="website_url" tabindex="-1" type="text"/>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <strong style="font-size:13.5px;">Quick Enquiry: ${item.title}</strong>
                <button type="button" data-cf-act="closeInlineEnquire" data-cf-arg0="${i}" style="background:#FEE2E2;color:#B91C1C;border:none;border-radius:8px;padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;">
                  Cancel &times;
                </button>
              </div>
              <div class="form-row-2" style="margin-bottom:10px;">
                <input type="text" id="inSrvName-${i}" class="form-control" placeholder="Your Full Name *" />
                <input type="tel" id="inSrvPhone-${i}" class="form-control" placeholder="WhatsApp / Phone *" />
              </div>
              <input type="text" id="inSrvReq-${i}" class="form-control" style="margin-bottom:10px;" placeholder="Brief requirement & timeline..." />
              <div class="cf-turnstile-wrap"></div>
              <div class="dual-submit-grid">
                <button type="button" class="continue-btn" style="min-height:42px;padding:10px;" data-cf-act="submitInlineSrv" data-cf-arg0="${i}" data-cf-arg1="whatsapp">WhatsApp &#8599;</button>
                <button type="button" class="email-submit-btn" style="min-height:42px;padding:10px;" data-cf-act="submitInlineSrv" data-cf-arg0="${i}" data-cf-arg1="email">Email &#9993;</button>
              </div>
            </div>
          </div>
        </div>
      `).join("");
    }

    function openInlineEnquire(idx) {
      const box = document.getElementById(`inlineSrvForm-${idx}`);
      if (box) {
        box.classList.add("open");
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function closeInlineEnquire(idx) {
      const box = document.getElementById(`inlineSrvForm-${idx}`);
      if (box) box.classList.remove("open");
    }

    function submitInlineSrv(idx, mode) {
      const srv = OFFICIAL_SERVICES[idx].title;
      const box = document.getElementById(`inlineSrvForm-${idx}`);
      const hp = document.getElementById(`inSrvHp-${idx}`);
      if (hp && hp.value.trim() !== '') return;
      const name = document.getElementById(`inSrvName-${idx}`).value.trim();
      const phone = document.getElementById(`inSrvPhone-${idx}`).value.trim();
      const req = document.getElementById(`inSrvReq-${idx}`).value.trim() || "Please share quotation details.";
      if (!name || phone.replace(/\D/g, '').length < 10) {
        alert("Please enter your Name and a valid 10-digit Phone/WhatsApp number.");
        return;
      }
      const tsInp = box ? box.querySelector('input[name="cf-turnstile-response"]') : null;
      const attr = (typeof window.__cfGetAttribution === 'function') ? window.__cfGetAttribution() : {};
      try {
        fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.assign({
            name, phone, service: srv, notes: req, source: '/services-inline',
            website_url: hp ? hp.value : '',
            form_started_at: window.__cfFormLoadedAt || Date.now(),
            turnstileToken: tsInp ? tsInp.value : ''
          }, attr)),
          keepalive: true
        }).catch(function(){});
      } catch(e) {}
      const msg = `*Project Enquiry — ${srv}*
• Name: ${name}
• Phone: ${phone}
• Details: ${req}`;
      if (mode === "whatsapp") {
        window.open(`https://wa.me/919322018434?text=${encodeURIComponent(msg)}`, "_blank");
      } else {
        window.location.href = `mailto:cineframemedia.in@gmail.com?subject=${encodeURIComponent("Enquiry: " + srv)}&body=${encodeURIComponent(msg)}`;
      }
    }

    function openRelatedWorksForService(idx) {
      if (typeof window.openPortfolioForService === "function") window.openPortfolioForService(idx, "all");
    }
    renderDedicatedServiceView(0);

    const _pkgMount = document.getElementById("packagesPageMount"); if (_pkgMount && !_pkgMount.querySelector(".pricing-grid") && document.querySelector("#packages-home .pricing-grid")) { _pkgMount.innerHTML = document.querySelector("#packages-home .pricing-grid").outerHTML; }

    // ==================== 6. PACKAGE SELECTION -> PRE-FILLED CONTACT FORM ====================
    const serviceCards = document.querySelectorAll(".service-select-card");
    const serviceDropdown = document.getElementById("serviceDropdown");
    const budgetSelect = document.getElementById("budgetSelect");
    const selectedPlanBanner = document.getElementById("selectedPlanBanner");
    const selectedPlanText = document.getElementById("selectedPlanText");

    function selectPackageAndScroll(packageLabel, serviceName) {
      navigateTo("home");
      serviceDropdown.value = serviceName;
      budgetSelect.value = packageLabel;
      serviceCards.forEach(c => c.classList.toggle("selected", c.dataset.service === serviceName));
      selectedPlanText.textContent = `Selected: ${packageLabel} (${serviceName})`;
      selectedPlanBanner.classList.add("show");
      setTimeout(() => {
        scrollToSection("contact");
        document.getElementById("fullName").focus();
      }, 80);
    }

    function clearSelectedPlan() {
      selectedPlanBanner.classList.remove("show");
    }

    serviceCards.forEach(card => {
      card.addEventListener("click", () => {
        serviceCards.forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        serviceDropdown.value = card.dataset.service;
      });
    });

    serviceDropdown.addEventListener("change", () => {
      serviceCards.forEach(c => c.classList.toggle("selected", c.dataset.service === serviceDropdown.value));
    });

    // ==================== 7. LEGAL PAGES CONTENT (Privacy, Terms, Refund) ====================
    const LEGAL_DOCS = {
      privacy: {
        title: "Privacy Policy",
        heading: "How CINE FRAME MEDIA Collects, Uses & Protects Your Information",
        body: "<strong>1. Information We Collect:</strong> CINE FRAME MEDIA (https://cineframemedia.in) collects only the details you voluntarily submit through our enquiry forms, email (cineframemedia.in@gmail.com), or official WhatsApp channel—such as your name, phone number, email address, brand name, and project brief.<br/><br/><strong>2. Strict Purpose Limitation:</strong> Your information is used solely to contact you regarding your enquiry, prepare formal quotations, execute contracted projects, and issue billing records. We never sell, rent, spam, or share your contact details or confidential project files with unauthorized third parties.<br/><br/><strong>3. Data Security &amp; Anti-Spam Protection:</strong> We implement form verification checks and access controls to protect submitted data in alignment with applicable Indian data protection standards (including the Digital Personal Data Protection Act).<br/><br/><strong>4. Your Rights &amp; Removal Requests:</strong> You may request access to, correction of, or deletion of your enquiry records at any time by writing to cineframemedia.in@gmail.com."
      },
      terms: {
        title: "Terms & Conditions",
        heading: "Scope of Work, Approvals, Intellectual Property & Liability",
        body: "<strong>1. Engagement &amp; Scope:</strong> All projects commence only after written confirmation of scope, timeline, deliverables, and pricing via an official CINE FRAME MEDIA quotation. Requests outside the agreed scope are quoted separately.<br/><br/><strong>2. Client Responsibilities &amp; Approvals:</strong> Clients are responsible for providing accurate brand assets, product data, legal copy, and timely feedback. CINE FRAME MEDIA is not liable for copyright, trademark, or regulatory claims arising from materials supplied by the client.<br/><br/><strong>3. Revisions &amp; Intellectual Property:</strong> Standard revision rounds are defined in each proposal. Upon full and final invoice settlement, ownership of final approved creative assets, custom source code, and reports transfers to the client, while CINE FRAME MEDIA retains the right to showcase non-confidential work in its portfolio unless a written NDA states otherwise.<br/><br/><strong>4. Third-Party Platforms &amp; Limitation of Liability:</strong> Third-party services (including Cloudflare, Meta Ads, Google Ads, WhatsApp, hosting providers, and payment gateways) are governed by their respective terms and uptime. CINE FRAME MEDIA's total liability for any engagement shall not exceed the service fees actually paid by the client for that specific milestone."
      },
      refund: {
        title: "Refund & Cancellation Policy",
        heading: "Milestone Billing, Shoot Bookings & Cancellation Terms",
        body: "<strong>1. Advance Deposits &amp; Discovery:</strong> Project kickoff deposits allocate dedicated creative, production, or engineering hours and are non-refundable once discovery, concept work, or setup begins.<br/><br/><strong>2. Milestone-Based Reconciliation:</strong> If a project is paused or cancelled in writing prior to the next milestone, work completed up to that date is billed proportionally and any unused advance balance for unstarted phases is reconciled transparently.<br/><br/><strong>3. Shoots &amp; Paid Ad Spend:</strong> Confirmed photography/videography shoot dates require at least 48 hours' notice for rescheduling. Advertising budgets paid directly to Meta, Google, or third-party platforms are strictly non-refundable and governed by those platforms."
      }
    };

    function openLegalPage(key) {
      const doc = LEGAL_DOCS[key] || LEGAL_DOCS.privacy;
      document.getElementById("legalPageTitle").textContent = doc.title;
      document.getElementById("legalContentCard").innerHTML = `
        <span class="section-eyebrow">CINE FRAME MEDIA &bull; Official Policy</span>
        <h3>${doc.heading}</h3>
        <p>${doc.body}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="gold-btn" data-cf-act="navigateTo" data-cf-arg0="home" type="button">Back to Homepage &#8594;</button>
          <a href="mailto:cineframemedia.in@gmail.com" class="ghost-btn">Contact Official Email</a>
        </div>
      `;
      navigateTo("legal");
    }

    // ==================== 8. NAVIGATION, DRAWER, MODAL & WHATSAPP SUBMIT ====================
    const CF_PAGE_PATHS = {
      home: "/",
      services: "/services",
      portfolio: "/works",
      packages: "/packages",
      about: "/about",
      blogs: "/blogs",
      careers: "/careers",
      contact: "/contact",
      legal: "/legal"
    };
    const CF_PAGE_TITLES = {
      home: "CINE FRAME MEDIA — Creative, Digital & Data Agency",
      services: "Services — CINE FRAME MEDIA",
      portfolio: "Our Works & Portfolio — CINE FRAME MEDIA",
      packages: "Packages & Pricing — CINE FRAME MEDIA",
      about: "About Us & Team — CINE FRAME MEDIA",
      blogs: "Insights & Blogs — CINE FRAME MEDIA",
      careers: "Careers — CINE FRAME MEDIA",
      contact: "Contact Us — CINE FRAME MEDIA",
      legal: "Legal — CINE FRAME MEDIA"
    };

    function navigateTo(pageName, sectionId = null, skipHistory = false) {
      document.querySelectorAll(".page-view").forEach(p => p.classList.remove("active"));
      const target = document.getElementById(`page-${pageName}`);
      if (target) target.classList.add("active");

      document.querySelectorAll("#mainNav a, #drawerLinks a").forEach(a => {
        a.classList.toggle("active", a.dataset.nav === pageName);
      });

      if (CF_PAGE_TITLES[pageName]) document.title = CF_PAGE_TITLES[pageName];
      if (typeof window.gtag === "function" && window.__cfGa4Id) {
        try { window.gtag("event", "page_view", { page_path: CF_PAGE_PATHS[pageName] || "/", page_title: document.title }); } catch (e) {}
      }

      if (!skipHistory && window.history && typeof window.history.pushState === "function") {
        let nextUrl = CF_PAGE_PATHS[pageName] || "/";
        if (pageName === "home" && sectionId) nextUrl = "/#" + sectionId;
        if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
          window.history.pushState({ page: pageName, sectionId: sectionId || null }, "", nextUrl);
        }
      }

      if (sectionId) {
        setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }

    window.__cfPendingServiceIdx = 0;
    window.__cfPendingPortfolioIdx = 0;
    window.__cfPendingPortfolioCat = "all";

    function openServiceByIndex(idx, skipHistory = false) {
      const safeIdx = Number.isInteger(idx) ? idx : 0;
      window.__cfPendingServiceIdx = safeIdx;
      navigateTo("services", null, true);
      if (!skipHistory && window.history && typeof window.history.pushState === "function") {
        const nextUrl = safeIdx > 0 ? "/services?s=" + safeIdx : "/services";
        if (window.location.pathname + window.location.search !== nextUrl) {
          window.history.pushState({ page: "services", s: safeIdx }, "", nextUrl);
        }
      }
      if (typeof window.__cfSendServicePage === "function") {
        window.__cfSendServicePage(safeIdx);
      }
    }

    function openPortfolioForService(idx = 0, category = "all", skipHistory = false) {
      const safeIdx = Number.isInteger(idx) ? idx : 0;
      window.__cfPendingPortfolioIdx = safeIdx;
      window.__cfPendingPortfolioCat = category || "all";
      navigateTo("portfolio", null, true);
      if (!skipHistory && window.history && typeof window.history.pushState === "function") {
        const params = new URLSearchParams();
        if (safeIdx > 0) params.set("s", String(safeIdx));
        if (category && category !== "all") params.set("cat", category);
        const q = params.toString();
        const nextUrl = q ? "/works?" + q : "/works";
        if (window.location.pathname + window.location.search !== nextUrl) {
          window.history.pushState({ page: "portfolio", s: safeIdx, cat: category || "all" }, "", nextUrl);
        }
      }
      if (typeof window.__cfSendPortfolioPage === "function") {
        window.__cfSendPortfolioPage(safeIdx, category || "all");
      }
    }

    function openActiveServicePage() {
      openServiceByIndex(activeServiceIdx);
    }

    function openBlurEnquireModal(detail, serviceName) {
      const srv = serviceName || (/digital marketing|silver|gold|platinum/i.test(detail || "") ? "Digital Marketing & Advertising" : "General Enquiry");
      if (typeof window.cfOpenEnquiry === "function") {
        window.cfOpenEnquiry(srv, detail || "");
      } else {
        selectPackageAndScroll(detail || "Need Custom Quotation", srv);
      }
    }

    function openMobileDrawer() {
      document.getElementById("mobileDrawer").classList.add("open");
      document.getElementById("drawerBackdrop").classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeMobileDrawer() {
      document.getElementById("mobileDrawer").classList.remove("open");
      document.getElementById("drawerBackdrop").classList.remove("open");
      document.body.style.overflow = "";
    }

    document.getElementById("mobileMenuBtn").addEventListener("click", openMobileDrawer);

    const detailModal = document.getElementById("detailModal");
    function openWorkModal(workIdx) {
      const w = PORTFOLIO_WORKS[workIdx];
      document.getElementById("modalImg").src = w.img;
      document.getElementById("modalCat").textContent = `${w.category} • ${w.label}`;
      document.getElementById("modalTitle").textContent = w.title;
      document.getElementById("modalDesc").textContent = w.desc;
      document.getElementById("modalWaBtn").href = `https://wa.me/919322018434?text=${encodeURIComponent('Hi CINE FRAME MEDIA, I liked your "' + w.title + '" showcase and want to start a similar project.')}`;
      detailModal.classList.add("open");
    }

    function closeModal() {
      detailModal.classList.remove("open");
    }

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    detailModal.addEventListener("click", e => { if (e.target === detailModal) closeModal(); });

    function toggleFaq(btn) {
      btn.parentElement.classList.toggle("open");
    }

(function(){
  const root=document.documentElement;
  const toggle=document.getElementById('themeToggle');
  const SERVICE_SLUGS=[
    'services/graphic-design.html',
    'services/photography-videography.html',
    'services/digital-marketing.html',
    'services/web-development.html',
    'services/data-analytics.html'
  ];

  function currentTheme(){
    return root.getAttribute('data-theme')==='dark'?'dark':'light';
  }

  function applyTheme(theme, persist){
    const safe=theme==='dark'?'dark':'light';
    root.setAttribute('data-theme',safe);
    if(toggle){
      toggle.innerHTML=safe==='dark'?'&#9790;':'&#9788;';
      toggle.setAttribute('aria-label',safe==='dark'?'Switch to light theme':'Switch to dark theme');
      toggle.title=safe==='dark'?'Switch to Light Mode':'Switch to Dark Mode';
    }
    if(persist){try{localStorage.setItem('cf-theme',safe);}catch(e){}}
    document.querySelectorAll('#cf-services-frame,#cf-portfolio-frame').forEach(frame=>{
      if(frame && frame.getAttribute('src') && frame.contentWindow){
        frame.contentWindow.postMessage({type:'cf-theme',theme:safe},'*');
      }
    });
  }

  let saved='light';
  try{saved=localStorage.getItem('cf-theme')||'light';}catch(e){}
  applyTheme(saved,false);
  if(toggle){
    toggle.addEventListener('click',()=>{
      applyTheme(currentTheme()==='dark'?'light':'dark',true);
    });
  }

  function loadServiceFrame(idx){
    const safeIdx = Number.isInteger(idx) && idx >= 0 && idx < SERVICE_SLUGS.length ? idx : 0;
    window.__cfPendingServiceIdx = safeIdx;
    const frame = document.getElementById('cf-services-frame');
    if(!frame) return;
    const targetUrl = SERVICE_SLUGS[safeIdx] + '?embed=1&theme=' + currentTheme();
    if(frame.dataset.loadedSlug !== SERVICE_SLUGS[safeIdx]){
      frame.dataset.loadedSlug = SERVICE_SLUGS[safeIdx];
      frame.src = targetUrl;
    } else if(frame.contentWindow){
      frame.contentWindow.postMessage({type:'cf-theme', theme:currentTheme()}, '*');
    }
  }

  function loadPortfolioFrame(idx, category){
    const safeIdx = Number.isInteger(idx) && idx >= 0 && idx < SERVICE_SLUGS.length ? idx : 0;
    const cat = category || 'all';
    window.__cfPendingPortfolioIdx = safeIdx;
    window.__cfPendingPortfolioCat = cat;
    const frame = document.getElementById('cf-portfolio-frame');
    if(!frame) return;
    if(!frame.getAttribute('src')){
      frame.src = 'embeds/portfolio.html?index=' + safeIdx + '&category=' + encodeURIComponent(cat) + '&theme=' + currentTheme();
      frame.addEventListener('load', function(){
        if(frame.contentWindow){
          frame.contentWindow.postMessage({type:'cf-set-page', page:'portfolio', index:window.__cfPendingPortfolioIdx||0, category:window.__cfPendingPortfolioCat||'all', theme:currentTheme()}, '*');
        }
      }, {once:true});
    } else if(frame.contentWindow){
      frame.contentWindow.postMessage({type:'cf-set-page', page:'portfolio', index:safeIdx, category:cat, theme:currentTheme()}, '*');
    }
  }

  window.__cfSendServicePage = function(idx){ loadServiceFrame(idx); };
  window.__cfSendPortfolioPage = function(idx, category){ loadPortfolioFrame(idx, category); };

  window.addEventListener('message',event=>{
    const d=event.data||{};
    if(d.type==='cf-embed-height' && Number.isFinite(d.height)){
      const srvFrame=document.getElementById('cf-services-frame');
      const pfFrame=document.getElementById('cf-portfolio-frame');
      const frame = event.source===srvFrame?.contentWindow ? srvFrame
        : event.source===pfFrame?.contentWindow ? pfFrame : null;
      if(frame){
        frame.style.height = Math.max(420, Math.min(12000, Math.ceil(d.height))) + 'px';
      }
    }
    if(d.type==='cf-open-portfolio'){
      if(typeof window.openPortfolioForService==='function'){
        window.openPortfolioForService(Number.isInteger(d.index)?d.index:0, d.category||'all');
      }
    }
    if(d.type==='cf-open-services'){
      if(typeof window.openServiceByIndex==='function'){
        window.openServiceByIndex(Number.isInteger(d.index)?d.index:0);
      }
    }
    if(d.type==='cf-inner-page' && (d.page==='services'||d.page==='portfolio')){
      if(typeof originalNavigate==='function') originalNavigate.call(window,d.page);
    }
  });

  const originalNavigate=window.navigateTo;
  if(typeof originalNavigate==='function'){
    window.navigateTo=function(pageName,sectionId=null,skipHistory=false){
      const result=originalNavigate.call(this,pageName,sectionId,skipHistory);
      if(pageName==='services') loadServiceFrame(window.__cfPendingServiceIdx||0);
      if(pageName==='portfolio') loadPortfolioFrame(window.__cfPendingPortfolioIdx||0, window.__cfPendingPortfolioCat||'all');
      applyTheme(currentTheme(),false);
      return result;
    };
  }

  // Handle clean SPA paths (/services, /works, /packages, /about, /blogs, /careers, /contact, /legal) + legacy hash links
  function handleInitialRoute(fromPop){
    const skipHist = fromPop === true;
    const h = (location.hash || '').replace(/^#/, '');
    const path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    const qp = new URLSearchParams(location.search || '');

    if(h){
      const pfMatch = h.match(/^portfolio\/(\d+)(?:\/(.*))?$/);
      if(pfMatch){
        const idx = parseInt(pfMatch[1], 10);
        const cat = pfMatch[2] ? decodeURIComponent(pfMatch[2]) : 'all';
        if(typeof window.openPortfolioForService==='function') window.openPortfolioForService(idx, cat, skipHist);
        return;
      }
      const srvMatch = h.match(/^services\/(\d+)$/);
      if(srvMatch){
        if(typeof window.openServiceByIndex==='function') window.openServiceByIndex(parseInt(srvMatch[1], 10), skipHist);
        return;
      }
      if(['services','portfolio','packages','about','blogs','careers','legal'].includes(h)){
        if(typeof window.navigateTo==='function') window.navigateTo(h, null, skipHist);
        return;
      } else if(h === 'contact-page'){
        if(typeof window.navigateTo==='function') window.navigateTo('contact', null, skipHist);
        return;
      } else if(h === 'contact'){
        if(typeof window.navigateTo==='function') window.navigateTo('home', 'contact', true);
        return;
      } else if(h === 'home'){
        if(typeof window.navigateTo==='function') window.navigateTo('home', null, skipHist);
        return;
      }
    }

    if(path === '/services'){
      const sIdx = parseInt(qp.get('s') || '0', 10) || 0;
      if(typeof window.openServiceByIndex==='function') window.openServiceByIndex(sIdx, true);
    } else if(path === '/works' || path === '/portfolio'){
      const sIdx = parseInt(qp.get('s') || '0', 10) || 0;
      const cat = qp.get('cat') || 'all';
      if(typeof window.openPortfolioForService==='function') window.openPortfolioForService(sIdx, cat, true);
    } else if(['/packages','/about','/blogs','/careers','/contact','/legal'].includes(path)){
      if(typeof window.navigateTo==='function') window.navigateTo(path.slice(1), null, true);
    } else if(path === '/contact-page'){
      if(typeof window.navigateTo==='function') window.navigateTo('contact', null, true);
    } else if(skipHist){
      if(typeof window.navigateTo==='function') window.navigateTo('home', null, true);
    }
  }
  window.addEventListener('DOMContentLoaded', function(){ handleInitialRoute(false); });
  window.addEventListener('hashchange', function(){ handleInitialRoute(false); });
  window.addEventListener('popstate', function(){ handleInitialRoute(true); });
})();

(function(){
 const modal=document.getElementById('cf-global-enquiry'),form=document.getElementById('cf-global-enquiry-form');
 const service=document.getElementById('cf-e-service'),budget=document.getElementById('cf-e-budget'),notes=document.getElementById('cf-e-notes');let previousFocus=null;
 function open(serviceName,detail){
   previousFocus=document.activeElement;
   if(serviceName && [...service.options].some(o=>o.value===serviceName||o.text===serviceName)){ const m=[...service.options].find(o=>o.value===serviceName||o.text===serviceName); if(m) service.value=m.value; }
   if(detail){
     if(budget){ if(/silver|6,999/i.test(detail)) budget.value='Silver Package (₹6,999)'; else if(/gold|9,999/i.test(detail)) budget.value='Gold Package (₹9,999)'; else if(/platinum|12,999/i.test(detail)) budget.value='Platinum Package (₹12,999)'; }
     if(!notes.value.includes(detail)){ notes.value=detail+(notes.value?'\n'+notes.value:''); }
   }
   modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('cf-modal-open');
   setTimeout(()=>document.getElementById('cf-e-name').focus(),30);
 }
 function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('cf-modal-open');if(previousFocus&&previousFocus.focus)previousFocus.focus()}
 window.cfOpenEnquiry=open;
 document.querySelectorAll('[data-cf-close]').forEach(el=>el.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close()});
 window.addEventListener('message',e=>{
   const d=e.data||{};
   if(d.type==='cf-open-enquiry') open(d.service||'General Enquiry',d.detail||'');
 });
 function data(){return{name:document.getElementById('cf-e-name').value.trim(),phone:document.getElementById('cf-e-phone').value.trim(),company:document.getElementById('cf-e-company').value.trim()||'Not specified',email:document.getElementById('cf-e-email').value.trim()||'Not provided',service:service.value,budget:budget.value,notes:notes.value.trim()}}
 function msg(p){return['Hello CINE FRAME MEDIA,','','Project Enquiry','Name: '+p.name,'Phone: '+p.phone,'Company: '+p.company,'Email: '+p.email,'Service: '+p.service,'Budget: '+p.budget,'Requirements: '+p.notes].join('\n')}
 // Unified frontend submission handled in cf-v6-master-controller
 const emailBtn=document.getElementById('cf-enquiry-email');if(emailBtn){emailBtn.addEventListener('click',()=>{if(!form.reportValidity())return;const p=data();location.href='mailto:cineframemedia.in@gmail.com?subject='+encodeURIComponent('Project Enquiry: '+p.service+' — '+p.name)+'&body='+encodeURIComponent(msg(p))});}
})();

(function(){
 const heroModal=document.getElementById('cf-hero-preview');
 const heroImg=document.getElementById('cf-hero-preview-img');
 const heroTitle=document.getElementById('cf-hero-preview-title');
 let heroService=0, lastFocus=null;
 function openHero(card){
   const img=card.querySelector('img'); if(!img)return;
   heroService=Number(card.dataset.srv||0); lastFocus=document.activeElement;
   heroImg.src=img.currentSrc||img.src; heroImg.alt=img.alt||'CINE FRAME MEDIA selected work';
   heroTitle.textContent=card.querySelector('.feed-card-top')?.textContent?.trim()||img.alt||'Selected Work';
   heroModal.classList.add('open');heroModal.setAttribute('aria-hidden','false');
   document.body.classList.add('cf-hero-preview-open');
 }
 function closeHero(){
   heroModal.classList.remove('open');heroModal.setAttribute('aria-hidden','true');
   document.body.classList.remove('cf-hero-preview-open');
   if(lastFocus&&lastFocus.focus)lastFocus.focus();
 }
 document.addEventListener('click',function(e){
   const card=e.target.closest('.hero-feed-grid .feed-card');
   if(card){e.preventDefault();e.stopImmediatePropagation();openHero(card);}
 },true);
 document.addEventListener('keydown',function(e){
   if(e.key==='Escape'&&heroModal.classList.contains('open'))closeHero();
   if((e.key==='Enter'||e.key===' ')&&document.activeElement?.matches('.hero-feed-grid .feed-card')){e.preventDefault();openHero(document.activeElement);}
 },true);
 heroModal.querySelectorAll('[data-cf-hero-close]').forEach(x=>x.addEventListener('click',closeHero));
 document.getElementById('cf-hero-preview-visit').addEventListener('click',function(){
   closeHero();
   if(typeof window.openPortfolioForService==='function'){
     window.openPortfolioForService(heroService, 'all');
   } else if(typeof window.navigateTo==='function'){
     window.navigateTo('portfolio');
   }
 });
 // Primary enquiry CTAs open the unified enquiry modal with the right pre-selected service.
 document.addEventListener('click',function(e){
   const el=e.target.closest('button,a,[role="button"]'); if(!el)return;
   if(el.closest('#cf-global-enquiry,#cf-hero-preview,#cf-parent-lightbox,#contact'))return;
   // Let explicit inline handler"openBlurEnquireModal(...)" handle its own exact package detail
   if((el.getAttribute('onclick')||'').includes('openBlurEnquireModal')) return;
   const label=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
   if(/^(start a project|enquire now|enquiry now|book a video shoot|book a shoot|enquire about branding|request bi demo)(\s*[↗→]*)$/.test(label)){
     e.preventDefault();
     e.stopImmediatePropagation();
     let srv='General Enquiry', detail='';
     if(/video shoot|book a shoot/.test(label)) srv='Photography, Videography & Video Editing';
     else if(/branding/.test(label)) srv='Graphic Design & Brand Identity';
     else if(/bi demo/.test(label)) srv='Data Analytics & Business Intelligence';
     if(el.closest('#mobileDrawer') && typeof window.closeMobileDrawer==='function') window.closeMobileDrawer();
     if(window.cfOpenEnquiry) window.cfOpenEnquiry(srv, detail);
   }
 },true);
 // Route wall scroll out of its full-screen canvas so the website remains naturally scrollable.
 window.addEventListener('message',function(e){
   const d=e.data||{};
   if(d.type==='cf-wall-scroll'&&Number.isFinite(d.delta)){
     window.scrollBy({top:d.delta,behavior:'instant'});
   }
   if(d.type==='cf-reels-height'&&Number.isFinite(d.height)){
     const f=document.getElementById('cf-reels-frame');
     if(f)f.style.height=Math.max(540,Math.min(1600,d.height))+'px';
   }
 });
 // Improve lens keyboard activation.
 const lens=document.getElementById('apertureLens');
 if(lens)lens.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();window.nextServiceDial&&window.nextServiceDial();}});
})();

(function(){
  const overlay = document.getElementById('cf-parent-lightbox');
  const imgEl = document.getElementById('cf-plb-img');
  const catEl = document.getElementById('cf-plb-cat');
  const titleEl = document.getElementById('cf-plb-title');
  const posEl = document.getElementById('cf-plb-pos');
  const prevBtn = document.getElementById('cf-plb-prev');
  const nextBtn = document.getElementById('cf-plb-next');
  const enqBtn = document.getElementById('cf-plb-enq');
  let items = [], idx = 0, lastFocus = null;

  function render(){
    const item = items[idx];
    if(!item) return;
    imgEl.src = item.img;
    imgEl.alt = item.title || 'CINE FRAME MEDIA Portfolio Work';
    catEl.textContent = [item.srvTitle, item.cat].filter(Boolean).join(' • ');
    titleEl.textContent = item.title || 'Selected Work';
    posEl.textContent = (idx + 1) + ' / ' + items.length;
    const multi = items.length > 1;
    prevBtn.style.display = multi ? '' : 'none';
    nextBtn.style.display = multi ? '' : 'none';
  }
  function open(list, startIdx){
    if(!Array.isArray(list) || !list.length) return;
    items = list;
    idx = ((startIdx || 0) % items.length + items.length) % items.length;
    lastFocus = document.activeElement;
    render();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cf-plb-open');
  }
  function close(){
    if(!overlay.classList.contains('open')) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cf-plb-open');
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(delta){
    if(items.length <= 1) return;
    idx = (idx + delta + items.length) % items.length;
    render();
  }
  overlay.querySelectorAll('[data-cf-plb-close]').forEach(el => el.addEventListener('click', close));
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  enqBtn.addEventListener('click', () => {
    const cur = items[idx];
    close();
    if(typeof window.cfOpenEnquiry === 'function' && cur){
      window.cfOpenEnquiry(cur.srvTitle || 'General Enquiry', 'Similar to Portfolio Work: ' + (cur.title || cur.cat || ''));
    }
  });
  document.addEventListener('keydown', e => {
    if(!overlay.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') step(-1);
    if(e.key === 'ArrowRight') step(1);
  });
  window.addEventListener('message', e => {
    const d = e.data || {};
    if(d.type === 'cf-open-lightbox' && Array.isArray(d.items)){
      open(d.items, d.index || 0);
    }
  });
})();

(function(){
  // 1. Scroll-Based Reveal Observer
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('cf-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    document.querySelectorAll('.cf-reveal').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.cf-reveal').forEach(function(el){ el.classList.add('cf-in'); });
  }

  // 2. Helpers
  function validPhone(p){
    var digits = (p || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
  }
  function validEmail(e){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((e || '').trim());
  }
  function esc(s){
    return String(s || '').replace(/[&<>"']/g, function(ch){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]; });
  }
  function showToast(msg){
    var toast = document.getElementById('toastBanner');
    if(!toast) return;
    var tt = document.getElementById('toastText');
    if(tt) tt.textContent = msg;
    toast.classList.add('show');
    setTimeout(function(){ toast.classList.remove('show'); }, 4200);
  }
  function showThankYou(statusEl, name){
    statusEl.className = 'cf-submit-status ok';
    statusEl.innerHTML = '<strong>✓ Thank you, ' + esc(name) + '!</strong> We\'ve received your enquiry at <strong>CineFrame Media</strong>. Our team will review your brief and get back to you within 24 working hours.';
  }

  function postJsonForm(url, payload, formEl, statusEl, submitBtn, onOk) {
    var origHtml = submitBtn ? submitBtn.innerHTML : '';
    if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; }
    if(statusEl){ statusEl.className = 'cf-submit-status'; statusEl.textContent = ''; }
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function(r){ return r.json().then(function(d){ return { ok: r.ok, data: d }; }); })
      .then(function(res){
        if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
        if(!res.ok || !res.data || !res.data.ok){
          if(statusEl){
            statusEl.className = 'cf-submit-status err';
            statusEl.textContent = (res.data && res.data.error) || 'Could not submit. Please try again.';
          }
          return;
        }
        onOk(res.data);
      }).catch(function(){
        if(submitBtn){ submitBtn.disabled = false; submitBtn.innerHTML = origHtml; }
        if(statusEl){
          statusEl.className = 'cf-submit-status err';
          statusEl.textContent = 'Network error. Please check your connection and try again.';
        }
      });
  }

  function getTurnstileToken(formEl){
    var inp = formEl ? formEl.querySelector('input[name="cf-turnstile-response"]') : null;
    return inp ? inp.value : '';
  }


  function clearFormFieldErrors(form) {
    if (!form) return;
    form.querySelectorAll('.cf-field-error').forEach(function(el){ el.remove(); });
    form.querySelectorAll('.cf-input-error').forEach(function(el){ el.classList.remove('cf-input-error'); });
  }
  function showFormFieldError(inputEl, msg) {
    if (!inputEl) return;
    inputEl.classList.add('cf-input-error');
    var err = document.createElement('span');
    err.className = 'cf-field-error';
    err.textContent = msg;
    inputEl.insertAdjacentElement('afterend', err);
    inputEl.focus();
  }

  var cfFormLoadedAt = window.__cfFormLoadedAt = Date.now();
  // 3. Home Page Form (#enquiryForm)
  var mainForm = document.getElementById('enquiryForm');
  if(mainForm){
    mainForm.addEventListener('submit', function(e){
      e.preventDefault();
      e.stopImmediatePropagation();
      var status = document.getElementById('mainFormStatus');
      var hp = document.getElementById('hpWebsite');
      if(hp && hp.value.trim() !== '') return;

      var name = document.getElementById('fullName').value.trim();
      var email = document.getElementById('emailInput').value.trim();
      var phone = document.getElementById('phoneInput').value.trim();
      var company = (document.getElementById('companyName')?.value || '').trim() || 'Not specified';
      var service = (document.getElementById('serviceDropdown')?.value || 'General Enquiry');
      var budget = (document.getElementById('budgetSelect')?.value || 'Need Custom Quotation');
      var notes = document.getElementById('reqDesc').value.trim();

      clearFormFieldErrors(mainForm);
      if(!name){ showFormFieldError(document.getElementById('fullName'), 'Please enter your full name.'); return; }
      if(!email || !validEmail(email)){ showFormFieldError(document.getElementById('emailInput'), 'Please enter a valid email address.'); return; }
      if(!validPhone(phone)){ showFormFieldError(document.getElementById('phoneInput'), 'Please enter a valid 10-digit mobile number.'); return; }
      if(!notes){ showFormFieldError(document.getElementById('reqDesc'), 'Please enter brief project details.'); return; }

      var btn = mainForm.querySelector('button[type="submit"]');
      postJsonForm('/api/enquiry', {
        name: name, email: email, phone: phone, company: company,
        service: service, budget: budget, notes: notes,
        source: '/#contact', website_url: hp ? hp.value : '', form_started_at: cfFormLoadedAt,
        turnstileToken: getTurnstileToken(mainForm),
        utm_source: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_source : ''), utm_medium: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_medium : ''), utm_campaign: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_campaign : ''), referrer: (window.__cfGetAttribution ? window.__cfGetAttribution().referrer : ''), landing_path: (window.__cfGetAttribution ? window.__cfGetAttribution().landing_path : '')
      }, mainForm, status, btn, function(){
        mainForm.reset();
        if(typeof window.showCenterThankYou === 'function') window.showCenterThankYou(name);
        else showThankYou(status, name);
      });
    }, true);
  }

  // 4. Global Enquiry Modal Form (#cf-global-enquiry-form)
  var modalForm = document.getElementById('cf-global-enquiry-form');
  if(modalForm){
    modalForm.addEventListener('submit', function(e){
      e.preventDefault();
      e.stopImmediatePropagation();
      var status = document.getElementById('modalFormStatus');
      var hp = document.getElementById('cf-e-hp');
      if(hp && hp.value.trim() !== '') return;

      var name = document.getElementById('cf-e-name').value.trim();
      var email = document.getElementById('cf-e-email').value.trim();
      var phone = document.getElementById('cf-e-phone').value.trim();
      var company = (document.getElementById('cf-e-company')?.value || '').trim() || 'Not specified';
      var service = (document.getElementById('cf-e-service')?.value || 'General Enquiry');
      var budget = (document.getElementById('cf-e-budget')?.value || 'Need Custom Quotation');
      var notes = document.getElementById('cf-e-notes').value.trim();

      clearFormFieldErrors(modalForm);
      if(!name){ showFormFieldError(document.getElementById('cf-e-name'), 'Please enter your full name.'); return; }
      if(!email || !validEmail(email)){ showFormFieldError(document.getElementById('cf-e-email'), 'Please enter a valid email address.'); return; }
      if(!validPhone(phone)){ showFormFieldError(document.getElementById('cf-e-phone'), 'Please enter a valid 10-digit mobile number.'); return; }
      if(!notes){ showFormFieldError(document.getElementById('cf-e-notes'), 'Please enter brief project details.'); return; }

      var btn = modalForm.querySelector('button[type="submit"]');
      postJsonForm('/api/enquiry', {
        name: name, email: email, phone: phone, company: company,
        service: service, budget: budget, notes: notes,
        source: '/modal', website_url: hp ? hp.value : '', form_started_at: cfFormLoadedAt,
        turnstileToken: getTurnstileToken(modalForm),
        utm_source: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_source : ''), utm_medium: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_medium : ''), utm_campaign: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_campaign : ''), referrer: (window.__cfGetAttribution ? window.__cfGetAttribution().referrer : ''), landing_path: (window.__cfGetAttribution ? window.__cfGetAttribution().landing_path : '')
      }, modalForm, status, btn, function(){
        modalForm.reset();
        if(typeof window.showCenterThankYou === 'function') window.showCenterThankYou(name);
        else showThankYou(status, name);
      });
    }, true);
  }

  // 5. Footer Newsletter Form (#footerNewsletterForm)
  var newsForm = document.getElementById('footerNewsletterForm');
  if(newsForm){
    newsForm.addEventListener('submit', function(e){
      e.preventDefault();
      var inp = document.getElementById('footerNewsletterEmail');
      var st = document.getElementById('footerNewsletterStatus');
      var val = (inp ? inp.value : '').trim();
      if(!validEmail(val)){
        if(st){ st.textContent = 'Please enter a valid email address.'; st.className = 'cf-footer-news-status err'; }
        return;
      }
      var btn = newsForm.querySelector('button[type="submit"]');
      if(btn){ btn.disabled = true; }
      fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ email: val, website_url: (document.getElementById('nlHp') ? document.getElementById('nlHp').value : ''), form_started_at: cfFormLoadedAt, turnstileToken: getTurnstileToken(newsForm) }, window.__cfGetAttribution ? window.__cfGetAttribution() : {}))
      }).then(function(r){ return r.json().then(function(d){ return { ok: r.ok, data: d }; }); })
        .then(function(res){
          if(btn) btn.disabled = false;
          if(!res.ok || !res.data || !res.data.ok){
            if(st){ st.textContent = (res.data && res.data.error) || 'Could not subscribe.'; st.className = 'cf-footer-news-status err'; }
            return;
          }
          if(st){ st.textContent = '✓ Thanks for joining CineFrame Media! We\'ll keep you in the loop.'; st.className = 'cf-footer-news-status ok'; }
          newsForm.reset();
        }).catch(function(){
          if(btn) btn.disabled = false;
          if(st){ st.textContent = 'Network error. Please try again.'; st.className = 'cf-footer-news-status err'; }
        });
    });
  }

  // 6. Client Stories Carousel Controller
  var slides = document.querySelectorAll('.cf-stories-slide');
  var dots = document.querySelectorAll('.cf-story-dot');
  var activeStory = 0;
  function showStorySlide(idx){
    if(!slides.length) return;
    activeStory = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach(function(s, i){ s.classList.toggle('active', i === activeStory); });
    dots.forEach(function(d, i){
      d.classList.toggle('active', i === activeStory);
      d.setAttribute('aria-selected', i === activeStory ? 'true' : 'false');
    });
  }
  dots.forEach(function(dot){
    dot.addEventListener('click', function(){
      showStorySlide(parseInt(dot.getAttribute('data-slide') || '0', 10));
    });
  });
})();

(function () {
  const DOSSIERS = [
    {"idx": 0, "slug": "graphic-design", "num": "01", "title": "Graphic Design & Brand Identity", "summary": "We build cohesive brand identity systems—from logo & brand marks and typography rules to packaging and marketing print creatives—so your business earns trust at first glance.", "heroImg": "../assets/portfolio/pf-06.webp", "theme": {"accent": "#D97706", "dark": "#B45309", "soft": "rgba(217, 119, 6, 0.24)", "tint": "#FFFBEB"}, "who": ["D2C &amp; Retail Brands", "New Startups", "Cafes &amp; Restaurants", "Rebranding SMEs", "Corporate Teams", "Event Organizers"], "why": "Build instant trust with a distinctive logo, cohesive packaging, and ready-to-post social creatives.", "impact": "Complete print &amp; digital brand guidelines, editable vector master files, and unified visual recall across every touchpoint.", "rows": [
      {"num": "01", "name": "Logo &amp; Brand Marks", "forWho": "For: Startups, founders &amp; rebranding businesses", "brief": "Logo designs, symbols, monograms, and responsive icon marks crafted for crisp legibility at every scale."},
      {"num": "02", "name": "Brand Identity Systems", "forWho": "For: Brands scaling across multiple channels", "brief": "Complete branding, typography, colour systems, and layout grids compiled into an actionable brand book."},
      {"num": "03", "name": "Social Media Creatives", "forWho": "For: Instagram, LinkedIn &amp; Facebook campaigns", "brief": "Instagram posts, carousels, ad creatives, and reusable story kits built to stop the scroll."},
      {"num": "04", "name": "Packaging &amp; Label Design", "forWho": "For: FMCG, D2C, food &amp; retail products", "brief": "Boxes, bottles, labels, and product packaging structured with accurate print-ready dielines."},
      {"num": "05", "name": "Marketing &amp; Print Design", "forWho": "For: Events, corporate offices &amp; retail", "brief": "Posters, brochures, banners, and corporate stationery engineered for clear visual hierarchy."}
    ]},
    {"idx": 1, "slug": "photography-videography", "num": "02", "title": "Photography, Videography & Video Editing", "summary": "From product and food shoots to commercial campaigns, event films, and high-retention video editing, we handle direction, production, and post-production.", "heroImg": "../assets/portfolio/pf-08.webp", "theme": {"accent": "#DC2626", "dark": "#991B1B", "soft": "rgba(220, 38, 38, 0.24)", "tint": "#FEF2F2"}, "who": ["E-Commerce Stores", "Restaurants &amp; Hotels", "Corporate Teams", "Wedding Clients", "D2C Launches", "Personal Brands"], "why": "Showcase products, venues, and stories with crisp commercial visuals and high-retention short-form reels.", "impact": "Multi-aspect visual library ready for ads, websites, and reels with stronger 3-second viewer retention.", "rows": [
      {"num": "01", "name": "Product Photography", "forWho": "For: D2C websites, marketplaces &amp; catalogs", "brief": "Product shoots and advertising photography with controlled studio lighting and colour retouching."},
      {"num": "02", "name": "Food &amp; Beverage Photography", "forWho": "For: Restaurants, cafes &amp; hospitality brands", "brief": "Food, restaurant, and menu shoots styled to showcase plating, texture, and ambience."},
      {"num": "03", "name": "Commercial &amp; Brand Photography", "forWho": "For: Corporate teams, lifestyle &amp; campaigns", "brief": "Corporate shoots, lifestyle imagery, and brand campaigns that establish real credibility."},
      {"num": "04", "name": "Event Photography &amp; Films", "forWho": "For: Weddings, launches &amp; corporate events", "brief": "Events, weddings, and corporate coverage preserving every candid moment and milestone."},
      {"num": "05", "name": "Video Production &amp; Editing", "forWho": "For: Brands, creators &amp; video ads", "brief": "Brand films, commercials, reels, and promotional videos with motion graphics and colour grading."}
    ]},
    {"idx": 2, "slug": "digital-marketing", "num": "03", "title": "Digital Marketing & Advertising", "summary": "We combine scroll-stopping ad creatives with disciplined Meta & Google targeting, SEO, and campaign strategy so every rupee of ad spend drives measurable enquiries.", "heroImg": "../assets/portfolio/pf-10.webp", "theme": {"accent": "#059669", "dark": "#047857", "soft": "rgba(5, 150, 105, 0.24)", "tint": "#ECFDF5"}, "who": ["Local Businesses", "D2C E-Commerce", "Clinics &amp; Institutes", "Real Estate", "Service Companies", "Startups"], "why": "Reach verified local and national buyers through targeted Meta &amp; Google campaigns, SEO, and consistent social presence.", "impact": "Clear reporting on reach, enquiries, and cost per lead, so every scaling decision is backed by numbers.", "rows": [
      {"num": "01", "name": "Social Media Management", "forWho": "For: Brands building consistent daily presence", "brief": "Managed brand profiles, monthly content calendars, creative publishing, and community growth."},
      {"num": "02", "name": "Meta Advertising", "forWho": "For: Lead generation &amp; D2C conversion campaigns", "brief": "Facebook and Instagram ad campaigns with Pixel &amp; CAPI setup, A/B testing, and retargeting."},
      {"num": "03", "name": "Google Advertising", "forWho": "For: High-intent service &amp; product searches", "brief": "Search, display, and YouTube ads capturing buyers actively searching for your offering."},
      {"num": "04", "name": "SEO &amp; Organic Growth", "forWho": "For: Websites &amp; local businesses", "brief": "Search optimisation and organic visibility built for sustainable, compounding inbound traffic."},
      {"num": "05", "name": "Digital Campaigns &amp; Strategy", "forWho": "For: Product launches &amp; growth-focused brands", "brief": "Campaign planning, content strategy, and promotions aligning every channel to revenue."}
    ]},
    {"idx": 3, "slug": "web-development", "num": "04", "title": "Web, Application & AI Development", "summary": "We design and develop modern websites, e-commerce platforms, UI/UX & mobile apps, custom web software, and AI automation systems built for scale.", "heroImg": "../assets/portfolio/pf-02.webp", "theme": {"accent": "#F26419", "dark": "#D6510B", "soft": "rgba(242, 100, 25, 0.26)", "tint": "#FFF6F1"}, "who": ["Startups &amp; SaaS", "D2C &amp; E-Commerce", "Corporate &amp; SMEs", "Clinics &amp; EdTech", "Retail &amp; Logistics", "Service Brands"], "why": "Launch a fast corporate site or online store, ship mobile apps, automate workflows with AI, or build custom software.", "impact": "Higher visitor-to-lead conversion, automated operations that cut manual hours, and a scalable digital product.", "rows": [
      {"num": "01", "name": "Website Design &amp; Development", "forWho": "For: Businesses, startups &amp; service brands", "brief": "Corporate and business websites engineered for speed, mobile clarity, and lead conversion."},
      {"num": "02", "name": "E-commerce Development", "forWho": "For: D2C brands &amp; retail stores", "brief": "Online stores and shopping platforms with seamless checkout, catalog filtering, and payment gateways."},
      {"num": "03", "name": "UI/UX &amp; Mobile Applications", "forWho": "For: Consumer apps &amp; digital products", "brief": "App interfaces and user experiences across Android, iOS, and responsive mobile platforms."},
      {"num": "04", "name": "Web Applications &amp; Software", "forWho": "For: SaaS teams, operations &amp; enterprises", "brief": "Custom platforms, portals, CRM/CMS dashboards, and full-stack software built for scale."},
      {"num": "05", "name": "AI Solutions &amp; Automation", "forWho": "For: Growth teams &amp; operations-heavy SMEs", "brief": "AI chatbots, third-party integrations, and workflow automation cutting repetitive manual work."}
    ]},
    {"idx": 4, "slug": "data-analytics", "num": "05", "title": "Data Analytics & Business Intelligence", "summary": "We transform scattered POS, ERP, CRM, and spreadsheet exports into live Power BI dashboards, SQL visuals, and MIS reports so founders can scale profitably.", "heroImg": "../assets/portfolio/pf-13.webp", "theme": {"accent": "#2563EB", "dark": "#1D4ED8", "soft": "rgba(37, 99, 235, 0.24)", "tint": "#EFF6FF"}, "who": ["Multi-Store Retail", "E-Commerce Sellers", "Operations &amp; Supply Chain", "Growing SMEs", "Finance &amp; Sales", "Founders"], "why": "Replace manual Excel copy-pasting with auto-refreshing sales, margin, and KPI dashboards on desktop and mobile.", "impact": "Zero spreadsheet guesswork, faster leadership decisions, clear SKU margin visibility, and hours saved weekly.", "rows": [
      {"num": "01", "name": "Power BI Dashboards", "forWho": "For: Founders &amp; leadership tracking live KPIs", "brief": "Interactive dashboard designs monitoring revenue, margins, inventory turnover, and regional growth."},
      {"num": "02", "name": "Excel &amp; MIS Reporting", "forWho": "For: Finance, operations &amp; management teams", "brief": "Excel reports and management systems replacing repetitive manual spreadsheet work."},
      {"num": "03", "name": "SQL &amp; Data Visualisation", "forWho": "For: Teams with multi-table ERP or CRM data", "brief": "Data queries, charts, and visual reports uniting sales, inventory, and marketing databases."},
      {"num": "04", "name": "Sales &amp; Revenue Analytics", "forWho": "For: D2C, retail &amp; B2B sales leaders", "brief": "Sales, revenue, and financial insights revealing high-margin SKUs and channel ROI."},
      {"num": "05", "name": "Business Intelligence &amp; KPI Reports", "forWho": "For: Growing companies scaling with data", "brief": "Business performance and KPI dashboards aligning every team around measurable targets."}
    ]}
  ];

  const SERVICE_CARDS = [
    {
      idx: 0,
      num: "OFFICIAL SERVICE 01",
      title: "Graphic Design & Brand Identity",
      purpose: "Establish a cohesive, memorable brand identity that builds immediate recognition and trust across print and digital touchpoints.",
      img: "assets/portfolio/pf-06.webp",
      pills: ["Logo & Brand Marks", "Brand Identity Systems", "Social Media Creatives", "Packaging & Label Design", "Marketing & Print Design"]
    },
    {
      idx: 1,
      num: "OFFICIAL SERVICE 02",
      title: "Photography, Videography & Video Editing",
      purpose: "Capture authentic brand stories and high-converting product visuals engineered for modern digital platforms.",
      img: "assets/portfolio/pf-08.webp",
      pills: ["Product Photography", "Food & Beverage Photography", "Commercial & Brand Photography", "Event Photography & Films", "Video Production & Editing"]
    },
    {
      idx: 2,
      num: "OFFICIAL SERVICE 03",
      title: "Digital Marketing & Advertising",
      purpose: "Increase digital visibility, engage qualified audiences, and drive measurable customer enquiries.",
      img: "assets/portfolio/pf-10.webp",
      pills: ["Social Media Management", "Meta Advertising", "Google Advertising", "SEO & Organic Growth", "Digital Campaigns & Strategy"]
    },
    {
      idx: 3,
      num: "OFFICIAL SERVICE 04",
      title: "Web, Application & AI Development",
      purpose: "Turn ideas into scalable, user-friendly and business-focused web, mobile, and AI-powered digital solutions.",
      img: "assets/portfolio/pf-02.webp",
      pills: ["Website Design & Development", "E-commerce Development", "UI/UX & Mobile Applications", "Web Applications & Software", "AI Solutions & Automation"]
    },
    {
      idx: 4,
      num: "OFFICIAL SERVICE 05",
      title: "Data Analytics & Business Intelligence",
      purpose: "Transform raw business data into structured SQL models and interactive Power BI dashboards for confident decisions.",
      img: "assets/portfolio/pf-13.webp",
      pills: ["Power BI Dashboards", "Excel & MIS Reporting", "SQL & Data Visualisation", "Sales & Revenue Analytics", "Business Intelligence & KPI Reports"]
    }
  ];

  function renderServicesCards() {
    const grid = document.getElementById("cfServicesCardsGrid");
    if (!grid) return;
    grid.innerHTML = SERVICE_CARDS.map(function (c) {
      return '<article class="cf-srv-card-9" id="service-card-' + c.idx + '">' +
        '<div class="cf-srv-card-bg">' +
          '<img src="' + c.img + '" alt="' + c.title + '" width="640" height="420" loading="lazy" decoding="async"/>' +
          '<div class="cf-srv-card-scrim"></div>' +
          '<div class="cf-srv-card-content">' +
            '<span class="cf-srv-num">' + c.num + '</span>' +
            '<h3>' + c.title + '</h3>' +
            '<p class="cf-srv-purpose"><strong>Purpose:</strong> ' + c.purpose + '</p>' +
            '<div class="cf-srv-pills">' + c.pills.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cf-srv-card-foot">' +
          '<button type="button" class="gold-btn" data-cf-act="openServiceDetailsModal" data-cf-arg0="' + c.idx + '">View Details ↗</button>' +
          '<button type="button" class="ghost-btn" data-cf-act="openPortfolioForService" data-cf-arg0="' + c.idx + '" data-cf-arg1="all">See Related Works</button>' +
        '</div>' +
      '</article>';
    }).join("");
  }

  let activeModalSrvIdx = 0;
  window.openServiceDetailsModal = function (idx) {
    const d = DOSSIERS[idx] || DOSSIERS[0];
    if (!d) return;
    activeModalSrvIdx = d.idx;
    document.getElementById("sdmKicker").textContent = "DISCIPLINE " + d.num + " / 05";
    document.getElementById("sdmTitle").textContent = d.title;
    document.getElementById("sdmSummary").textContent = d.summary;
    document.getElementById("sdmFooterTitle").textContent = "Planning a " + d.title + " project?";

    document.getElementById("sdmPillars").innerHTML =
      '<div class="sdm-pillar-box"><h4>Who Uses This</h4><div class="sdm-who-pills">' +
      (d.who || []).map(function (w) { return '<span>' + w + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="sdm-pillar-box"><h4>Why &amp; How You Use It</h4><p>' + (d.why || '') + '</p></div>' +
      '<div class="sdm-pillar-box"><h4>Business Impact &amp; Profit</h4><p>' + (d.impact || '') + '</p></div>';

    document.getElementById("sdmScopeList").innerHTML = (d.rows || []).map(function (r) {
      const safeCat = r.name.replace(/'/g, "\\'");
      return '<div class="sdm-scope-item"><div class="sdm-scope-row">' +
        '<div class="sdm-scope-num">' + r.num + '</div>' +
        '<div class="sdm-scope-name"><strong>' + r.name + '</strong><span>' + r.forWho + '</span></div>' +
        '<div class="sdm-scope-brief">' + r.brief + '</div>' +
      '</div></div>';
    }).join("");

    document.getElementById("sdmPortfolioBtn").onclick = function () {
      closeServiceDetailsModal();
      openPortfolioForService(activeModalSrvIdx, "all");
    };

    const modal = document.getElementById("serviceDetailsModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  window.closeServiceDetailsModal = function () {
    const modal = document.getElementById("serviceDetailsModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  // Navigate to #page-services and smoothly scroll to the specific service card (without jumping into the modal)
  window.openServiceByIndex = function (idx) {
    navigateTo("services");
    if (Number.isInteger(idx)) {
      setTimeout(function () {
        var card = document.getElementById("service-card-" + idx);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("cf-srv-highlight");
          void card.offsetWidth;
          card.classList.add("cf-srv-highlight");
          setTimeout(function () { card.classList.remove("cf-srv-highlight"); }, 1800);
        }
      }, 90);
    }
  };
  window.openActiveServicePage = function () {
    openServiceByIndex(window.activeServiceIdx || 0);
  };

  // Blogs Data & Reader Modal
  const BLOG_POSTS = [
    {
      cat: "Brand Identity",
      date: "Nov 18, 2026 · 4 Min Read",
      title: "Why Consistent Visual Identity Builds Faster Customer Trust",
      excerpt: "How unified typography, color discipline, and packaging design help growing SMEs stand out across offline and digital channels.",
      img: "assets/portfolio/pf-05.webp",
      service: "Graphic Design & Brand Identity",
      body: [
        "Most growing businesses lose credibility before a prospect reads a single word of their pitch—simply because their website, Instagram feed, visiting card, and packaging look like they belong to four different companies.",
        "A cohesive brand identity system solves this by setting clear rules for your primary mark, secondary lockups, type hierarchy, and color contrast. When customers see the same visual discipline across your storefront, reels, and invoices, they subconsciously read your business as established and reliable.",
        "Start with three practical assets: a responsive vector logo suite that stays legible at 24px and on billboards, a two-font pairing you use everywhere, and a repeatable social template grid."
      ]
    },
    {
      cat: "Video & Reels",
      date: "Nov 10, 2026 · 3 Min Read",
      title: "Structuring Product Reels for High Viewer Retention",
      excerpt: "A practical breakdown of framing, controlled lighting, and first-three-second hooks that turn casual viewers into enquiries.",
      img: "assets/portfolio/pf-08.webp",
      service: "Photography, Videography & Video Editing",
      body: [
        "Short-form video algorithms reward retention in the first three seconds. Opening with a slow logo fade or wide room pan almost always drops watch time below 30%.",
        "On commercial shoots, we lead with movement, tactile texture, or a direct visual problem statement in frame one, followed by tight 1.5-second cuts, crisp sound design, and readable on-screen captions.",
        "Pair every shoot with both vertical 9:16 exports for Reels/Shorts and horizontal 16:9 cuts for your website hero and Meta ad campaigns."
      ]
    },
    {
      cat: "Web & AI Systems",
      date: "Oct 29, 2026 · 5 Min Read",
      title: "Turning Brochure Websites Into Automated Lead Engines",
      excerpt: "How fast mobile-first pages, WhatsApp routing, and lightweight AI assistants cut response times and lift conversion.",
      img: "assets/portfolio/pf-11.webp",
      service: "Web, Application & AI Development",
      body: [
        "A slow website with a generic contact form leaks high-intent buyers every day. Modern visitors expect sub-2-second loads on mobile data and immediate clarity on what you deliver.",
        "We structure landing pages around one clear action per section, pre-fill enquiry context from the service or package a visitor clicked, and connect submissions straight to WhatsApp and CRM webhooks.",
        "Adding a focused AI assistant trained on your actual service catalog and pricing tiers handles common questions after hours without feeling robotic."
      ]
    },
    {
      cat: "Data & Power BI",
      date: "Oct 16, 2026 · 5 Min Read",
      title: "Connecting Website & Ad Leads Directly to Power BI",
      excerpt: "Replace scattered spreadsheets with clean SQL models and live Power BI dashboards that track real cost per qualified lead.",
      img: "assets/portfolio/pf-12.webp",
      service: "Data Analytics & Business Intelligence",
      body: [
        "Ad platforms report clicks and impressions, while sales teams track closed deals in spreadsheets or CRMs. Without connecting the two, it is impossible to know which campaign actually drives profit.",
        "By modeling your lead sources, campaign spend, and invoice data in a clean SQL star schema, Power BI can refresh daily executive views automatically—showing margin by SKU, channel ROI, and follow-up bottlenecks.",
        "Teams that automate their weekly MIS save 6 to 10 hours of manual spreadsheet cleanup every month."
      ]
    },
    {
      cat: "Performance Ads",
      date: "Oct 04, 2026 · 4 Min Read",
      title: "Testing Meta & Google Ad Creatives Without Wasting Budget",
      excerpt: "A disciplined creative-testing matrix for SMEs running ₹10k–₹50k monthly budgets across Meta and Search.",
      img: "assets/portfolio/pf-09.webp",
      service: "Digital Marketing & Advertising",
      body: [
        "Boosting random posts rarely produces consistent enquiries. Effective paid campaigns separate audience intent: Google Search captures active buyers looking right now, while Meta Ads builds demand with strong visual hooks.",
        "Instead of launching ten ad sets with tiny budgets, test three distinct creative angles—product demo, social proof, and direct offer—against one clean landing destination.",
        "Review cost per qualified enquiry weekly and pause underperforming hooks before scaling spend."
      ]
    },
    {
      cat: "Packaging & Print",
      date: "Sep 22, 2026 · 4 Min Read",
      title: "Print-Ready Packaging Mistakes That Delay Retail Launches",
      excerpt: "Bleed margins, CMYK color profiles, and dieline checks every D2C founder should verify before sending files to print.",
      img: "assets/portfolio/pf-18.webp",
      service: "Graphic Design & Brand Identity",
      body: [
        "Colors that look vibrant in RGB on a laptop screen often print dull or shifted if artwork is not properly converted to CMYK with press-calibrated profiles.",
        "Before approving any box or label dieline, verify 3mm bleed on all edges, 300 DPI embedded imagery, outlined fonts, and barcode contrast.",
        "At CineFrame Media, every packaging project ships with press-ready PDF/X-1a files and 3D mockups so there are zero surprises at the printer."
      ]
    }
  ];

  function renderBlogs() {
    const grid = document.getElementById("cfBlogsGrid");
    if (!grid) return;
    grid.innerHTML = BLOG_POSTS.map(function (b, i) {
      return '<article class="cf-blog-post-card">' +
        '<img src="' + b.img + '" alt="' + b.title + '" loading="lazy"/>' +
        '<div class="cf-blog-post-body">' +
          '<div class="cf-blog-post-meta"><span>' + b.cat + '</span><span>' + b.date + '</span></div>' +
          '<h3>' + b.title + '</h3>' +
          '<p>' + b.excerpt + '</p>' +
          '<button type="button" class="gold-btn" style="width:fit-content;" data-cf-act="openBlogModal" data-cf-arg0="' + i + '">Read Article →</button>' +
        '</div>' +
      '</article>';
    }).join("");
  }

  window.openBlogModal = function (i) {
    const b = BLOG_POSTS[i];
    if (!b) return;
    document.getElementById("bmImg").src = b.img;
    document.getElementById("bmImg").alt = b.title;
    document.getElementById("bmCat").textContent = b.cat;
    document.getElementById("bmDate").textContent = b.date;
    document.getElementById("bmTitle").textContent = b.title;
    document.getElementById("bmBody").innerHTML = b.body.map(function (p) { return '<p>' + p + '</p>'; }).join("");
    document.getElementById("bmActionBtn").onclick = function () {
      closeBlogModal();
      navigateTo("contact");
      const sel = document.getElementById("cpService");
      if (sel) sel.value = b.service;
    };
    const modal = document.getElementById("blogReaderModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  window.closeBlogModal = function () {
    const modal = document.getElementById("blogReaderModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  // Careers Data & Application Modal
  const OPEN_ROLES = [
    {
      title: "Video Editor & Motion Designer",
      type: "Full-Time",
      mode: "Mumbai / Ratnagiri · Hybrid",
      summary: "Edit high-retention social reels, commercial brand films, and product ads with crisp pacing, sound design, and color grading.",
      responsibilities: [
        "Cut vertical 9:16 reels and 16:9 brand films in Premiere Pro / DaVinci Resolve",
        "Design clean kinetic typography, lower thirds, and motion callouts in After Effects",
        "Collaborate with our shoot crew on storyboards and hook variations"
      ]
    },
    {
      title: "Frontend Developer",
      type: "Full-Time",
      mode: "Mumbai / Ratnagiri · Remote",
      summary: "Build fast, responsive client websites, landing pages, and interactive web applications with clean HTML, CSS, and JavaScript.",
      responsibilities: [
        "Translate Figma UI concepts into pixel-accurate, mobile-first web experiences",
        "Optimize Core Web Vitals, accessibility, and cross-browser responsiveness",
        "Integrate forms, analytics events, and lightweight API/AI workflows"
      ]
    },
    {
      title: "Social Media Strategist",
      type: "Full-Time",
      mode: "Mumbai / Ratnagiri · Hybrid",
      summary: "Plan content calendars, campaign hooks, and Meta/Google ad funnels that turn attention into qualified client enquiries.",
      responsibilities: [
        "Build monthly content strategies across Instagram, LinkedIn, and YouTube Shorts",
        "Write clear, engaging captions, reel scripts, and ad copy",
        "Track reach, retention, and cost-per-lead metrics in weekly client reports"
      ]
    },
    {
      title: "Graphic Designer",
      type: "Full-Time",
      mode: "Mumbai / Ratnagiri · Hybrid",
      summary: "Craft brand identities, packaging systems, pitch decks, and scroll-stopping social creatives for D2C and corporate clients.",
      responsibilities: [
        "Develop primary/secondary logos, typography systems, and brand guidelines",
        "Design print-ready packaging dielines, brochures, and outdoor banners",
        "Produce campaign carousels and ad variations in Illustrator & Photoshop"
      ]
    }
  ];

  function renderCareers() {
    const grid = document.getElementById("cfCareersGrid");
    if (!grid) return;
    grid.innerHTML = OPEN_ROLES.map(function (r, i) {
      return '<article class="cf-career-card">' +
        '<div class="cf-career-tags"><span>' + r.type + '</span><span>' + r.mode + '</span></div>' +
        '<h3>' + r.title + '</h3>' +
        '<p>' + r.summary + '</p>' +
        '<div style="margin-top:auto;padding-top:8px;">' +
          '<button type="button" class="gold-btn" data-cf-act="openCareerModal" data-cf-arg0="' + i + '">View Role &amp; Apply →</button>' +
        '</div>' +
      '</article>';
    }).join("");
  }

  window.openCareerModal = function (i) {
    const r = OPEN_ROLES[i];
    if (!r) return;
    document.getElementById("cmRoleMeta").textContent = r.type + " · " + r.mode;
    document.getElementById("cmRoleTitle").textContent = r.title;
    document.getElementById("cmRoleDesc").textContent = r.summary;
    document.getElementById("cmRoleResp").innerHTML = r.responsibilities.map(function (x) { return '<li>' + x + '</li>'; }).join("");
    const status = document.getElementById("caFormStatus");
    if (status) { status.textContent = ""; status.style.color = ""; }
    const form = document.getElementById("careerApplyForm");
    if (form) form.reset();
    const modal = document.getElementById("careerApplyModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  window.closeCareerModal = function () {
    const modal = document.getElementById("careerApplyModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const careerForm = document.getElementById("careerApplyForm");
  if (careerForm) {
    careerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("caName").value.trim();
      const email = document.getElementById("caEmail").value.trim();
      const phoneRaw = document.getElementById("caPhone").value.trim();
      const phoneDigits = phoneRaw.replace(/\D/g, "");
      const link = document.getElementById("caLink").value.trim();
      const note = (document.getElementById("caNote")?.value || "").trim();
      const roleTitle = (document.getElementById("cmRoleTitle")?.textContent || "Open Role").trim();
      const fileInp = document.getElementById("caResumeFile");
      const status = document.getElementById("caFormStatus");
      if (!name || !email.includes("@") || phoneDigits.length < 10 || !link) {
        status.textContent = "Please fill in your name, valid email, 10-digit phone, and portfolio/resume link.";
        status.style.color = "#DC2626";
        return;
      }
      const btn = careerForm.querySelector('button[type="submit"]');
      const origHtml = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.textContent = "Submitting..."; }
      status.textContent = "";

      const fd = new FormData();
      fd.append("roleTitle", roleTitle);
      fd.append("name", name);
      fd.append("email", email);
      fd.append("phone", phoneRaw);
      fd.append("portfolioUrl", link);
      fd.append("note", note);
      if (fileInp && fileInp.files && fileInp.files[0]) {
        fd.append("resume", fileInp.files[0]);
      }
      const ts = careerForm.querySelector('input[name="cf-turnstile-response"]');
      if (ts && ts.value) fd.append("turnstileToken", ts.value);
      fd.append("form_started_at", String(window.__cfFormLoadedAt || Date.now()));
      const caHpEl = document.getElementById("caHp");
      if (caHpEl) fd.append("website_url", caHpEl.value);
      if (window.__cfGetAttribution) { const a = window.__cfGetAttribution(); if (a.utm_source) fd.append("utm_source", a.utm_source); if (a.utm_medium) fd.append("utm_medium", a.utm_medium); if (a.utm_campaign) fd.append("utm_campaign", a.utm_campaign); if (a.referrer) fd.append("referrer", a.referrer); if (a.landing_path) fd.append("landing_path", a.landing_path); }

      fetch("/api/careers/apply", { method: "POST", body: fd })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
          if (!res.ok || !res.data || !res.data.ok) {
            status.textContent = (res.data && res.data.error) || "Could not submit application.";
            status.style.color = "#DC2626";
            return;
          }
          careerForm.reset();
          closeCareerModal();
          if (typeof window.showCenterThankYou === "function") {
            window.showCenterThankYou(name, "Thank you, " + name + "! CineFrame Media has received your application for " + roleTitle + " and our team will review it shortly.");
          } else {
            closeCareerModal();
          }
        }).catch(function () {
          if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
          status.textContent = "Network error while submitting application.";
          status.style.color = "#DC2626";
        });
    });
  }

  // Dedicated Contact Page Form Validation & Backend Submission
  const cpForm = document.getElementById("dedicatedContactForm");
  if (cpForm) {
    cpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const hp = document.getElementById("cpHp");
      if (hp && hp.value.trim() !== "") return;
      const name = document.getElementById("cpName").value.trim();
      const email = document.getElementById("cpEmail").value.trim();
      const phone = document.getElementById("cpPhone").value.trim();
      const phoneDigits = phone.replace(/\D/g, "");
      const company = (document.getElementById("cpCompany")?.value || "").trim() || "Not specified";
      const service = (document.getElementById("cpService")?.value || "General Enquiry");
      const budget = (document.getElementById("cpBudget")?.value || "Need Custom Quotation");
      const msg = document.getElementById("cpMessage").value.trim();
      const status = document.getElementById("cpFormStatus");
      cpForm.querySelectorAll('.cf-field-error').forEach(function(el){ el.remove(); });
      cpForm.querySelectorAll('.cf-input-error').forEach(function(el){ el.classList.remove('cf-input-error'); });
      function cpErr(id, m){ var el=document.getElementById(id); if(el){ el.classList.add('cf-input-error'); var sp=document.createElement('span'); sp.className='cf-field-error'; sp.textContent=m; el.insertAdjacentElement('afterend',sp); el.focus(); } }
      if (!name) { cpErr('cpName', 'Please enter your full name.'); return; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { cpErr('cpEmail', 'Please enter a valid email address.'); return; }
      if (phoneDigits.length < 10 || phoneDigits.length > 15) { cpErr('cpPhone', 'Please enter a valid 10-digit mobile number.'); return; }
      if (!msg) { cpErr('cpMessage', 'Please enter brief project details.'); return; }
      const btn = cpForm.querySelector('button[type="submit"]');
      const origHtml = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
      status.className = "cf-submit-status"; status.textContent = "";
      const ts = cpForm.querySelector('input[name="cf-turnstile-response"]');

      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, email, phone, company, service, budget, notes: msg,
          source: "/#contact-page", website_url: hp ? hp.value : "", form_started_at: window.__cfFormLoadedAt || Date.now(),
          turnstileToken: ts ? ts.value : "",
          utm_source: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_source : ""), utm_medium: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_medium : ""), utm_campaign: (window.__cfGetAttribution ? window.__cfGetAttribution().utm_campaign : ""), referrer: (window.__cfGetAttribution ? window.__cfGetAttribution().referrer : ""), landing_path: (window.__cfGetAttribution ? window.__cfGetAttribution().landing_path : "")
        })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
          if (!res.ok || !res.data || !res.data.ok) {
            status.className = "cf-submit-status err";
            status.textContent = (res.data && res.data.error) || "Could not submit enquiry.";
            return;
          }
          cpForm.reset();
          if (typeof window.showCenterThankYou === "function") {
            window.showCenterThankYou(name);
          } else {
            status.className = "cf-submit-status ok";
            status.innerHTML = "<strong>✓ Thank you, " + name.replace(/[<>&\"]/g, "") + "!</strong> We've received your enquiry at <strong>CineFrame Media</strong>.";
          }
        }).catch(function () {
          if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
          status.className = "cf-submit-status err";
          status.textContent = "Network error while submitting enquiry.";
        });
    });
  }

  // Escape key closes all new modals
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeServiceDetailsModal();
      closeBlogModal();
      closeCareerModal();
    }
  });

  renderServicesCards();
  renderBlogs();
  renderCareers();
})();

(function () {
  // 1. Centered Thank You Modal (manual close OR auto-dismiss in 4.5s)
  var overlay = document.getElementById('cfCenterThankYou');
  var msgEl = document.getElementById('cfCenterThanksMsg');
  var closeBtn = document.getElementById('cfCenterThanksClose');
  var timer = null;

  function hideCenterThanks() {
    if (!overlay) return;
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    if (timer) { clearTimeout(timer); timer = null; }
  }

  window.showCenterThankYou = function (name, customMsg) {
    if (!overlay) return;
    if (msgEl) {
      if (customMsg) {
        msgEl.textContent = customMsg;
      } else {
        msgEl.innerHTML = 'Your inquiry has been received by<br/><strong>Cine Frame Media.</strong>';
      }
    }
    // Close any open enquiry / career modals
    var gModal = document.getElementById('cf-global-enquiry');
    if (gModal && gModal.classList.contains('open')) {
      gModal.classList.remove('open');
      gModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('cf-modal-open');
    }
    if (typeof window.closeCareerModal === 'function') {
      try { window.closeCareerModal(); } catch (e) {}
    }
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    if (timer) clearTimeout(timer);
    timer = setTimeout(hideCenterThanks, 12000);
  };

  if (closeBtn) closeBtn.addEventListener('click', hideCenterThanks);
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) hideCenterThanks();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('show')) hideCenterThanks();
  });

  // Override showToast & hook dedicatedContactForm / careerApplyForm so ALL forms show centered thank you & close
  var origShowToast = window.showToast;
  // Hook form submissions in capture/bubble phase after validation succeeds
  function watchStatusSuccess(statusId, nameInputId, formId) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', function () {
      setTimeout(function () {
        var st = document.getElementById(statusId);
        if (st && st.classList.contains('ok')) {
          st.textContent = '';
          st.className = 'cf-submit-status';
          var nmEl = nameInputId ? document.getElementById(nameInputId) : null;
          window.showCenterThankYou(nmEl ? nmEl.value.trim() : '');
        }
      }, 30);
    });
  }
  // Thank You modal is triggered directly on verified API submission

  // Also close toastBanner immediately if triggered by v6 controller so centered card is the sole clean popup
  var tb = document.getElementById('toastBanner');
  if (tb && 'MutationObserver' in window) {
    var mo = new MutationObserver(function () {
      if (tb.classList.contains('show')) {
        tb.classList.remove('show');
        var txt = document.getElementById('toastText');
        window.showCenterThankYou('', txt ? txt.textContent : '');
      }
    });
    mo.observe(tb, { attributes: true, attributeFilter: ['class'] });
  }

  // 2. Our Impact: Scroll-triggered stagger + count-up animation
  var impactSec = document.getElementById('our-impact');
  if (impactSec) {
    var runImpactAnim = function () {
      if (impactSec.classList.contains('cf-impact-animated')) return;
      impactSec.classList.add('cf-impact-animated');
      impactSec.querySelectorAll('.cf-impact-val').forEach(function (el) {
        var raw = el.textContent.trim();
        var match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        var target = parseInt(match[1], 10);
        var suffix = match[2] || '';
        var start = 0;
        var dur = 1100;
        var t0 = performance.now();
        function step(now) {
          var p = Math.min((now - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(start + (target - start) * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = raw;
        }
        requestAnimationFrame(step);
      });
    };
    if ('IntersectionObserver' in window) {
      var impIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runImpactAnim(); impIo.unobserve(impactSec); }
        });
      }, { threshold: 0.2 });
      impIo.observe(impactSec);
    } else {
      runImpactAnim();
    }
  }

  // 3. Auto-resize portfolio iframe to remove empty bottom gap
  window.addEventListener('message', function (ev) {
    var d = ev && ev.data;
    if (!d || typeof d !== 'object') return;
    if ((d.type === 'cf-portfolio-height' || d.type === 'cf-height') && d.height) {
      var pf = document.getElementById('cf-portfolio-frame');
      if (pf) pf.style.height = Math.max(460, Math.ceil(Number(d.height))) + 'px';
    }
  });
})();

(function(){
  try {
    var key = 'cf_cookie_consent';
    var banner = document.getElementById('cfCookieBanner');
    if (banner && !localStorage.getItem(key)) {
      banner.style.display = 'block';
      document.getElementById('cfCookieAccept').addEventListener('click', function(){
        localStorage.setItem(key, 'accepted');
        banner.style.display = 'none';
      });
      document.getElementById('cfCookieEssential').addEventListener('click', function(){
        localStorage.setItem(key, 'essential');
        banner.style.display = 'none';
      });
    }
  } catch(e) {}
})();

(function(){
  var frames = document.querySelectorAll('iframe[data-src]');
  if (!frames.length) return;
  function loadFrame(el) {
    var ds = el.getAttribute('data-src');
    if (ds && !el.getAttribute('src')) {
      el.setAttribute('src', ds);
      el.removeAttribute('data-src');
    }
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          loadFrame(e.target);
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '150px 0px' });
    frames.forEach(function(f) { io.observe(f); });
  } else {
    frames.forEach(loadFrame);
  }
})();

(function () {
  window.__cfFormLoadedAt = window.__cfFormLoadedAt || Date.now();

  // 1. Cookieless UTM & Landing Attribution + Page View Tracking
  function initAttribution() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var existing = {};
      try { existing = JSON.parse(sessionStorage.getItem('cf_attr') || '{}'); } catch (e) {}
      var attr = {
        utm_source: sp.get('utm_source') || existing.utm_source || '',
        utm_medium: sp.get('utm_medium') || existing.utm_medium || '',
        utm_campaign: sp.get('utm_campaign') || existing.utm_campaign || '',
        utm_content: sp.get('utm_content') || existing.utm_content || '',
        utm_term: sp.get('utm_term') || existing.utm_term || '',
        referrer: existing.referrer || document.referrer || '',
        landing_path: existing.landing_path || (window.location.pathname + window.location.search)
      };
      sessionStorage.setItem('cf_attr', JSON.stringify(attr));
      return attr;
    } catch (e) {
      return { utm_source: '', utm_medium: '', utm_campaign: '', referrer: document.referrer || '', landing_path: window.location.pathname };
    }
  }
  var currentAttr = initAttribution();
  window.__cfGetAttribution = function () { return currentAttr; };

  try {
    var trackPayload = JSON.stringify({
      path: window.location.pathname || '/',
      referrer: document.referrer || '',
      utm_source: currentAttr.utm_source,
      utm_medium: currentAttr.utm_medium,
      utm_campaign: currentAttr.utm_campaign
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/public/track', new Blob([trackPayload], { type: 'application/json' }));
    } else {
      fetch('/api/public/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: trackPayload, keepalive: true }).catch(function () {});
    }
  } catch (e) {}

  // 2. Explicit Turnstile Widget Mounting across all forms
  window.__cfMountTurnstile = function () {
    var siteKey = window.__CF_TURNSTILE_SITE_KEY__ || (window.__CF_CMS__ && window.__CF_CMS__.turnstileSiteKey) || '';
    if (!siteKey || !window.turnstile || typeof window.turnstile.render !== 'function') return;
    var theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    document.querySelectorAll('.cf-turnstile-wrap').forEach(function (el) {
      if (el.getAttribute('data-ts-mounted') === '1') return;
      el.setAttribute('data-ts-mounted', '1');
      try {
        window.turnstile.render(el, { sitekey: siteKey, theme: theme, size: 'flexible' });
      } catch (e) {}
    });
  };
  var tsTries = 0;
  var tsPoll = setInterval(function () {
    tsTries++;
    if (window.turnstile && typeof window.turnstile.render === 'function') {
      window.__cfMountTurnstile();
      clearInterval(tsPoll);
    } else if (tsTries > 30) {
      clearInterval(tsPoll);
    }
  }, 300);

  // 3. 100% CMS-to-Live Hydration from window.__CF_CMS__
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function hydrateCms() {
    var cms = window.__CF_CMS__;
    if (!cms) return;

    // A. Settings (Hero/Brand Copy, About, Impact Stats & Contact)
    if (cms.settings) {
      var br = cms.settings.brand;
      if (br && typeof br === 'object') {
        var kickerEl = document.querySelector('.hero-brand-kicker');
        var heroSubEl = document.querySelector('.hero-subcopy');
        if (kickerEl && br.heroKicker) kickerEl.textContent = br.heroKicker;
        if (heroSubEl && br.heroSubcopy) heroSubEl.textContent = br.heroSubcopy;
      }
      var ab = cms.settings.about;
      if (ab && typeof ab === 'object') {
        var abHero = document.querySelector('#page-about .subpage-hero');
        if (abHero) {
          var abEy = abHero.querySelector('.section-eyebrow');
          var abH = abHero.querySelector('.cf-subpage-h1');
          var abP = abHero.querySelector('p');
          if (abEy && ab.eyebrow) abEy.textContent = ab.eyebrow;
          if (abH && ab.heading) abH.textContent = ab.heading;
          if (abP && ab.summary) abP.textContent = ab.summary;
        }
      }
      var stats = cms.settings.impact_stats;
      if (Array.isArray(stats) && stats.length) {
        var statEls = document.querySelectorAll('#our-impact .cf-impact-stat');
        stats.forEach(function (st, i) {
          if (!statEls[i]) return;
          var valEl = statEls[i].querySelector('.cf-impact-val');
          var lblEl = statEls[i].querySelector('.cf-impact-label');
          if (valEl && st.value) valEl.textContent = st.value;
          if (lblEl && st.label) lblEl.textContent = st.label;
        });
      }
      var ct = cms.settings.contact;
      if (ct && typeof ct === 'object') {
        if (ct.email) {
          document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
            if (a.href.indexOf('cineframemedia') !== -1) {
              a.href = 'mailto:' + ct.email;
              if (a.textContent.indexOf('@') !== -1) a.textContent = ct.email;
            }
          });
        }
      }
    }

    // B. Dynamic Services & Aperture Dial
    if (Array.isArray(cms.services) && cms.services.length) {
      var mapped = cms.services.map(function (s, i) {
        var th = s.theme || {};
        var subs = Array.isArray(s.subcategories) ? s.subcategories : [];
        return {
          idx: i,
          num: s.num || String(i + 1).padStart(2, '0'),
          slug: s.slug,
          title: s.title,
          shortTitle: s.short_title || s.title,
          heroTitle: s.hero_title || s.title,
          accent: th.accent || '#F3A91C',
          dialBg: th.dialBg || 'radial-gradient(circle at 28% 36%, #244572 0%, #13284A 48%, #0A132B 100%)',
          portfolioCat: subs[0] ? subs[0].name : s.title,
          shortDesc: s.summary || s.purpose || '',
          purpose: s.purpose || s.summary || '',
          deliverables: subs.map(function (sb) { return sb.name; }),
          img: s.hero_img || 'assets/portfolio/pf-06.webp',
          who: s.who || [],
          why: s.why_text || '',
          impact: s.impact_text || '',
          subcategories: subs
        };
      });

      if (typeof OFFICIAL_SERVICES !== 'undefined') {
        OFFICIAL_SERVICES.length = 0;
        mapped.forEach(function (m) { OFFICIAL_SERVICES.push(m); });
      }
      if (typeof SERVICE_CARDS !== 'undefined') {
        SERVICE_CARDS.length = 0;
        mapped.forEach(function (m) {
          SERVICE_CARDS.push({ idx: m.idx, num: m.num, title: m.title, purpose: m.purpose, img: m.img, pills: m.deliverables });
        });
      }
      if (typeof DOSSIERS !== 'undefined') {
        DOSSIERS.length = 0;
        mapped.forEach(function (m) {
          DOSSIERS.push({
            idx: m.idx, num: m.num, title: m.title, summary: m.shortDesc,
            who: m.who, why: m.why, impact: m.impact,
            rows: m.subcategories.map(function (sb, j) {
              return { num: sb.num || (m.num + '.' + (j + 1)), name: sb.name, forWho: sb.for_who || '', brief: sb.brief || '' };
            })
          });
        });
      }

      // Rebuild Dial dots & pills dynamically for N services
      var N = mapped.length;
      var stage = document.querySelector('.lens-stage');
      var pillsWrap = document.getElementById('serviceSwitcherPills');
      if (stage) {
        stage.querySelectorAll('.lens-dot-btn').forEach(function (b) { b.remove(); });
        var lensImg = document.getElementById('apertureLens');
        mapped.forEach(function (m, i) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lens-dot-btn' + (i === 0 ? ' active' : '');
          btn.setAttribute('data-idx', String(i));
          btn.setAttribute('aria-label', m.title);
          var angleDeg = -90 + (360 / N) * i;
          var rad = (angleDeg * Math.PI) / 180;
          var rx = 47, ry = 47;
          btn.style.left = (50 + rx * Math.cos(rad)).toFixed(2) + '%';
          btn.style.top = (50 + ry * Math.sin(rad)).toFixed(2) + '%';
          btn.style.transform = 'translate(-50%, -50%)';
          btn.innerHTML = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5"></circle></svg>';
          btn.addEventListener('click', function () { if (typeof setServiceDial === 'function') setServiceDial(i); });
          stage.insertBefore(btn, lensImg);
        });
      }
      if (pillsWrap) {
        pillsWrap.innerHTML = mapped.map(function (m, i) {
          return '<button class="ms-pill' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '" type="button">' + esc(m.num) + ' ' + esc(m.shortTitle) + '</button>';
        }).join('');
        pillsWrap.querySelectorAll('.ms-pill').forEach(function (pill) {
          pill.addEventListener('click', function () {
            if (typeof setServiceDial === 'function') setServiceDial(Number(pill.getAttribute('data-idx')));
          });
        });
      }
      // Update select dropdowns
      ['serviceDropdown', 'cf-e-service', 'cpService'].forEach(function (id) {
        var sel = document.getElementById(id);
        if (!sel) return;
        sel.innerHTML = mapped.map(function (m) {
          return '<option value="' + esc(m.title) + '">' + esc(m.num) + '. ' + esc(m.title) + '</option>';
        }).join('') + '<option value="General / Retainer Enquiry">General / Retainer Enquiry</option>';
      });

      if (typeof setServiceDial === 'function') setServiceDial(0);
      if (typeof renderDedicatedServiceView === 'function') renderDedicatedServiceView(0);
      if (typeof renderServicesCards === 'function') renderServicesCards();
      window.__cfMountTurnstile();
    }

    // C. Packages (Home Page shows ONLY top 3 packages; Packages Page shows ALL packages)
    if (Array.isArray(cms.packages) && cms.packages.length) {
      var renderPkgCard = function (pk, idx) {
        var tierCls = pk.is_featured ? 'tier-gold' : (idx === 2 ? 'tier-platinum' : 'tier-silver');
        var feats = Array.isArray(pk.features) ? pk.features : [];
        return '<div class="pricing-card ' + tierCls + '">' +
          (pk.is_featured ? '<div class="popular-tag">Most Popular</div>' : '') +
          '<h3 class="tier-name">' + esc(pk.name) + '</h3>' +
          '<div class="tier-body">' +
            '<div class="tier-price"><span class="num-val">' + esc(pk.price_label) + '</span></div>' +
            (pk.badge ? '<div class="tier-badge">' + esc(pk.badge) + '</div>' : '') +
            '<ul class="tier-features">' + feats.map(function (f) { return '<li>✓ ' + esc(f) + '</li>'; }).join('') + '</ul>' +
            '<button class="enquire-btn" data-cf-act="openBlurEnquireModal" data-cf-arg0="' + esc(pk.name + ' (' + pk.price_label + ')') + '" type="button">ENQUIRE NOW →</button>' +
          '</div></div>';
      };
      var homeGrid = document.querySelector('#packages-home .pricing-grid');
      if (homeGrid) {
        homeGrid.innerHTML = cms.packages.slice(0, 3).map(renderPkgCard).join('');
      }
      var pkgMount = document.getElementById('packagesPageMount');
      if (pkgMount) {
        pkgMount.innerHTML = '<div class="pricing-grid">' + cms.packages.map(renderPkgCard).join('') + '</div>';
      }
    }

    // D. Spotlights
    if (Array.isArray(cms.spotlights) && cms.spotlights.length) {
      var adSec = document.getElementById('adSliderSection');
      if (adSec) {
        var controls = adSec.querySelector('.ad-controls');
        adSec.querySelectorAll('.ad-slide').forEach(function (s) { s.remove(); });
        cms.spotlights.forEach(function (sp, i) {
          var slide = document.createElement('div');
          slide.className = 'ad-slide' + (i === 0 ? ' active' : '');
          var actName = sp.cta_type === 'portfolio' ? 'openPortfolioForService' : (sp.cta_type === 'service' ? 'openServiceByIndex' : 'navigateTo');
          var actArg0 = (sp.cta_type === 'portfolio' || sp.cta_type === 'service') ? String(parseInt(sp.cta_target, 10) || 0) : 'contact';
          var actArg1 = sp.cta_type === 'portfolio' ? 'all' : '';
          slide.innerHTML = '<img alt="' + esc(sp.alt_text || sp.eyebrow) + '" class="weddings-bg" src="' + esc(sp.img_url) + '" loading="lazy" decoding="async"/>' +
            '<div class="weddings-overlay"></div>' +
            '<div class="weddings-content">' +
              '<div class="weddings-eyebrow">' + esc(sp.eyebrow) + '</div>' +
              '<h2 class="weddings-title">' + esc(sp.title_line1) + '<br/><span class="white-italic">' + esc(sp.title_line2) + '</span></h2>' +
              '<button class="gold-btn" data-cf-act="' + actName + '" data-cf-arg0="' + esc(actArg0) + '"' + (actArg1 ? ' data-cf-arg1="' + esc(actArg1) + '"' : '') + ' type="button">' + esc(sp.cta_label || 'Explore') + ' <span>→</span></button>' +
            '</div>';
          adSec.insertBefore(slide, controls);
        });
        var dotsBox = document.getElementById('adDots');
        if (dotsBox) {
          dotsBox.innerHTML = cms.spotlights.map(function (_, i) {
            return '<button aria-label="Slide ' + (i + 1) + '" class="ad-dot' + (i === 0 ? ' active' : '') + '" data-slide="' + i + '" type="button"></button>';
          }).join('');
        }
      }
    }

    // E. Testimonials
    if (Array.isArray(cms.testimonials) && cms.testimonials.length) {
      var track = document.getElementById('cfStoriesTrack');
      if (track) {
        var slidesHtml = [];
        for (var i = 0; i < cms.testimonials.length; i += 2) {
          var pair = cms.testimonials.slice(i, i + 2);
          slidesHtml.push('<div class="cf-stories-slide' + (i === 0 ? ' active' : '') + '" data-story-slide="' + (i / 2) + '">' +
            pair.map(function (t, j) {
              return '<article class="cf-story-card' + (j === 1 ? ' cf-story-card-glow' : '') + '">' +
                '<div class="cf-story-quote-mark" aria-hidden="true">“</div>' +
                '<p class="cf-story-text">' + esc(t.quote) + '</p>' +
                '<div class="cf-story-rating"><span class="cf-story-stars">★★★★★</span><span class="cf-story-score">' + esc(t.rating || '5.0') + '</span></div>' +
                '<div class="cf-story-author"><div class="cf-story-avatar" aria-hidden="true">' + esc(t.initials || 'CF') + '</div><div class="cf-story-divider"></div><div class="cf-story-meta"><strong>' + esc(t.author_name) + '</strong><span>' + esc(t.author_role) + '</span></div></div>' +
              '</article>';
            }).join('') +
          '</div>');
        }
        track.innerHTML = slidesHtml.join('');
      }
    }

    // F. FAQs
    if (Array.isArray(cms.faqs) && cms.faqs.length) {
      var faqList = document.querySelector('#faq .faq-list');
      if (faqList) {
        faqList.innerHTML = cms.faqs.map(function (f, i) {
          return '<div class="faq-item' + (i === 0 ? ' open' : '') + '">' +
            '<button class="faq-question" data-cf-act="toggleFaq" type="button"><span>' + esc(f.question) + '</span><span class="faq-icon">+</span></button>' +
            '<div class="faq-answer">' + esc(f.answer) + '</div></div>';
        }).join('');
      }
    }

    // G. Blog Posts
    if (Array.isArray(cms.blogs) && cms.blogs.length && typeof BLOG_POSTS !== 'undefined') {
      BLOG_POSTS.length = 0;
      cms.blogs.forEach(function (b) {
        var bodyArr = [];
        try { bodyArr = typeof b.body_json === 'string' ? JSON.parse(b.body_json) : (b.body_json || []); } catch (e) {}
        BLOG_POSTS.push({
          cat: b.cat, date: b.date_label, title: b.title, excerpt: b.excerpt,
          img: b.img_url, service: b.service_name || 'General / Retainer Enquiry',
          body: Array.isArray(bodyArr) ? bodyArr : [b.excerpt]
        });
      });
      if (typeof renderBlogs === 'function') renderBlogs();
    }

    // H. Careers Roles
    if (Array.isArray(cms.roles) && cms.roles.length && typeof OPEN_ROLES !== 'undefined') {
      OPEN_ROLES.length = 0;
      cms.roles.forEach(function (r) {
        var resp = [];
        try { resp = typeof r.responsibilities_json === 'string' ? JSON.parse(r.responsibilities_json) : (r.responsibilities_json || []); } catch (e) {}
        OPEN_ROLES.push({
          title: r.title, type: r.job_type, mode: r.work_mode, summary: r.summary,
          responsibilities: Array.isArray(resp) ? resp : []
        });
      });
      if (typeof renderCareers === 'function') renderCareers();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      hydrateCms();
      window.__cfMountTurnstile();
    });
  } else {
    hydrateCms();
    window.__cfMountTurnstile();
  }
})();

// ===== STRICT-CSP EVENT DELEGATION (NO INLINE ONCLICK) =====
(function () {
  function runAction(el, ev) {
    var act = el.getAttribute('data-cf-act');
    if (!act) return;
    if (el.tagName === 'A' && act !== 'openExternal') ev.preventDefault();
    var a0 = el.getAttribute('data-cf-arg0');
    var a1 = el.getAttribute('data-cf-arg1');
    switch (act) {
      case 'navigateTo':
        if (typeof window.navigateTo === 'function') window.navigateTo(a0, a1 || undefined);
        if (el.hasAttribute('data-cf-close-drawer') && typeof window.closeMobileDrawer === 'function') window.closeMobileDrawer();
        break;
      case 'openServiceByIndex':
        if (typeof window.openServiceByIndex === 'function') window.openServiceByIndex(parseInt(a0 || '0', 10));
        break;
      case 'openPortfolioForService':
        if (typeof window.openPortfolioForService === 'function') window.openPortfolioForService(parseInt(a0 || '0', 10), a1 || 'all');
        break;
      case 'openServiceDetailsModal':
        if (typeof window.openServiceDetailsModal === 'function') window.openServiceDetailsModal(parseInt(a0 || '0', 10));
        break;
      case 'closeServiceDetailsModal':
        if (typeof window.closeServiceDetailsModal === 'function') window.closeServiceDetailsModal();
        break;
      case 'openBlogModal':
        if (typeof window.openBlogModal === 'function') window.openBlogModal(parseInt(a0 || '0', 10));
        break;
      case 'closeBlogModal':
        if (typeof window.closeBlogModal === 'function') window.closeBlogModal();
        break;
      case 'openCareerModal':
        if (typeof window.openCareerModal === 'function') window.openCareerModal(a0 || '');
        break;
      case 'closeCareerModal':
        if (typeof window.closeCareerModal === 'function') window.closeCareerModal();
        break;
      case 'closeMobileDrawer':
        if (typeof window.closeMobileDrawer === 'function') window.closeMobileDrawer();
        break;
      case 'cfOpenEnquiry':
        if (typeof window.cfOpenEnquiry === 'function') window.cfOpenEnquiry(a0 || 'General Enquiry', a1 || '');
        break;
      case 'openBlurEnquireModal':
        if (typeof window.openBlurEnquireModal === 'function') window.openBlurEnquireModal(a0 || '', a1 || undefined);
        break;
      case 'clearSelectedPlan':
        if (typeof window.clearSelectedPlan === 'function') window.clearSelectedPlan();
        break;
      case 'closeModalAndPortfolio':
        if (typeof window.closeModal === 'function') window.closeModal();
        if (typeof window.navigateTo === 'function') window.navigateTo('portfolio');
        break;
      case 'nextAdSlide':
        if (typeof window.nextAdSlide === 'function') window.nextAdSlide();
        break;
      case 'prevAdSlide':
        if (typeof window.prevAdSlide === 'function') window.prevAdSlide();
        break;
      case 'openActiveServicePage':
        if (typeof window.openActiveServicePage === 'function') window.openActiveServicePage();
        break;
      case 'nextServiceDial':
        if (typeof window.nextServiceDial === 'function') window.nextServiceDial();
        break;
      case 'openLegalPage':
        if (typeof window.openLegalPage === 'function') window.openLegalPage(a0 || 'privacy');
        break;
      case 'scrollToSection':
        if (typeof window.scrollToSection === 'function') window.scrollToSection(a0 || 'contact');
        break;
      case 'toggleFaq':
        if (typeof window.toggleFaq === 'function') window.toggleFaq(el);
        break;
      case 'renderDedicatedServiceView':
        if (typeof renderDedicatedServiceView === 'function') renderDedicatedServiceView(parseInt(a0 || '0', 10));
        break;
      case 'openInlineEnquire':
        if (typeof openInlineEnquire === 'function') openInlineEnquire(parseInt(a0 || '0', 10));
        break;
      case 'openRelatedWorksForService':
        if (typeof openRelatedWorksForService === 'function') openRelatedWorksForService(parseInt(a0 || '0', 10));
        break;
      case 'closeInlineEnquire':
        if (typeof closeInlineEnquire === 'function') closeInlineEnquire(parseInt(a0 || '0', 10));
        break;
      case 'submitInlineSrv':
        if (typeof submitInlineSrv === 'function') submitInlineSrv(parseInt(a0 || '0', 10), a1 || 'email');
        break;
    }
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-cf-act]') : null;
    if (el) runAction(el, ev);
  });

  // Below-the-fold iframe deferred loading via IntersectionObserver
  if ('IntersectionObserver' in window) {
    var lazyFrames = document.querySelectorAll('iframe[data-src]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var fr = entry.target;
        var ds = fr.getAttribute('data-src');
        if (ds && !fr.getAttribute('src')) {
          fr.setAttribute('src', ds);
        }
        io.unobserve(fr);
      });
    }, { rootMargin: '250px 0px' });
    lazyFrames.forEach(function (fr) { io.observe(fr); });
  }

  // Expanded Full-Site CMS Settings Hydration (hero, about, page_headers, footer)
  function applyExpandedCmsSettings() {
    var cms = window.__CF_CMS__;
    if (!cms || !cms.settings) return;
    var s = cms.settings;
    if (s.hero) {
      var h = s.hero;
      var he = document.querySelector('.hero-eyebrow');
      if (he && h.eyebrow) he.textContent = h.eyebrow;
      var hs = document.querySelector('.hero-sub');
      if (hs && h.subtitle) hs.textContent = h.subtitle;
    }
    if (s.page_headers) {
      var ph = s.page_headers;
      var srvEyebrow = document.querySelector('#page-services .section-eyebrow');
      var srvTitle = document.querySelector('#page-services .cf-subpage-h1');
      var srvSub = document.querySelector('#page-services .cf-services-hero-caption p');
      if (srvEyebrow && ph.servicesEyebrow) srvEyebrow.textContent = ph.servicesEyebrow;
      if (srvTitle && ph.servicesTitle) srvTitle.textContent = ph.servicesTitle;
      if (srvSub && ph.servicesSub) srvSub.textContent = ph.servicesSub;
      var pkgEyebrow = document.querySelector('#page-packages .section-eyebrow');
      var pkgTitle = document.querySelector('#page-packages .cf-subpage-h1');
      if (pkgEyebrow && ph.packagesEyebrow) pkgEyebrow.textContent = ph.packagesEyebrow;
      if (pkgTitle && ph.packagesTitle) pkgTitle.textContent = ph.packagesTitle;
    }
    if (s.footer) {
      var ft = s.footer;
      var fCta = document.querySelector('.cf-footer-cta-title');
      if (fCta && ft.ctaHeading) fCta.textContent = ft.ctaHeading;
      var fBio = document.querySelector('.cf-footer-bio');
      if (fBio && ft.bio) fBio.textContent = ft.bio;
      var fCopy = document.querySelector('.cf-footer-copy');
      if (fCopy && ft.copyrightText) fCopy.textContent = ft.copyrightText;
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyExpandedCmsSettings);
  } else {
    applyExpandedCmsSettings();
  }
})();
