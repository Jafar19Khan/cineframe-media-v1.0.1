"use strict";
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
const __cfServiceFormStart = Date.now();
(function () {
  const SRV = window.__CF_SERVICE_DATA__;
  const TABS = window.__CF_SERVICE_TABS__ || [];
  if (!SRV) return;

  const isEmbed = new URLSearchParams(location.search).get("embed") === "1" || window.parent !== window;
  if (isEmbed) document.documentElement.classList.add("cf-is-embed");

  // Theme Sync (localStorage + parent postMessage)
  function applyTheme(theme, persist) {
    const safe = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safe);
    const btn = document.getElementById("standaloneThemeBtn");
    if (btn) {
      btn.innerHTML = safe === "dark" ? "&#9790;" : "&#9788;";
      btn.setAttribute("aria-label", safe === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    if (persist) {
      try { localStorage.setItem("cf-theme", safe); } catch (e) {}
    }
  }
  const qsTheme = new URLSearchParams(location.search).get("theme");
  let initTheme = qsTheme || "light";
  if (!qsTheme) {
    try { initTheme = localStorage.getItem("cf-theme") || "light"; } catch (e) {}
  }
  applyTheme(initTheme, false);

  const themeBtn = document.getElementById("standaloneThemeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Service Accent Theme Variables
  if (SRV.theme) {
    const root = document.documentElement;
    root.style.setProperty("--accent", SRV.theme.accent);
    root.style.setProperty("--accent-hover", SRV.theme.hover);
    root.style.setProperty("--accent-soft", SRV.theme.soft);
    root.style.setProperty("--accent-border", SRV.theme.border);
    root.style.setProperty("--accent-rgb", SRV.theme.rgb);
  }

  // Height Reporter for parent iframe
  let lastH = 0;
  function reportHeight(force) {
    if (!isEmbed || window.parent === window) return;
    const active = document.getElementById("page-services");
    if (!active) return;
    const h = Math.ceil(Math.max(active.scrollHeight, active.getBoundingClientRect().height)) + 48;
    if (h > 300 && (force || Math.abs(h - lastH) >= 4)) {
      lastH = h;
      window.parent.postMessage({ type: "cf-embed-height", height: h, role: "services" }, "*");
    }
  }
  window.__cfReportHeight = reportHeight;

  // Render Top 5-Service Segmented Tab Bar
  const stripEl = document.getElementById("servicesVisualStrip");
  if (stripEl && TABS.length) {
    stripEl.classList.add("cf-seg-bar");
    stripEl.innerHTML = TABS.map(function (t) {
      const isActive = t.idx === SRV.idx;
      return '<a class="cf-seg-tab' + (isActive ? ' active' : '') + '" href="' + t.slug + '.html' + (isEmbed ? '?embed=1' : '') + '" data-srv-idx="' + t.idx + '" aria-current="' + (isActive ? 'page' : 'false') + '">' +
        '<span class="cf-seg-num">' + t.num + '</span>' +
        '<span class="cf-seg-label">' + t.shortTitle + '</span>' +
      '</a>';
    }).join("");

    stripEl.addEventListener("click", function (e) {
      const a = e.target.closest(".cf-seg-tab");
      if (!a) return;
      const idx = parseInt(a.getAttribute("data-srv-idx"), 10);
      if (idx === SRV.idx) { e.preventDefault(); return; }
      if (isEmbed && window.parent !== window) {
        e.preventDefault();
        window.parent.postMessage({ type: "cf-open-services", index: idx }, "*");
      }
    });
  }

  // Scope Accordion Toggle
  window.toggleScopeRow = function (idx) {
    const row = document.getElementById("scopeRow_" + idx);
    if (!row) return;
    row.classList.toggle("expanded");
    const main = row.querySelector(".scope-row-main");
    if (main) main.setAttribute("aria-expanded", String(row.classList.contains("expanded")));
    setTimeout(function () { reportHeight(true); }, 80);
    setTimeout(function () { reportHeight(true); }, 360);
  };

  // Keyboard support for scope rows
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList.contains("scope-row-main")) {
      e.preventDefault();
      e.target.click();
    }
    if (e.key === "Escape") {
      closeEnquireModal();
      const drawer = document.getElementById("mobileDrawer");
      if (drawer && drawer.classList.contains("open")) toggleMobileMenu();
    }
  });

  // Open Portfolio Works for this service
  window.openWorksForService = function (srvIdx, filterCat) {
    const idx = Number.isInteger(srvIdx) ? srvIdx : SRV.idx;
    const cat = filterCat || "all";
    if (isEmbed && window.parent !== window) {
      window.parent.postMessage({ type: "cf-open-portfolio", index: idx, category: cat }, "*");
    } else {
      const hash = "#portfolio/" + idx + (cat && cat !== "all" ? "/" + encodeURIComponent(cat) : "");
      window.location.href = "../index.html" + hash;
    }
  };

  // Mobile Menu Toggle (standalone mode)
  window.toggleMobileMenu = function () {
    const drawer = document.getElementById("mobileDrawer");
    const btn = document.getElementById("mobileMenuBtn");
    if (!drawer || !btn) return;
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  };

  // Enquiry Modal (relays to parent when embedded; opens standalone modal when direct)
  let selectedBudget = "₹6,999 – ₹12,999";
  let modalSubPoint = "";
  window.openEnquireModal = function (serviceTitle, subName) {
    const title = serviceTitle || SRV.title;
    const detail = subName || "";
    if (isEmbed && window.parent !== window) {
      window.parent.postMessage({ type: "cf-open-enquiry", service: title, detail: detail }, "*");
      return;
    }
    modalSubPoint = detail;
    const modal = document.getElementById("blurEnquireModal");
    if (!modal) return;
    const svcEl = document.getElementById("modalLeftService");
    const subEl = document.getElementById("modalLeftSub");
    const bgEl = document.getElementById("modalLeftBg");
    if (svcEl) svcEl.textContent = title;
    if (subEl) subEl.textContent = detail ? "Scope: " + detail : SRV.summary;
    if (bgEl && SRV.heroImg) bgEl.src = SRV.heroImg;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    var tsHost = document.getElementById("serviceModalTurnstile");
    if (tsHost && window.__CF_TURNSTILE_SITE_KEY__ && window.turnstile && !tsHost.getAttribute("data-rendered")) {
      try {
        window.turnstile.render(tsHost, {
          sitekey: window.__CF_TURNSTILE_SITE_KEY__,
          theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"
        });
        tsHost.setAttribute("data-rendered", "1");
      } catch (e) {}
    }
    const nameEl = document.getElementById("mName");
    if (nameEl) setTimeout(function () { nameEl.focus(); }, 40);
  };

  window.closeEnquireModal = function () {
    const modal = document.getElementById("blurEnquireModal");
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  window.selectBudgetPill = function (btn, val) {
    selectedBudget = val;
    document.querySelectorAll("#budgetPills .budget-pill").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
  };

  function validPhone(p) {
    const digits = (p || "").replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
  }

  window.submitEnquiry = function () {
    const form = document.getElementById("modalForm");
    const name = ((document.getElementById("mName") || {}).value || "").trim();
    const email = ((document.getElementById("mEmail") || {}).value || "").trim();
    const phone = ((document.getElementById("mPhone") || {}).value || "").trim();
    const notes = ((document.getElementById("mNotes") || {}).value || "").trim();
    const statusEl = document.getElementById("standaloneFormStatus");

    if (!name || !email || !email.includes("@") || !phone || !notes) {
      if (statusEl) {
        statusEl.textContent = "Please fill in your name, valid email address, mobile number, and project details.";
        statusEl.style.color = "#DC2626";
      }
      return;
    }
    if (!validPhone(phone)) {
      if (statusEl) {
        statusEl.textContent = "Please enter a valid 10-digit mobile number.";
        statusEl.style.color = "#DC2626";
      }
      return;
    }

    var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    var origBtnText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
    if (statusEl) { statusEl.textContent = ""; }

    var company = ((document.getElementById("mCompany") || {}).value || "").trim() || "Not specified";
    var turnstileInput = form ? form.querySelector('input[name="cf-turnstile-response"]') : null;
    var hpInput = document.getElementById("mWebsite");
    var attr = {};
    try { attr = JSON.parse(sessionStorage.getItem("cf_attr") || "{}"); } catch (e) {}
    var payload = {
      name: name,
      email: email,
      form_started_at: __cfServiceFormStart,
      website_url: hpInput ? hpInput.value : "",
      phone: phone,
      company: company,
      service: SRV.title,
      budget: selectedBudget,
      notes: (modalSubPoint ? ("Scope: " + modalSubPoint + "\n") : "") + notes,
      source: location.pathname,
      form_source: "service_modal",
      referrer_host: attr.referrer_host || document.referrer || "",
      utm_source: attr.utm_source || "",
      utm_medium: attr.utm_medium || "",
      utm_campaign: attr.utm_campaign || "",
      landing_path: attr.landing_path || location.pathname,
      "cf-turnstile-response": turnstileInput ? turnstileInput.value : ""
    };

    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.data || !res.data.ok) {
          if (statusEl) {
            statusEl.textContent = (res.data && res.data.error) || "Could not submit enquiry. Please try again.";
            statusEl.style.color = "#DC2626";
          }
          if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = origBtnText; }
          return;
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = origBtnText; }
        if (form) form.reset();
        if (typeof window.closeEnquireModal === "function") window.closeEnquireModal();
        showSpCenterThanks(name);
      }).catch(function () {
        if (statusEl) {
          statusEl.textContent = "Network error while submitting. Please check your connection and try again.";
          statusEl.style.color = "#DC2626";
        }
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = origBtnText; }
      });
    return;
  };

  function showSpCenterThanks(name) {
    var existing = document.getElementById("spCenterThanks");
    if (existing) existing.remove();
    var pop = document.createElement("div");
    pop.id = "spCenterThanks";
    pop.style.cssText = "position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,12,22,0.48);backdrop-filter:blur(6px);";
    var cardBg = document.documentElement.getAttribute("data-theme") === "dark" ? "#151519" : "#FFFFFF";
    var cardInk = document.documentElement.getAttribute("data-theme") === "dark" ? "#F7F4EE" : "#161618";
    pop.innerHTML = '<div style="position:relative;width:min(420px,100%);background:' + cardBg + ';color:' + cardInk + ';border:1px solid rgba(243,169,28,0.45);border-radius:22px;padding:30px 24px 24px;text-align:center;box-shadow:0 26px 64px rgba(0,0,0,0.28);font-family:Poppins,sans-serif;">' +
      '<button type="button" aria-label="Close" id="spThanksX" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(128,128,128,0.25);background:transparent;color:' + cardInk + ';font-size:20px;cursor:pointer;">×</button>' +
      '<div style="width:50px;height:50px;margin:0 auto 12px;border-radius:50%;background:#16A34A;color:#fff;font-size:24px;font-weight:700;display:flex;align-items:center;justify-content:center;">✓</div>' +
      '<h3 style="margin:0 0 8px;font-size:22px;">Thank You!</h3>' +
      '<p style="margin:0;font-size:13.5px;opacity:0.84;line-height:1.55;">Thank you, ' + escHtml(name) + '! We\u2019ve received your enquiry at CineFrame Media. Our team will reach out within 24 working hours.</p>' +
    '</div>';
    document.body.appendChild(pop);
    var tmr = setTimeout(function () { if (pop.parentNode) pop.remove(); }, 4500);
    var xBtn = document.getElementById("spThanksX");
    if (xBtn) xBtn.onclick = function () { clearTimeout(tmr); pop.remove(); };
    pop.onclick = function (ev) { if (ev.target === pop) { clearTimeout(tmr); pop.remove(); } };
  };

  // Listen for parent messages (theme updates)
  window.addEventListener("message", function (event) {
    const d = event.data || {};
    if (d.type === "cf-theme" && d.theme) applyTheme(d.theme, false);
    if (d.type === "cf-set-page" && d.theme) {
      applyTheme(d.theme, false);
      reportHeight(true);
    }
  });

  // ResizeObserver for automatic iframe height sync
  if (isEmbed) {
    const ps = document.getElementById("page-services");
    if (window.ResizeObserver && ps) {
      new ResizeObserver(function () { reportHeight(false); }).observe(ps);
    }
    window.addEventListener("load", function () {
      reportHeight(true);
      setTimeout(function () { reportHeight(true); }, 250);
      setTimeout(function () { reportHeight(true); }, 700);
    });
    window.addEventListener("resize", function () { reportHeight(false); });
    setTimeout(function () { reportHeight(true); }, 100);
  }

  // CSP-safe event delegation for service page actions
  document.addEventListener("click", function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!el) return;
    var act = el.getAttribute("data-action");
    if (act === "toggle-scope") {
      var idx = parseInt(el.getAttribute("data-scope-idx") || "0", 10);
      if (typeof window.toggleScopeRow === "function") window.toggleScopeRow(idx);
    } else if (act === "open-enquire") {
      if (typeof window.openEnquireModal === "function") window.openEnquireModal(el.getAttribute("data-srv-title") || "", "");
    } else if (act === "toggle-mobile-menu") {
      if (typeof window.toggleMobileMenu === "function") window.toggleMobileMenu();
    } else if (act === "mobile-enquire") {
      if (typeof window.toggleMobileMenu === "function") window.toggleMobileMenu();
      if (typeof window.openEnquireModal === "function") window.openEnquireModal(el.getAttribute("data-srv-title") || "", "");
    } else if (act === "open-works") {
      var sIdx = parseInt(el.getAttribute("data-srv-idx") || "0", 10);
      if (typeof window.openWorksForService === "function") window.openWorksForService(sIdx, "all");
    } else if (act === "overlay-close-enquire") {
      if (ev.target === el && typeof window.closeEnquireModal === "function") window.closeEnquireModal();
    } else if (act === "close-enquire") {
      if (typeof window.closeEnquireModal === "function") window.closeEnquireModal();
    } else if (act === "select-budget") {
      if (typeof window.selectBudgetPill === "function") window.selectBudgetPill(el, el.getAttribute("data-budget") || "");
    }
  });
  var mf = document.getElementById("modalForm");
  if (mf) {
    mf.addEventListener("submit", function (e) {
      e.preventDefault();
      if (typeof window.submitEnquiry === "function") window.submitEnquiry();
    });
  }
})();
