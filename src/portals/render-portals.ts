import { escHtml } from '../services/security';

const SHARED_PORTAL_CSS = `
:root {
  --bg-page: #FDFBF7;
  --bg-card: #FFFFFF;
  --bg-subtle: #F5F1E8;
  --text-main: #161618;
  --text-muted: #5A5751;
  --border: rgba(22, 22, 24, 0.12);
  --gold-light: #F3A91C;
  --gold-mid: #DE8E0B;
  --gold-dark: #BA6D00;
  --danger: #B91C1C;
  --success: #15803D;
  --radius: 12px;
}
html[data-theme="dark"] {
  --bg-page: #0B0B0D;
  --bg-card: #151519;
  --bg-subtle: #1D1D23;
  --text-main: #F7F4EE;
  --text-muted: #A4A096;
  --border: rgba(247, 244, 238, 0.12);
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg-page);
  color: var(--text-main);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, .brand-serif {
  font-family: 'Playfair Display', Georgia, serif;
  letter-spacing: -0.01em;
}
button, input, select, textarea {
  font-family: inherit;
  font-size: 0.92rem;
  color: var(--text-main);
}
input, select, textarea {
  width: 100%;
  padding: 0.62rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-page);
  outline: none;
  transition: border-color .15s;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--gold-mid);
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.58rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  transition: background .15s, border-color .15s, transform .1s;
}
.btn:hover { border-color: var(--gold-mid); }
.btn-primary {
  background: linear-gradient(135deg, var(--gold-light), var(--gold-mid));
  color: #161618;
  border-color: transparent;
}
.btn-primary:hover { filter: brightness(1.04); }
.btn-danger { color: var(--danger); border-color: rgba(185,28,28,0.3); }
.btn-sm { padding: 0.38rem 0.72rem; font-size: 0.82rem; }
.badge {
  display: inline-block;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--bg-subtle);
  border: 1px solid var(--border);
}
.badge-gold { background: rgba(222, 142, 11, 0.16); color: var(--gold-dark); border-color: rgba(222, 142, 11, 0.35); }
html[data-theme="dark"] .badge-gold { color: var(--gold-light); }
.badge-ok { background: rgba(21,128,61,0.14); color: var(--success); border-color: rgba(21,128,61,0.3); }
.badge-warn { background: rgba(185,28,28,0.12); color: var(--danger); border-color: rgba(185,28,28,0.3); }

.auth-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}
.auth-card {
  width: 100%;
  max-width: 420px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 20px 50px rgba(0,0,0,0.08);
}
.shell { display: flex; min-height: 100vh; }
.sidebar {
  width: 256px;
  flex-shrink: 0;
  background: var(--bg-card);
  border-right: 1px solid var(--border);
  padding: 1.25rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.nav-item {
  width: 100%;
  text-align: left;
  padding: 0.62rem 0.85rem;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-weight: 600;
  cursor: pointer;
}
.nav-item:hover, .nav-item.active {
  background: var(--bg-subtle);
  color: var(--text-main);
}
.nav-item.active { border-left: 3px solid var(--gold-mid); }
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.content { padding: 1.5rem; max-width: 1280px; width: 100%; }
.grid-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.15rem;
  margin-bottom: 1rem;
}
.stat-val { font-size: 1.75rem; font-weight: 700; margin-top: 0.25rem; }
.stat-lbl { font-size: 0.82rem; color: var(--text-muted); font-weight: 600; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
th, td { text-align: left; padding: 0.68rem 0.75rem; border-bottom: 1px solid var(--border); vertical-align: top; }
th { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); }
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.85rem; }
.field { margin-bottom: 0.85rem; }
.field label { display: block; font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.3rem; }
.row-actions { display: flex; gap: 0.45rem; flex-wrap: wrap; align-items: center; }
.mobile-nav-btn { display: none; }
.toast {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  background: #161618;
  color: #F7F4EE;
  padding: 0.72rem 1.1rem;
  border-radius: 10px;
  border: 1px solid var(--gold-mid);
  z-index: 99;
  display: none;
  font-size: 0.88rem;
}
@media (max-width: 900px) {
  .sidebar {
    position: fixed;
    left: -270px;
    top: 0;
    bottom: 0;
    z-index: 50;
    transition: left .2s ease;
  }
  .sidebar.open { left: 0; }
  .mobile-nav-btn { display: inline-flex; }
}
`;

export function renderOwnerPortalHtml(portalPath: string): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Owner Studio — CINE FRAME MEDIA</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>${SHARED_PORTAL_CSS}</style>
</head>
<body>
  <div id="toast" class="toast" role="status"></div>

  <div id="authView" class="auth-wrap">
    <div class="auth-card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <div class="badge badge-gold">OWNER STUDIO</div>
          <h1 style="margin:0.45rem 0 0;font-size:1.55rem;">CINE FRAME MEDIA</h1>
        </div>
        <button type="button" class="btn btn-sm" id="themeBtnAuth">Theme</button>
      </div>
      <p style="color:var(--text-muted);font-size:0.88rem;margin:0 0 1.25rem;">Sign in with your Founder or Owner account to manage enquiries, content, SEO, media, and projects.</p>
      <form id="loginForm">
        <div class="field"><label for="loginEmail">Email</label><input id="loginEmail" type="email" required autocomplete="username"></div>
        <div class="field"><label for="loginPass">Password</label><input id="loginPass" type="password" required autocomplete="current-password"></div>
        <div class="field" id="totpWrap" style="display:none;"><label for="loginTotp">2FA Authenticator Code</label><input id="loginTotp" type="text" inputmode="numeric" maxlength="6" placeholder="6-digit code"></div>
        <div id="loginErr" style="color:var(--danger);font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Sign In to Owner Studio</button>
        <div style="margin-top:0.75rem;text-align:right;">
          <button type="button" id="showForgotBtn" style="background:none;border:none;color:var(--gold-dark);font-weight:600;font-size:0.82rem;cursor:pointer;">Forgot Password?</button>
        </div>
      </form>
      <form id="forgotForm" style="display:none;">
        <div class="field"><label for="forgotEmail">Account Email</label><input id="forgotEmail" type="email" required placeholder="owner@cineframemedia.in"></div>
        <div id="forgotMsg" style="font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Send 15-Min Reset Link</button>
        <div style="margin-top:0.75rem;text-align:center;">
          <button type="button" id="backToLoginBtn" style="background:none;border:none;color:var(--text-muted);font-weight:600;font-size:0.82rem;cursor:pointer;">Back to Sign In</button>
        </div>
      </form>
      <form id="resetForm" style="display:none;">
        <div class="field"><label for="resetNewPass">New Password (min 10 chars)</label><input id="resetNewPass" type="password" minlength="10" required></div>
        <div id="resetMsg" style="font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Set New Password</button>
      </form>
    </div>
  </div>

  <div id="appView" class="shell" style="display:none;">
    <aside id="sidebar" class="sidebar">
      <div style="padding:0.25rem 0.6rem 0.9rem;border-bottom:1px solid var(--border);margin-bottom:0.5rem;">
        <div class="brand-serif" style="font-size:1.1rem;font-weight:700;">CINE FRAME</div>
        <div style="font-size:0.75rem;color:var(--text-muted);" id="ownerIdentity">Owner Studio</div>
      </div>
      <button class="nav-item active" data-tab="overview">Overview</button>
      <button class="nav-item" data-tab="homepage" data-owner-only="1">Home Page</button>
      <button class="nav-item" data-tab="services" data-perm="can_manage_seo">Services</button>
      <button class="nav-item" data-tab="ourwork" data-perm="can_manage_portfolio">Our Work</button>
      <button class="nav-item" data-tab="packages" data-owner-only="1">Packages</button>
      <button class="nav-item" data-tab="about" data-perm="can_manage_team">About &amp; Team</button>
      <button class="nav-item" data-tab="certificates" data-perm="can_manage_certificates">Certificates</button>
      <button class="nav-item" data-tab="blogs" data-owner-only="1">Blogs</button>
      <button class="nav-item" data-tab="careers" data-perm="can_manage_inquiries">Careers</button>
      <button class="nav-item" data-tab="contact" data-perm="can_manage_inquiries">Contact &amp; Leads</button>
      <button class="nav-item" data-tab="legalseo" data-perm="can_manage_seo">Legal &amp; SEO</button>
      <button class="nav-item" data-tab="projects" data-owner-only="1">Projects &amp; Tasks</button>
      <button class="nav-item" data-tab="analytics" data-owner-only="1">Traffic &amp; Attribution</button>
      <button class="nav-item" data-tab="threats" data-owner-only="1">Security &amp; Threats</button>
      <button class="nav-item" data-tab="security" data-perm="can_manage_users">Users &amp; Permissions</button>
      <div style="margin-top:auto;padding-top:1rem;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:0.45rem;">
        <a href="/" target="_blank" class="btn btn-sm">View Live Site</a>
        <button type="button" class="btn btn-sm btn-danger" id="logoutBtn">Sign Out</button>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="row-actions">
          <button type="button" class="btn btn-sm mobile-nav-btn" id="menuToggleBtn">Menu</button>
          <span class="badge" id="publishBadge">Version 1</span>
        </div>
        <div class="row-actions">
          <button type="button" class="btn btn-sm" id="themeBtnApp">Theme</button>
          <button type="button" class="btn btn-sm" id="previewBtn">Preview Draft</button>
          <button type="button" class="btn btn-sm btn-primary" id="publishBtn">Publish Changes</button>
        </div>
      </header>
      <main id="tabContent" class="content"></main>
    </div>
  </div>

  <script nonce="__CF_CSP_NONCE__">
  (function(){
    var CSRF = '';
    var USER = null;
    var ACTIVE_TAB = 'overview';

    function toast(msg) {
      var el = document.getElementById('toast');
      el.textContent = msg;
      el.style.display = 'block';
      clearTimeout(window.__tTimer);
      window.__tTimer = setTimeout(function(){ el.style.display = 'none'; }, 3500);
    }

    function toggleTheme() {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('cf_portal_theme', next);
    }
    var savedTheme = localStorage.getItem('cf_portal_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeBtnAuth').onclick = toggleTheme;
    document.getElementById('themeBtnApp').onclick = toggleTheme;
    document.getElementById('menuToggleBtn').onclick = function(){
      document.getElementById('sidebar').classList.toggle('open');
    };

    async function api(url, opts) {
      opts = opts || {};
      opts.headers = opts.headers || {};
      if (CSRF && opts.method && opts.method !== 'GET') {
        opts.headers['X-CSRF-Token'] = CSRF;
      }
      var res = await fetch(url, opts);
      var ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        var data = await res.json();
        if (!res.ok && !data.requires_2fa) throw new Error(data.error || ('Request failed (' + res.status + ')'));
        return data;
      }
      if (!res.ok) {
        var txt = await res.text().catch(function(){ return ''; });
        throw new Error(txt || ('Request failed (' + res.status + ')'));
      }
      return res;
    }

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
      });
    }

    async function boot() {
      try {
        var me = await api('/api/auth/me');
        var hasPerms = me.user && (me.user.is_owner === 1 || Object.values(me.user.permissions || {}).some(Boolean));
        if (me.authenticated && hasPerms) {
          CSRF = me.csrfToken;
          USER = me.user;
          applyNavPermissions();
          document.getElementById('authView').style.display = 'none';
          document.getElementById('appView').style.display = 'flex';
          document.getElementById('ownerIdentity').textContent = USER.name + ' · ' + USER.role;
          loadTab('overview');
          return;
        }
      } catch (e) {}
      document.getElementById('authView').style.display = 'flex';
      document.getElementById('appView').style.display = 'none';
    }

    document.getElementById('loginForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('loginErr');
      errEl.style.display = 'none';
      try {
        var res = await api('/api/auth/login', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            email: document.getElementById('loginEmail').value.trim(),
            password: document.getElementById('loginPass').value,
            totp_code: document.getElementById('loginTotp').value.trim()
          })
        });
        if (res.requires_2fa) {
          document.getElementById('totpWrap').style.display = 'block';
          errEl.textContent = res.error || 'Enter your 2FA code.';
          errEl.style.display = 'block';
          return;
        }
        var hasPerms = res.user && (res.user.is_owner === 1 || Object.values(res.user.permissions || {}).some(Boolean));
        if (!hasPerms) {
          throw new Error('Studio Admin privileges required for this portal.');
        }
        CSRF = res.csrfToken;
        USER = res.user;
        applyNavPermissions();
        document.getElementById('authView').style.display = 'none';
        document.getElementById('appView').style.display = 'flex';
        document.getElementById('ownerIdentity').textContent = USER.name + ' · ' + USER.role;
        loadTab('overview');
        attachMediaPickers(root);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.style.display = 'block';
      }
    };

    document.getElementById('logoutBtn').onclick = async function() {
      await api('/api/auth/logout', { method: 'POST' }).catch(function(){});
      location.reload();
    };

    document.getElementById('previewBtn').onclick = async function() {
      try {
        var res = await api('/api/owner/preview-token', { method: 'POST' });
        window.open(res.previewUrl, '_blank');
      } catch (e) { toast(e.message); }
    };

    document.getElementById('publishBtn').onclick = async function() {
      try {
        var res = await api('/api/owner/publish', { method: 'POST' });
        toast('Published live version ' + res.published_version);
        loadTab(ACTIVE_TAB);
      } catch (e) { toast(e.message); }
    };

    document.querySelectorAll('.nav-item[data-tab]').forEach(function(btn) {
      btn.onclick = function() {
        document.querySelectorAll('.nav-item').forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        document.getElementById('sidebar').classList.remove('open');
        loadTab(btn.getAttribute('data-tab'));
      };
    });

    async function loadTab(tab) {
      ACTIVE_TAB = tab;
      var root = document.getElementById('tabContent');
      root.innerHTML = '<div class="card">Loading...</div>';
      try {
        if (tab === 'overview') return await renderOverview(root);
        if (tab === 'homepage') return await renderSectionHub(root, 'Home Page CMS', [
          { id: 'sitecontent', label: 'Hero, Stats & Stories' },
          { id: 'wall', label: '3D Studio Wall' },
          { id: 'spotlights', label: 'Spotlights Carousel' }
        ]);
        if (tab === 'ourwork') return await renderSectionHub(root, 'Our Work (Portfolio, Reels & Media)', [
          { id: 'cms', label: 'Portfolio & Media' },
          { id: 'reels', label: 'Reels & Films' }
        ]);
        if (tab === 'about') return await renderAboutAndTeam(root);
        if (tab === 'certificates') return await renderCertificatesTab(root);
        if (tab === 'blogs') return await renderBlogsTab(root);
        if (tab === 'careers') return await renderSectionHub(root, 'Careers & Applications', [
          { id: 'applications', label: 'Applications' },
          { id: 'roles', label: 'Open Roles' }
        ]);
        if (tab === 'contact') return await renderSectionHub(root, 'Contact, Leads & Newsletter', [
          { id: 'enquiries', label: 'Enquiries & Leads' },
          { id: 'contactinfo', label: 'Contact Details' },
          { id: 'newsletter', label: 'Newsletter' }
        ]);
        if (tab === 'legalseo') return await renderSectionHub(root, 'Legal Pages & SEO', [
          { id: 'legal', label: 'Privacy & Terms' },
          { id: 'seo', label: 'Page SEO & Redirects' }
        ]);
        if (tab === 'sitecontent') return await renderSiteContent(root);
        if (tab === 'enquiries') return await renderEnquiries(root);
        if (tab === 'reels') return await renderReels(root);
        if (tab === 'team') return await renderTeam(root);
        if (tab === 'applications') return await renderApplications(root);
        if (tab === 'newsletter') return await renderNewsletter(root);
        if (tab === 'projects') return await renderProjects(root);
        if (tab === 'services') return await renderServices(root);
        if (tab === 'cms') return await renderCms(root);
        if (tab === 'packages') return await renderPackages(root);
        if (tab === 'wall') return await renderWall(root);
        if (tab === 'spotlights') return await renderSpotlights(root);
        if (tab === 'legal') return await renderLegal(root);
        if (tab === 'seo') return await renderSeo(root);
        if (tab === 'analytics') return await renderAnalytics(root);
        if (tab === 'threats') return await renderThreats(root);
        if (tab === 'security') return await renderSecurity(root);
      } catch (e) {
        root.innerHTML = '<div class="card" style="color:var(--danger);">Error: ' + esc(e.message) + '</div>';
      }
    }

    async function renderOverview(root) {
      var [data, health] = await Promise.all([
        api('/api/owner/dashboard'),
        api('/api/owner/system-health').catch(function(){ return null; })
      ]);
      var s = data.stats;
      var ps = data.publishState || {};
      var badge = document.getElementById('publishBadge');
      if (ps.draft_version > ps.published_version) {
        badge.textContent = 'Unpublished Draft (v' + ps.draft_version + ' > live v' + ps.published_version + ')';
        badge.className = 'badge badge-gold';
      } else {
        badge.textContent = 'Live v' + (ps.published_version || 1);
        badge.className = 'badge badge-ok';
      }
      var alertBanner = (health && health.highAlerts24h > 0)
        ? '<div class="card" style="border-color:var(--danger);background:rgba(185,28,28,0.08);display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">' +
            '<div><strong style="color:var(--danger);">Security Alert:</strong> ' + health.highAlerts24h + ' high/critical security event(s) in the last 24 hours.</div>' +
            '<button class="btn btn-sm btn-danger" id="goThreatsBtn">Inspect Threats</button>' +
          '</div>'
        : '';
      var rq = (health && health.resendQuota) || { sent: 0, limit: 100, softWarn: false };
      var bnd = (health && health.bindings) || {};
      var sec = (health && health.secrets) || {};
      var healthCard = health
        ? '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">' +
            '<h3 style="margin:0;">System Health &amp; Resend Quota</h3>' +
            (USER && USER.is_owner === 1 ? '<a href="/api/owner/backup/cms" class="btn btn-sm">Download CMS Backup (.json)</a>' : '') +
          '</div>' +
          '<div class="row-actions" style="margin-top:0.75rem;">' +
            '<span class="badge ' + (bnd.d1 ? 'badge-ok' : 'badge-warn') + '">D1: ' + (bnd.d1 ? 'OK' : 'Error') + '</span>' +
            '<span class="badge ' + (bnd.kv ? 'badge-ok' : 'badge-warn') + '">KV: ' + (bnd.kv ? 'OK' : 'Error') + '</span>' +
            '<span class="badge ' + (bnd.r2 ? 'badge-ok' : 'badge-warn') + '">R2: ' + (bnd.r2 ? 'OK' : 'Error') + '</span>' +
            '<span class="badge ' + (sec.turnstile ? 'badge-ok' : 'badge-gold') + '">Turnstile: ' + (sec.turnstile ? 'Configured' : 'Local/Off') + '</span>' +
            '<span class="badge ' + (sec.resend ? 'badge-ok' : 'badge-gold') + '">Resend: ' + (sec.resend ? 'Configured' : 'Local/Off') + '</span>' +
            '<span class="badge ' + (rq.softWarn ? 'badge-warn' : 'badge-ok') + '">Daily Email Quota: ' + esc(rq.sent) + ' / ' + esc(rq.limit) + '</span>' +
          '</div></div>'
        : '';
      root.innerHTML = '<h2 style="margin-top:0;">Studio Overview</h2>' +
        alertBanner +
        '<div class="grid-stats">' +
          '<div class="card"><div class="stat-lbl">New Enquiries</div><div class="stat-val">' + s.newEnquiries + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Total Enquiries</div><div class="stat-val">' + s.totalEnquiries + '</div></div>' +
          '<div class="card"><div class="stat-lbl">New Applications</div><div class="stat-val">' + s.newApplications + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Active Projects</div><div class="stat-val">' + s.activeProjects + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Tasks Awaiting Review</div><div class="stat-val">' + s.tasksAwaitingReview + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Newsletter Subscribers</div><div class="stat-val">' + s.newsletterSubscribers + '</div></div>' +
        '</div>' +
        healthCard +
        '<div class="card"><h3 style="margin-top:0;">Publishing State</h3><p style="color:var(--text-muted);">Last published: ' + esc(ps.published_at || 'Initial') + ' by ' + esc(ps.published_by || 'system') + '</p></div>';
      var gt = document.getElementById('goThreatsBtn');
      if (gt) gt.onclick = function(){
        var nav = document.querySelector('.nav-item[data-tab="threats"]');
        if (nav) nav.click();
      };
    }

    var ENQ_FILTER = { q: '', status: 'all' };
    async function renderEnquiries(root) {
      var qs = '?status=' + encodeURIComponent(ENQ_FILTER.status) + '&q=' + encodeURIComponent(ENQ_FILTER.q);
      var data = await api('/api/owner/enquiries' + qs);
      var rows = data.enquiries || [];
      var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<h2 style="margin:0;">Enquiries &amp; Leads (' + rows.length + ')</h2>' +
        '<div class="row-actions">' +
          '<input id="enqSearchInp" placeholder="Search name, phone, service..." value="' + esc(ENQ_FILTER.q) + '" style="max-width:220px;">' +
          '<select id="enqStatusSel" style="max-width:150px;">' +
            ['all','New','In Progress','Closed','Spam'].map(function(st){
              return '<option value="' + st + '"' + (ENQ_FILTER.status === st ? ' selected' : '') + '>' + (st === 'all' ? 'All Statuses' : st) + '</option>';
            }).join('') +
          '</select>' +
          '<button class="btn btn-sm btn-primary" id="enqFilterBtn">Filter</button>' +
          '<a href="/api/owner/enquiries/export.csv" class="btn btn-sm">Export CSV</a>' +
        '</div></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Lead</th><th>Service &amp; Budget</th><th>Source / Attribution</th><th>Notes</th><th>Status</th><th>Actions</th></tr></thead><tbody>';
      rows.forEach(function(r) {
        var waNum = String(r.phone || '').replace(/[^0-9]/g, '');
        if (waNum.length === 10) waNum = '91' + waNum;
        var attrParts = [r.form_source || r.source || '', r.utm_source ? ('UTM: ' + r.utm_source) : '', r.referrer_host && r.referrer_host !== 'direct' ? ('Ref: ' + r.referrer_host) : ''].filter(Boolean);
        html += '<tr>' +
          '<td><strong>' + esc(r.name) + '</strong><br><span style="font-size:0.8rem;color:var(--text-muted);">' + esc(r.company) + ' · ' + esc(r.email || 'No email') + '<br>' + esc(r.phone) + '</span></td>' +
          '<td>' + esc(r.service) + '<br><span class="badge">' + esc(r.budget) + '</span></td>' +
          '<td style="font-size:0.78rem;color:var(--text-muted);">' + (attrParts.length ? attrParts.map(esc).join('<br>') : 'Direct') + '</td>' +
          '<td style="max-width:240px;">' + esc(r.notes) + '<br><input type="text" data-note-id="' + esc(r.id) + '" value="' + esc(r.internal_notes || '') + '" placeholder="Internal note..." style="margin-top:0.4rem;"></td>' +
          '<td><select data-status-id="' + esc(r.id) + '">' +
            ['New','In Progress','Closed','Spam'].map(function(st){
              var cur = r.inquiry_status || (r.status === 'new' ? 'New' : (r.status === 'won' || r.status === 'archived') ? 'Closed' : 'In Progress');
              return '<option value="' + st + '"' + (cur === st ? ' selected' : '') + '>' + st + '</option>';
            }).join('') +
          '</select></td>' +
          '<td class="row-actions">' +
            '<button class="btn btn-sm btn-primary" data-save-enq="' + esc(r.id) + '">Save</button>' +
            '<button class="btn btn-sm btn-danger" data-spam-enq="' + esc(r.id) + '">Spam</button>' +
            '<a class="btn btn-sm" href="https://wa.me/' + esc(waNum) + '" target="_blank" rel="noopener">WhatsApp</a>' +
            (r.email ? '<a class="btn btn-sm" href="mailto:' + esc(r.email) + '">Email</a>' : '') +
          '</td></tr>';
      });
      html += '</tbody></table></div>';
      root.innerHTML = html;
      document.getElementById('enqFilterBtn').onclick = function(){
        ENQ_FILTER.q = document.getElementById('enqSearchInp').value.trim();
        ENQ_FILTER.status = document.getElementById('enqStatusSel').value;
        renderEnquiries(root);
      };
      root.querySelectorAll('[data-save-enq]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-save-enq');
          var status = root.querySelector('[data-status-id="' + id + '"]').value;
          var internal_notes = root.querySelector('[data-note-id="' + id + '"]').value;
          await api('/api/owner/enquiries/' + id, {
            method: 'PATCH',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ inquiry_status: status, internal_notes: internal_notes })
          });
          toast('Enquiry updated');
        };
      });
      root.querySelectorAll('[data-spam-enq]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-spam-enq');
          await api('/api/owner/enquiries/' + id, {
            method: 'PATCH',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ inquiry_status: 'Spam' })
          });
          toast('Marked as Spam');
          renderEnquiries(root);
        };
      });
    }

    async function renderApplications(root) {
      var data = await api('/api/owner/applications');
      var rows = data.applications || [];
      var html = '<h2 style="margin-top:0;">Career Applications (' + rows.length + ')</h2><div class="card table-wrap"><table><thead><tr><th>Applicant</th><th>Role</th><th>Portfolio &amp; Resume</th><th>Status</th><th>Save</th></tr></thead><tbody>';
      rows.forEach(function(r){
        html += '<tr>' +
          '<td><strong>' + esc(r.name) + '</strong><br><span style="font-size:0.8rem;color:var(--text-muted);">' + esc(r.email) + ' · ' + esc(r.phone) + '</span></td>' +
          '<td>' + esc(r.role_title) + '</td>' +
          '<td><a href="' + esc(r.portfolio_url) + '" target="_blank" rel="noopener">Portfolio Link</a>' +
          (r.resume_r2_key ? ' · <a href="/api/owner/applications/' + esc(r.id) + '/resume">Download Resume</a>' : '') + '</td>' +
          '<td><select data-app-status="' + esc(r.id) + '">' +
            ['new','shortlisted','interviewing','hired','rejected'].map(function(st){
              return '<option value="' + st + '"' + (r.status === st ? ' selected' : '') + '>' + st + '</option>';
            }).join('') +
          '</select></td>' +
          '<td><button class="btn btn-sm btn-primary" data-save-app="' + esc(r.id) + '">Save</button></td></tr>';
      });
      html += '</tbody></table></div>';
      root.innerHTML = html;
      root.querySelectorAll('[data-save-app]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-save-app');
          var status = root.querySelector('[data-app-status="' + id + '"]').value;
          await api('/api/owner/applications/' + id, {
            method: 'PATCH',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ status: status })
          });
          toast('Application updated');
        };
      });
    }

    async function renderNewsletter(root) {
      var data = await api('/api/owner/newsletter');
      var rows = data.subscribers || [];
      var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">' +
        '<h2 style="margin:0;">Newsletter Subscribers (' + rows.length + ')</h2>' +
        '<a href="/api/owner/newsletter/export.csv" class="btn btn-sm">Export CSV</a></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Email</th><th>Status</th><th>Subscribed At</th></tr></thead><tbody>' +
        rows.map(function(r){ return '<tr><td>' + esc(r.email) + '</td><td>' + esc(r.status) + '</td><td>' + esc(r.created_at) + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
      root.innerHTML = html;
    }

    async function renderProjects(root) {
      var [pdata, udata] = await Promise.all([api('/api/owner/projects'), api('/api/owner/users')]);
      var projects = pdata.projects || [];
      var tasks = pdata.tasks || [];
      var dels = pdata.deliverables || [];
      var users = udata.users || [];

      var html = '<h2 style="margin-top:0;">Projects &amp; Deliverables</h2>' +
        '<div class="grid-stats" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));">' +
        '<div class="card"><h3 style="margin-top:0;">New Project</h3><form id="newProjForm">' +
        '<div class="field"><label>Project Title</label><input name="title" required></div>' +
        '<div class="field"><label>Client Name</label><input name="client_name" required></div>' +
        '<div class="field"><label>Service</label><input name="service_name" value="Graphic Design & Brand Identity"></div>' +
        '<div class="field"><label>Brief</label><textarea name="brief" rows="2"></textarea></div>' +
        '<button class="btn btn-primary" type="submit">Create Project</button></form></div>' +
        '<div class="card"><h3 style="margin-top:0;">Assign Task</h3><form id="newTaskForm">' +
        '<div class="field"><label>Project</label><select name="project_id">' + projects.map(function(p){ return '<option value="' + esc(p.id) + '">' + esc(p.title) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label>Task Title</label><input name="title" required></div>' +
        '<div class="field"><label>Assign To</label><select name="assigned_to">' + users.map(function(u){ return '<option value="' + esc(u.id) + '">' + esc(u.name) + ' (' + esc(u.role) + ')</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label>Description</label><textarea name="description" rows="2"></textarea></div>' +
        '<button class="btn btn-primary" type="submit">Assign Task</button></form></div></div>';

      html += '<div class="card"><h3 style="margin-top:0;">Tasks &amp; Deliverable Review</h3><div class="table-wrap"><table><thead><tr><th>Task</th><th>Assignee</th><th>Status</th><th>Deliverables</th><th>Review</th></tr></thead><tbody>';
      tasks.forEach(function(t){
        var tdels = dels.filter(function(d){ return d.task_id === t.id; });
        html += '<tr><td><strong>' + esc(t.title) + '</strong><br><span style="font-size:0.8rem;color:var(--text-muted);">' + esc(t.description) + '</span></td>' +
          '<td>' + esc(t.assignee_name) + '<br><span class="badge">' + esc(t.assignee_role) + '</span></td>' +
          '<td><span class="badge badge-gold">' + esc(t.status) + '</span></td>' +
          '<td>' + (tdels.length ? tdels.map(function(d){ return '<a href="/api/owner/deliverables/' + esc(d.id) + '/download">' + esc(d.filename) + '</a>'; }).join('<br>') : 'None') + '</td>' +
          '<td class="row-actions">' +
            '<input type="text" data-rev-note="' + esc(t.id) + '" value="' + esc(t.review_notes || '') + '" placeholder="Review note...">' +
            '<button class="btn btn-sm btn-primary" data-rev-act="approved" data-tid="' + esc(t.id) + '">Approve</button>' +
            '<button class="btn btn-sm btn-danger" data-rev-act="changes_requested" data-tid="' + esc(t.id) + '">Request Changes</button>' +
          '</td></tr>';
      });
      html += '</tbody></table></div></div>';
      root.innerHTML = html;

      document.getElementById('newProjForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/owner/projects', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(fd)) });
        toast('Project created');
        loadTab('projects');
      };
      document.getElementById('newTaskForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/owner/tasks', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(fd)) });
        toast('Task assigned');
        loadTab('projects');
      };
      root.querySelectorAll('[data-rev-act]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-tid');
          var status = btn.getAttribute('data-rev-act');
          var note = root.querySelector('[data-rev-note="' + id + '"]').value;
          await api('/api/owner/tasks/' + id, { method: 'PATCH', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ status: status, review_notes: note }) });
          toast('Task updated: ' + status);
          loadTab('projects');
        };
      });
    }

    async function renderServices(root) {
      var data = await api('/api/owner/services');
      var srvs = data.services || [];
      var subs = data.subcategories || [];
      var html = '<h2 style="margin-top:0;">Services, Subcategories &amp; Service SEO</h2>';
      srvs.forEach(function(s){
        var sSubs = subs.filter(function(sc){ return sc.service_id === s.id; });
        html += '<div class="card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '<h3 style="margin:0;">' + esc(s.num) + ' · ' + esc(s.title) + '</h3>' +
            '<a href="/services/' + esc(s.slug) + '" target="_blank" class="badge">/services/' + esc(s.slug) + '</a>' +
          '</div>' +
          '<form data-srv-form="' + s.id + '" style="margin-top:0.85rem;">' +
            '<div class="form-grid">' +
              '<div class="field"><label>Service Title</label><input name="title" value="' + esc(s.title) + '"></div>' +
              '<div class="field"><label>Slug (auto-creates 301 on change)</label><input name="slug" value="' + esc(s.slug) + '"></div>' +
              '<div class="field"><label>SEO Title (50-60 chars)</label><input name="seo_title" value="' + esc(s.seo_title) + '"></div>' +
              '<div class="field"><label>Robots</label><input name="robots" value="' + esc(s.robots) + '"></div>' +
            '</div>' +
            '<div class="field"><label>SEO Meta Description (140-160 chars)</label><textarea name="seo_description" rows="2">' + esc(s.seo_description) + '</textarea></div>' +
            '<div class="field"><label>Summary</label><textarea name="summary" rows="2">' + esc(s.summary) + '</textarea></div>' +
            '<input type="hidden" name="num" value="' + esc(s.num) + '"><input type="hidden" name="short_title" value="' + esc(s.short_title) + '"><input type="hidden" name="hero_title" value="' + esc(s.hero_title) + '"><input type="hidden" name="hero_sub" value="' + esc(s.hero_sub) + '"><input type="hidden" name="purpose" value="' + esc(s.purpose) + '"><input type="hidden" name="who_json" value="' + esc(s.who_json) + '"><input type="hidden" name="why_text" value="' + esc(s.why_text) + '"><input type="hidden" name="impact_text" value="' + esc(s.impact_text) + '"><input type="hidden" name="hero_img" value="' + esc(s.hero_img) + '"><input type="hidden" name="og_image" value="' + esc(s.og_image) + '"><input type="hidden" name="sort_order" value="' + esc(s.sort_order) + '">' +
            '<button class="btn btn-sm btn-primary" type="submit">Save Service &amp; SEO</button>' +
          '</form>' +
          '<div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid var(--border);">' +
            '<strong style="font-size:0.84rem;">Subcategories (' + sSubs.length + '):</strong> ' +
            sSubs.map(function(sc){ return '<a href="/services/' + esc(s.slug) + '/' + esc(sc.slug) + '" target="_blank" class="badge" style="margin:0.2rem;">' + esc(sc.num) + ' ' + esc(sc.name) + '</a>'; }).join('') +
          '</div>' +
        '</div>';
      });
      root.innerHTML = html;
      root.querySelectorAll('[data-srv-form]').forEach(function(form){
        form.onsubmit = async function(e){
          e.preventDefault();
          var id = form.getAttribute('data-srv-form');
          var obj = Object.fromEntries(new FormData(form));
          await api('/api/owner/services/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(obj) });
          toast('Service saved (click Publish Changes to push live)');
        };
      });
    }

    async function renderCms(root) {
      var [mediaRes, pfRes, faqRes, settingsRes] = await Promise.all([
        api('/api/owner/media'),
        api('/api/owner/cms/portfolio'),
        api('/api/owner/cms/faqs'),
        api('/api/owner/settings')
      ]);
      var media = mediaRes.media || [];
      var pf = pfRes.items || [];
      var faqs = faqRes.items || [];
      var nap = (settingsRes.settings && settingsRes.settings.nap) || {};

      root.innerHTML = '<h2 style="margin-top:0;">Content &amp; R2 Media Library</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Upload Image to R2 Media Library</h3>' +
        '<form id="mediaUploadForm" class="form-grid">' +
          '<div class="field"><label>Image (WebP, AVIF, PNG, JPEG)</label><input type="file" name="file" accept="image/webp,image/avif,image/png,image/jpeg" required></div>' +
          '<div class="field"><label>Descriptive Alt Text (Required)</label><input type="text" name="alt_text" required placeholder="e.g. Brand identity packaging design for Mumbai D2C brand"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Upload to R2</button></div>' +
        '</form>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:0.5rem;">' +
          media.map(function(m){
            return '<div style="width:140px;border:1px solid var(--border);border-radius:8px;padding:0.45rem;font-size:0.75rem;">' +
              '<img src="/media/' + esc(m.r2_key) + '" alt="' + esc(m.alt_text) + '" style="width:100%;height:80px;object-fit:cover;border-radius:6px;">' +
              '<div style="margin-top:0.35rem;word-break:break-all;">/media/' + esc(m.r2_key) + '</div>' +
            '</div>';
          }).join('') +
        '</div></div>' +
        '<div class="card"><h3 style="margin-top:0;">Contact &amp; Local NAP Settings</h3>' +
        '<form id="napForm" class="form-grid">' +
          '<div class="field"><label>Phone</label><input name="phone" value="' + esc(nap.phone || '+91 93220 18434') + '"></div>' +
          '<div class="field"><label>Email</label><input name="email" value="' + esc(nap.email || 'cineframemedia.in@gmail.com') + '"></div>' +
          '<div class="field"><label>Working Hours</label><input name="hours" value="' + esc(nap.hours || 'Monday – Saturday · 10:00 AM – 7:00 PM IST') + '"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Save NAP</button></div>' +
        '</form></div>' +
        '<div class="card"><h3 style="margin-top:0;">Portfolio Works (' + pf.length + ') &amp; FAQs (' + faqs.length + ')</h3>' +
        '<p style="color:var(--text-muted);font-size:0.86rem;">All portfolio items and FAQs are database-driven and rendered directly into SSR HTML + JSON-LD.</p></div>';

      document.getElementById('mediaUploadForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var res = await api('/api/owner/media', { method: 'POST', body: fd });
        toast('Uploaded: ' + res.url);
        loadTab('cms');
      };
      document.getElementById('napForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var nextNap = Object.assign({}, nap, Object.fromEntries(fd));
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ nap: nextNap }) });
        toast('Contact settings updated');
      };
    }

    async function renderSeo(root) {
      var [pRes, rRes, sRes] = await Promise.all([api('/api/owner/cms/page_seo'), api('/api/owner/cms/redirects'), api('/api/owner/settings')]);
      var pages = pRes.items || [];
      var redirects = rRes.items || [];
      var settings = sRes.settings || {};
      root.innerHTML = '<h2 style="margin-top:0;">Google Analytics, Page SEO &amp; 301 Redirects</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Google Analytics (GA4) &amp; Search Console</h3>' +
        '<form id="gaSeoForm" class="form-grid">' +
          '<div class="field"><label>Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX)</label><input name="ga4_id" value="' + esc(settings.ga4_id || '') + '" placeholder="G-XXXXXXXXXX"></div>' +
          '<div class="field"><label>Google Search Console Verification Meta Content</label><input name="gsc_verification" value="' + esc(settings.gsc_verification || '') + '" placeholder="Paste verification token"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Save Google Settings</button></div>' +
        '</form></div>' +
        '<div class="card"><h3 style="margin-top:0;">Page Metadata</h3>' +
        pages.map(function(p){
          return '<form data-seo-form="' + esc(p.page_key) + '" style="border-bottom:1px solid var(--border);padding-bottom:0.85rem;margin-bottom:0.85rem;">' +
            '<input type="hidden" name="page_key" value="' + esc(p.page_key) + '"><input type="hidden" name="slug" value="' + esc(p.slug) + '">' +
            '<div class="form-grid">' +
              '<div class="field"><label>Page (' + esc(p.page_key) + ') Title</label><input name="title" value="' + esc(p.title) + '"></div>' +
              '<div class="field"><label>Canonical URL</label><input name="canonical_url" value="' + esc(p.canonical_url) + '"></div>' +
            '</div>' +
            '<div class="field"><label>Meta Description</label><textarea name="description" rows="2">' + esc(p.description) + '</textarea></div>' +
            '<button class="btn btn-sm btn-primary" type="submit">Save SEO</button></form>';
        }).join('') + '</div>' +
        '<div class="card"><h3 style="margin-top:0;">301 Redirects (' + redirects.length + ')</h3>' +
        '<form id="addRedirForm" class="form-grid">' +
          '<div class="field"><label>From Path</label><input name="from_path" placeholder="/old-page" required></div>' +
          '<div class="field"><label>To Path</label><input name="to_path" placeholder="/services/graphic-design" required></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add 301 Redirect</button></div>' +
        '</form>' +
        '<div class="table-wrap"><table><thead><tr><th>From</th><th>To</th><th>Code</th></tr></thead><tbody>' +
        redirects.map(function(r){ return '<tr><td>' + esc(r.from_path) + '</td><td>' + esc(r.to_path) + '</td><td>' + r.status_code + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>';

      var gaForm = document.getElementById('gaSeoForm');
      if (gaForm) {
        gaForm.onsubmit = async function(e){
          e.preventDefault();
          var fd = new FormData(e.target);
          await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ga4_id: String(fd.get('ga4_id')||'').trim(), gsc_verification: String(fd.get('gsc_verification')||'').trim() }) });
          toast('Google Analytics & Search Console settings saved (click Publish Changes to push live)');
        };
      }
      root.querySelectorAll('[data-seo-form]').forEach(function(form){
        form.onsubmit = async function(e){
          e.preventDefault();
          await api('/api/owner/page-seo', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
          toast('Page SEO saved');
        };
      });
      document.getElementById('addRedirForm').onsubmit = async function(e){
        e.preventDefault();
        await api('/api/owner/cms/redirects', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
        toast('301 Redirect added');
        loadTab('seo');
      };
    }

    async function renderReels(root) {
      var res = await api('/api/owner/cms/reels');
      var reels = res.items || [];
      root.innerHTML = '<h2 style="margin-top:0;">Reels &amp; Commercial Films (' + reels.length + ')</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Add Reel (50MB R2 Video Upload OR Instagram URL)</h3>' +
        '<form id="addReelForm">' +
          '<div class="form-grid">' +
            '<div class="field"><label>Category</label><input name="cat" value="Brand Film" required></div>' +
            '<div class="field"><label>Title</label><input name="title" required placeholder="e.g. D2C Product Launch Reel"></div>' +
            '<div class="field"><label>Source Type</label><select name="reel_type" id="reelTypeSel"><option value="video">Upload Video File (<= 50MB)</option><option value="instagram">Instagram Reel / Post URL</option></select></div>' +
            '<div class="field"><label>Poster Image URL</label><input name="img_url" value="/assets/reels/reel-01.webp" required></div>' +
          '</div>' +
          '<div class="field"><label>Short Description</label><textarea name="desc_text" rows="2" placeholder="Hook-first vertical cut..."></textarea></div>' +
          '<div class="field" id="reelVideoWrap"><label>Upload Video (.mp4, .webm, .mov — max 50MB)</label><input type="file" id="reelVideoFile" accept="video/mp4,video/webm,video/quicktime"><div id="reelUploadStatus" style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;"></div></div>' +
          '<div class="field" id="reelInstaWrap" style="display:none;"><label>Instagram Reel / Post URL</label><input name="instagram_url" id="reelInstaInput" type="url" placeholder="https://www.instagram.com/reel/..."></div>' +
          '<button class="btn btn-primary" type="submit" id="saveReelBtn">Save Reel</button>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Title</th><th>Type</th><th>Source</th><th>Actions</th></tr></thead><tbody>' +
        reels.map(function(r){
          var srcLabel = r.reel_type === 'instagram' ? ('<a href="' + esc(r.instagram_url) + '" target="_blank" rel="noopener">Instagram ↗</a>') : (r.video_url ? '<a href="' + esc(r.video_url) + '" target="_blank">Video File</a>' : 'Poster Only');
          return '<tr><td><strong>' + esc(r.title) + '</strong><br><span class="badge">' + esc(r.cat) + '</span></td>' +
            '<td><span class="badge badge-gold">' + esc(r.reel_type || 'video') + '</span></td>' +
            '<td>' + srcLabel + '</td>' +
            '<td><button class="btn btn-sm btn-danger" data-del-reel="' + r.id + '">Delete</button></td></tr>';
        }).join('') +
        '</tbody></table></div>';

      document.getElementById('reelTypeSel').onchange = function(e) {
        var isIg = e.target.value === 'instagram';
        document.getElementById('reelVideoWrap').style.display = isIg ? 'none' : 'block';
        document.getElementById('reelInstaWrap').style.display = isIg ? 'block' : 'none';
      };

      document.getElementById('addReelForm').onsubmit = async function(e) {
        e.preventDefault();
        var fd = new FormData(e.target);
        var reelType = fd.get('reel_type');
        var videoKey = '';
        var videoUrl = '';
        if (reelType === 'video') {
          var fileInput = document.getElementById('reelVideoFile');
          var file = fileInput.files && fileInput.files[0];
          if (file) {
            if (file.size > 50 * 1024 * 1024) {
              toast('Video exceeds 50 MB limit');
              return;
            }
            document.getElementById('reelUploadStatus').textContent = 'Uploading video to Cloudflare R2...';
            var ufd = new FormData();
            ufd.append('video', file);
            var upRes = await api('/api/owner/reels/upload', { method: 'POST', body: ufd });
            videoKey = upRes.video_key;
            videoUrl = upRes.video_url;
          }
        }
        await api('/api/owner/cms/reels', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            cat: fd.get('cat'),
            title: fd.get('title'),
            desc_text: fd.get('desc_text'),
            img_url: fd.get('img_url'),
            reel_type: reelType,
            instagram_url: fd.get('instagram_url') || '',
            video_key: videoKey,
            video_url: videoUrl
          })
        });
        toast('Reel saved! Click Publish Changes to push live.');
        loadTab('reels');
      };

      root.querySelectorAll('[data-del-reel]').forEach(function(btn){
        btn.onclick = async function(){
          await api('/api/owner/cms/reels/' + btn.getAttribute('data-del-reel'), { method: 'DELETE' });
          toast('Reel deleted');
          loadTab('reels');
        };
      });
    }

    async function uploadTeamAvatarFile(file) {
      var fd = new FormData();
      fd.append('file', file);
      var up = await api('/api/owner/team/avatar', { method: 'POST', body: fd });
      return up.url || '';
    }

    async function renderTeam(root) {
      var res = await api('/api/owner/cms/team');
      var members = res.items || [];
      var groups = ['Founders & Main Leadership','Core Leadership','Technology & Engineering Team','Creative & Production Team','Data & Business Intelligence Team'];
      root.innerHTML = '<h2 style="margin-top:0;">Manage Team Directory (' + members.length + ')</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Add Team Member</h3>' +
        '<form id="addTeamForm" class="form-grid">' +
          '<div class="field"><label>Group</label><select name="group_name">' + groups.map(function(g){ return '<option>' + esc(g) + '</option>'; }).join('') + '</select></div>' +
          '<div class="field"><label>Full Name</label><input name="name" required></div>' +
          '<div class="field"><label>Initials</label><input name="initials" maxlength="3" placeholder="e.g. JK"></div>' +
          '<div class="field"><label>Role Title</label><input name="role_title" required></div>' +
          '<div class="field"><label>Skills (dot-separated)</label><input name="skills" placeholder="Branding · Packaging · Logo Design"></div>' +
          '<div class="field"><label>Photo URL (optional)</label><input name="avatar_url" id="newTeamAvatarUrl" placeholder="/media/team/... or leave blank"></div>' +
          '<div class="field"><label>Upload Photo (PNG/JPG/WebP)</label><input type="file" id="newTeamAvatarFile" accept="image/png,image/jpeg,image/webp"></div>' +
          '<div class="field"><label>Sort Order</label><input name="sort_order" type="number" value="20"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add Member</button></div>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Member &amp; Photo</th><th>Group &amp; Role</th><th>Skills</th><th>Order</th><th>Actions</th></tr></thead><tbody>' +
        members.map(function(m){
          var av = m.avatar_url ? '<img src="' + esc(m.avatar_url) + '" alt="' + esc(m.name) + '" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid var(--border);">' : '<span class="badge badge-gold">' + esc(m.initials || 'CF') + '</span>';
          return '<tr>' +
            '<td><div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">' + av + '<input data-tm-name="' + m.id + '" value="' + esc(m.name) + '"></div>' +
              '<div style="display:flex;gap:0.35rem;align-items:center;"><input data-tm-init="' + m.id + '" value="' + esc(m.initials) + '" style="max-width:64px;" title="Initials">' +
              '<input data-tm-av="' + m.id + '" value="' + esc(m.avatar_url || '') + '" placeholder="Photo URL (optional)"></div>' +
              '<input type="file" data-tm-file="' + m.id + '" accept="image/png,image/jpeg,image/webp" style="margin-top:0.35rem;font-size:0.75rem;"></td>' +
            '<td><select data-tm-grp="' + m.id + '">' + groups.map(function(g){ return '<option' + (m.group_name === g ? ' selected' : '') + '>' + esc(g) + '</option>'; }).join('') + '</select><input data-tm-role="' + m.id + '" value="' + esc(m.role_title) + '" style="margin-top:0.35rem;"></td>' +
            '<td><input data-tm-skills="' + m.id + '" value="' + esc(m.skills) + '"></td>' +
            '<td><input data-tm-ord="' + m.id + '" type="number" value="' + (m.sort_order ?? 0) + '" style="max-width:70px;"></td>' +
            '<td class="row-actions"><button class="btn btn-sm btn-primary" data-save-tm="' + m.id + '">Save</button><button class="btn btn-sm btn-danger" data-del-tm="' + m.id + '">Delete</button></td>' +
          '</tr>';
        }).join('') +
        '</tbody></table></div>';

      document.getElementById('addTeamForm').onsubmit = async function(e) {
        e.preventDefault();
        var fd = new FormData(e.target);
        var payload = Object.fromEntries(fd);
        var fileInp = document.getElementById('newTeamAvatarFile');
        if (fileInp && fileInp.files && fileInp.files[0]) {
          payload.avatar_url = await uploadTeamAvatarFile(fileInp.files[0]);
        }
        await api('/api/owner/cms/team', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
        toast('Team member added');
        loadTab('team');
      };
      root.querySelectorAll('[data-save-tm]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-save-tm');
          var avUrl = root.querySelector('[data-tm-av="' + id + '"]').value;
          var fileInp = root.querySelector('[data-tm-file="' + id + '"]');
          if (fileInp && fileInp.files && fileInp.files[0]) {
            avUrl = await uploadTeamAvatarFile(fileInp.files[0]);
            root.querySelector('[data-tm-av="' + id + '"]').value = avUrl;
          }
          await api('/api/owner/cms/team/' + id, {
            method: 'PUT',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({
              name: root.querySelector('[data-tm-name="' + id + '"]').value,
              initials: root.querySelector('[data-tm-init="' + id + '"]').value,
              avatar_url: avUrl,
              group_name: root.querySelector('[data-tm-grp="' + id + '"]').value,
              role_title: root.querySelector('[data-tm-role="' + id + '"]').value,
              skills: root.querySelector('[data-tm-skills="' + id + '"]').value,
              sort_order: Number(root.querySelector('[data-tm-ord="' + id + '"]').value || 0),
              is_published: 1
            })
          });
          toast('Team member updated (Publish Changes to push live)');
          loadTab('team');
        };
      });
      root.querySelectorAll('[data-del-tm]').forEach(function(btn){
        btn.onclick = async function(){
          await api('/api/owner/cms/team/' + btn.getAttribute('data-del-tm'), { method: 'DELETE' });
          toast('Team member removed');
          loadTab('team');
        };
      });
    }

    async function renderSiteContent(root) {
      var [setRes, faqRes, testRes, blogRes, carRes] = await Promise.all([
        api('/api/owner/settings'),
        api('/api/owner/cms/faqs'),
        api('/api/owner/cms/testimonials'),
        api('/api/owner/cms/blogs'),
        api('/api/owner/cms/careers')
      ]);
      var s = setRes.settings || {};
      var brand = s.brand || {};
      var contact = s.contact || {};
      var stats = Array.isArray(s.impact_stats) ? s.impact_stats : [];
      var faqs = faqRes.items || [];
      var tests = testRes.items || [];
      var blogs = blogRes.items || [];
      var careers = carRes.items || [];

      root.innerHTML = '<h2 style="margin-top:0;">Site Content &amp; Global Settings</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Hero &amp; Brand Copy</h3>' +
        '<form id="brandSettingsForm" class="form-grid">' +
          '<div class="field"><label>Brand Name</label><input name="name" value="' + esc(brand.name || 'CINE FRAME MEDIA') + '"></div>' +
          '<div class="field"><label>Hero Kicker</label><input name="heroKicker" value="' + esc(brand.heroKicker || 'CINE FRAME MEDIA') + '"></div>' +
          '<div class="field"><label>Hero Headline</label><input name="heroHeadline" value="' + esc(brand.heroHeadline || '') + '"></div>' +
          '<div class="field"><label>Hero Subcopy</label><textarea name="heroSubcopy" rows="2">' + esc(brand.heroSubcopy || '') + '</textarea></div>' +
          '<div class="field"><label>Brand Tagline</label><textarea name="tagline" rows="2">' + esc(brand.tagline || '') + '</textarea></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Save Brand Copy</button></div>' +
        '</form></div>' +

        '<div class="card"><h3 style="margin-top:0;">Contact Details &amp; Social Links</h3>' +
        '<form id="contactSettingsForm" class="form-grid">' +
          '<div class="field"><label>Official Email</label><input name="email" value="' + esc(contact.email || '') + '"></div>' +
          '<div class="field"><label>Phone</label><input name="phone" value="' + esc(contact.phone || '') + '"></div>' +
          '<div class="field"><label>WhatsApp Number (digits)</label><input name="whatsappNumber" value="' + esc(contact.whatsappNumber || '') + '"></div>' +
          '<div class="field"><label>Working Hours</label><input name="workingHours" value="' + esc(contact.workingHours || '') + '"></div>' +
          '<div class="field"><label>Instagram URL</label><input name="instagram" value="' + esc(contact.instagram || '') + '"></div>' +
          '<div class="field"><label>LinkedIn URL</label><input name="linkedin" value="' + esc(contact.linkedin || '') + '"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Save Contact Info</button></div>' +
        '</form></div>' +

        '<div class="card"><h3 style="margin-top:0;">Impact Stats (5 Metrics)</h3>' +
        '<form id="impactStatsForm">' +
          '<div class="form-grid">' +
          [0,1,2,3,4].map(function(i){
            var st = stats[i] || { value: '', label: '' };
            return '<div class="field"><label>Stat ' + (i+1) + ' Value &amp; Label</label><div style="display:flex;gap:0.4rem;"><input name="val_' + i + '" value="' + esc(st.value) + '" style="max-width:95px;" placeholder="e.g. 168+"><input name="lbl_' + i + '" value="' + esc(st.label) + '" placeholder="Label"></div></div>';
          }).join('') +
          '</div><button class="btn btn-primary" type="submit">Save Impact Stats</button></form></div>' +

        '<div class="card"><h3 style="margin-top:0;">FAQs (' + faqs.length + ')</h3>' +
        '<form id="addFaqForm" class="form-grid">' +
          '<div class="field"><label>Question</label><input name="question" required></div>' +
          '<div class="field"><label>Answer</label><textarea name="answer" rows="2" required></textarea></div>' +
          '<div class="field"><label>Order</label><input name="sort_order" type="number" value="10"></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add FAQ</button></div>' +
        '</form>' +
        '<div class="table-wrap"><table><thead><tr><th>Question</th><th>Answer</th><th>Actions</th></tr></thead><tbody>' +
        faqs.map(function(f){
          return '<tr><td><input data-faq-q="' + f.id + '" value="' + esc(f.question) + '"></td>' +
            '<td><textarea data-faq-a="' + f.id + '" rows="2">' + esc(f.answer) + '</textarea></td>' +
            '<td class="row-actions"><button class="btn btn-sm btn-primary" data-save-faq="' + f.id + '">Save</button><button class="btn btn-sm btn-danger" data-del-sc="faqs:' + f.id + '">Delete</button></td></tr>';
        }).join('') +
        '</tbody></table></div></div>' +

        '<div class="card"><h3 style="margin-top:0;">Client Testimonials (' + tests.length + ')</h3>' +
        '<form id="addTestForm" class="form-grid">' +
          '<div class="field"><label>Author Name</label><input name="author_name" required></div>' +
          '<div class="field"><label>Role / Company</label><input name="author_role" required></div>' +
          '<div class="field"><label>Rating</label><input name="rating" value="5.0" style="max-width:90px;"></div>' +
          '<div class="field"><label>Quote</label><textarea name="quote" rows="2" required></textarea></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add Testimonial</button></div>' +
        '</form>' +
        '<div class="table-wrap"><table><thead><tr><th>Author &amp; Role</th><th>Quote</th><th>Actions</th></tr></thead><tbody>' +
        tests.map(function(t){
          return '<tr><td><input data-tst-n="' + t.id + '" value="' + esc(t.author_name) + '"><input data-tst-r="' + t.id + '" value="' + esc(t.author_role) + '" style="margin-top:0.35rem;"></td>' +
            '<td><textarea data-tst-q="' + t.id + '" rows="2">' + esc(t.quote) + '</textarea></td>' +
            '<td class="row-actions"><button class="btn btn-sm btn-primary" data-save-tst="' + t.id + '">Save</button><button class="btn btn-sm btn-danger" data-del-sc="testimonials:' + t.id + '">Delete</button></td></tr>';
        }).join('') +
        '</tbody></table></div></div>' +

        '<div class="card"><h3 style="margin-top:0;">Blog Posts (' + blogs.length + ') &amp; Career Openings (' + careers.length + ')</h3>' +
        '<form id="addBlogForm" class="form-grid">' +
          '<div class="field"><label>Blog Title</label><input name="title" required></div>' +
          '<div class="field"><label>Category</label><input name="cat" value="Insights"></div>' +
          '<div class="field"><label>Excerpt</label><textarea name="excerpt" rows="2" required></textarea></div>' +
          '<div class="field"><label>Article Body</label><textarea name="body" rows="2" required></textarea></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add Blog Post</button></div>' +
        '</form>' +
        '<div class="table-wrap" style="margin-bottom:1rem;"><table><thead><tr><th>Blog Title</th><th>Category</th><th>Actions</th></tr></thead><tbody>' +
        blogs.map(function(b){
          return '<tr><td>' + esc(b.title) + '</td><td>' + esc(b.cat || b.category || '') + '</td><td><button class="btn btn-sm btn-danger" data-del-sc="blogs:' + b.id + '">Delete</button></td></tr>';
        }).join('') +
        '</tbody></table></div>' +
        '<form id="addCareerForm" class="form-grid">' +
          '<div class="field"><label>Job Role Title</label><input name="title" required></div>' +
          '<div class="field"><label>Type</label><input name="job_type" value="Full-Time"></div>' +
          '<div class="field"><label>Work Mode</label><input name="work_mode" value="Mumbai / Ratnagiri · Hybrid"></div>' +
          '<div class="field"><label>Summary</label><textarea name="summary" rows="2" required></textarea></div>' +
          '<div style="display:flex;align-items:flex-end;margin-bottom:0.85rem;"><button class="btn btn-primary" type="submit">Add Job Role</button></div>' +
        '</form>' +
        '<div class="table-wrap"><table><thead><tr><th>Role</th><th>Mode</th><th>Actions</th></tr></thead><tbody>' +
        careers.map(function(c){
          return '<tr><td>' + esc(c.title) + '</td><td>' + esc(c.work_mode) + '</td><td><button class="btn btn-sm btn-danger" data-del-sc="careers:' + c.id + '">Delete</button></td></tr>';
        }).join('') +
        '</tbody></table></div></div>';

      document.getElementById('brandSettingsForm').onsubmit = async function(e){
        e.preventDefault();
        var nextBrand = Object.assign({}, brand, Object.fromEntries(new FormData(e.target)));
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ brand: nextBrand }) });
        toast('Brand & Hero copy saved');
      };
      document.getElementById('contactSettingsForm').onsubmit = async function(e){
        e.preventDefault();
        var nextContact = Object.assign({}, contact, Object.fromEntries(new FormData(e.target)));
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ contact: nextContact }) });
        toast('Contact details saved');
      };
      document.getElementById('impactStatsForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var nextStats = [0,1,2,3,4].map(function(i){ return { value: String(fd.get('val_' + i) || ''), label: String(fd.get('lbl_' + i) || '') }; }).filter(function(x){ return x.value && x.label; });
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ impact_stats: nextStats }) });
        toast('Impact stats saved');
      };
      document.getElementById('addFaqForm').onsubmit = async function(e){
        e.preventDefault();
        await api('/api/owner/cms/faqs', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
        toast('FAQ added'); loadTab('sitecontent');
      };
      root.querySelectorAll('[data-save-faq]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-save-faq');
          await api('/api/owner/cms/faqs/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ question: root.querySelector('[data-faq-q="' + id + '"]').value, answer: root.querySelector('[data-faq-a="' + id + '"]').value, sort_order: 10, is_published: 1 }) });
          toast('FAQ updated');
        };
      });
      document.getElementById('addTestForm').onsubmit = async function(e){
        e.preventDefault();
        var d = Object.fromEntries(new FormData(e.target));
        d.initials = String(d.author_name || 'CF').split(/\s+/).map(function(w){ return w[0] || ''; }).join('').slice(0,2).toUpperCase();
        await api('/api/owner/cms/testimonials', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(d) });
        toast('Testimonial added'); loadTab('sitecontent');
      };
      root.querySelectorAll('[data-save-tst]').forEach(function(btn){
        btn.onclick = async function(){
          var id = btn.getAttribute('data-save-tst');
          await api('/api/owner/cms/testimonials/' + id, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ author_name: root.querySelector('[data-tst-n="' + id + '"]').value, author_role: root.querySelector('[data-tst-r="' + id + '"]').value, quote: root.querySelector('[data-tst-q="' + id + '"]').value, is_published: 1 }) });
          toast('Testimonial updated');
        };
      });
      document.getElementById('addBlogForm').onsubmit = async function(e){
        e.preventDefault();
        await api('/api/owner/cms/blogs', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
        toast('Blog post added'); loadTab('sitecontent');
      };
      document.getElementById('addCareerForm').onsubmit = async function(e){
        e.preventDefault();
        await api('/api/owner/cms/careers', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
        toast('Job role added'); loadTab('sitecontent');
      };
      root.querySelectorAll('[data-del-sc]').forEach(function(btn){
        btn.onclick = async function(){
          var parts = btn.getAttribute('data-del-sc').split(':');
          await api('/api/owner/cms/' + parts[0] + '/' + parts[1], { method: 'DELETE' });
          toast('Item deleted'); loadTab('sitecontent');
        };
      });
    }



    async function renderSectionHub(root, title, tabs) {
      var activeSub = tabs[0].id;
      root.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.65rem;margin-bottom:1rem;">' +
        '<h2 style="margin:0;">' + esc(title) + '</h2>' +
        '<div class="row-actions" id="hubSubNav">' +
          tabs.map(function(t, i){ return '<button type="button" class="btn btn-sm ' + (i === 0 ? 'btn-primary' : '') + '" data-hub-sub="' + esc(t.id) + '">' + esc(t.label) + '</button>'; }).join('') +
        '</div></div><div id="hubSubBody"><div class="card">Loading...</div></div>';
      var body = document.getElementById('hubSubBody');
      async function openSub(id) {
        activeSub = id;
        root.querySelectorAll('[data-hub-sub]').forEach(function(b){
          b.className = 'btn btn-sm ' + (b.getAttribute('data-hub-sub') === id ? 'btn-primary' : '');
        });
        body.innerHTML = '<div class="card">Loading...</div>';
        if (id === 'sitecontent') return await renderSiteContent(body);
        if (id === 'wall') return await renderWall(body);
        if (id === 'spotlights') return await renderSpotlights(body);
        if (id === 'cms') return await renderCms(body);
        if (id === 'reels') return await renderReels(body);
        if (id === 'applications') return await renderApplications(body);
        if (id === 'roles') return await renderRolesTab(body);
        if (id === 'enquiries') return await renderEnquiries(body);
        if (id === 'contactinfo') return await renderContactInfoTab(body);
        if (id === 'newsletter') return await renderNewsletter(body);
        if (id === 'legal') return await renderLegal(body);
        if (id === 'seo') return await renderSeo(body);
      }
      root.querySelectorAll('[data-hub-sub]').forEach(function(b){
        b.onclick = function(){ openSub(b.getAttribute('data-hub-sub')); };
      });
      await openSub(activeSub);
    }

    async function renderAboutAndTeam(root) {
      var setRes = await api('/api/owner/settings').catch(function(){ return { settings: {} }; });
      var ab = (setRes.settings && setRes.settings.about) || {};
      root.innerHTML = '<h2 style="margin-top:0;">About &amp; Team</h2>' +
        '<div class="card"><h3 style="margin-top:0;">About Section Copy</h3>' +
        '<form id="aboutSettingsForm" class="form-grid">' +
          '<div class="field"><label>Eyebrow</label><input name="eyebrow" value="' + esc(ab.eyebrow || 'About CINE FRAME MEDIA') + '"></div>' +
          '<div class="field"><label>Headline</label><input name="heading" value="' + esc(ab.heading || 'Creative. Digital. Data-Driven.') + '"></div>' +
          '<div class="field" style="grid-column:1/-1;"><label>Summary</label><textarea name="summary" rows="2">' + esc(ab.summary || '') + '</textarea></div>' +
          '<div><button class="btn btn-primary" type="submit">Save About Copy</button></div>' +
        '</form></div>' +
        '<div id="aboutTeamMount"></div>';
      document.getElementById('aboutSettingsForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ about: Object.fromEntries(fd) }) });
        toast('About copy updated');
      };
      await renderTeam(document.getElementById('aboutTeamMount'));
    }

    async function renderBlogsTab(root) {
      var res = await api('/api/owner/cms/blogs');
      var rows = res.items || [];
      root.innerHTML = '<h2 style="margin-top:0;">Blog Posts (' + rows.length + ')</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Add Blog Article</h3><form id="newBlogForm" class="form-grid">' +
          '<div class="field"><label>Title</label><input name="title" required></div>' +
          '<div class="field"><label>Category</label><input name="cat" value="Brand Identity" required></div>' +
          '<div class="field"><label>Date &amp; Read Time</label><input name="date_label" value="Dec 2026 · 4 Min Read"></div>' +
          '<div class="field"><label>Image URL</label><input name="img_url" value="/assets/portfolio/pf-05.webp"></div>' +
          '<div class="field"><label>Linked Service</label><input name="service_name" value="Graphic Design & Brand Identity"></div>' +
          '<div class="field" style="grid-column:1/-1;"><label>Excerpt</label><textarea name="excerpt" rows="2" required></textarea></div>' +
          '<div class="field" style="grid-column:1/-1;"><label>Article Paragraphs (one paragraph per line)</label><textarea name="body" rows="4"></textarea></div>' +
          '<div><button class="btn btn-primary" type="submit">Publish Blog Post</button></div>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
        rows.map(function(b){
          return '<tr><td><strong>' + esc(b.title) + '</strong></td><td>' + esc(b.cat) + '</td><td>' + esc(b.date_label) + '</td>' +
            '<td><span class="badge ' + (b.is_published ? 'badge-ok' : 'badge-warn') + '">' + (b.is_published ? 'Published' : 'Hidden') + '</span></td>' +
            '<td class="row-actions">' +
              '<button class="btn btn-sm" data-tog-blog="' + b.id + '" data-pub="' + (b.is_published ? 0 : 1) + '">' + (b.is_published ? 'Hide' : 'Publish') + '</button>' +
              '<button class="btn btn-sm btn-danger" data-del-blog="' + b.id + '">Delete</button>' +
            '</td></tr>';
        }).join('') + '</tbody></table></div>';
      document.getElementById('newBlogForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var bodyArr = String(fd.get('body') || '').split(/\\r?\\n/).map(function(x){ return x.trim(); }).filter(Boolean);
        await api('/api/owner/cms/blogs', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            title: fd.get('title'), cat: fd.get('cat'), date_label: fd.get('date_label'),
            img_url: fd.get('img_url'), service_name: fd.get('service_name'),
            excerpt: fd.get('excerpt'), body: bodyArr.length ? bodyArr : [fd.get('excerpt')], is_published: 1
          })
        });
        toast('Blog post added'); renderBlogsTab(root);
      };
      root.querySelectorAll('[data-tog-blog]').forEach(function(btn){
        btn.onclick = async function(){
          await api('/api/owner/cms/blogs/' + btn.getAttribute('data-tog-blog'), {
            method: 'PUT', headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ is_published: Number(btn.getAttribute('data-pub')) })
          });
          toast('Blog updated'); renderBlogsTab(root);
        };
      });
      root.querySelectorAll('[data-del-blog]').forEach(function(btn){
        btn.onclick = async function(){
          if (!confirm('Delete blog post?')) return;
          await api('/api/owner/cms/blogs/' + btn.getAttribute('data-del-blog'), { method: 'DELETE' });
          toast('Blog deleted'); renderBlogsTab(root);
        };
      });
    }

    async function renderRolesTab(root) {
      var res = await api('/api/owner/cms/careers');
      var rows = res.items || [];
      root.innerHTML = '<div class="card"><h3 style="margin-top:0;">Add Open Role</h3><form id="newRoleForm" class="form-grid">' +
        '<div class="field"><label>Role Title</label><input name="title" required></div>' +
        '<div class="field"><label>Job Type</label><input name="job_type" value="Full-Time"></div>' +
        '<div class="field"><label>Work Mode / Location</label><input name="work_mode" value="Mumbai / Ratnagiri · Hybrid"></div>' +
        '<div class="field" style="grid-column:1/-1;"><label>Summary</label><textarea name="summary" rows="2" required></textarea></div>' +
        '<div class="field" style="grid-column:1/-1;"><label>Responsibilities (one per line)</label><textarea name="responsibilities" rows="3"></textarea></div>' +
        '<div><button class="btn btn-primary" type="submit">Add Role</button></div>' +
      '</form></div>' +
      '<div class="card table-wrap"><table><thead><tr><th>Role</th><th>Mode</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
      rows.map(function(r){
        return '<tr><td><strong>' + esc(r.title) + '</strong></td><td>' + esc(r.job_type + ' · ' + r.work_mode) + '</td>' +
          '<td><span class="badge ' + (r.is_published ? 'badge-ok' : 'badge-warn') + '">' + (r.is_published ? 'Open' : 'Closed') + '</span></td>' +
          '<td><button class="btn btn-sm btn-danger" data-del-role="' + r.id + '">Delete</button></td></tr>';
      }).join('') + '</tbody></table></div>';
      document.getElementById('newRoleForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var resp = String(fd.get('responsibilities') || '').split(/\\r?\\n/).map(function(x){ return x.trim(); }).filter(Boolean);
        await api('/api/owner/cms/careers', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ title: fd.get('title'), job_type: fd.get('job_type'), work_mode: fd.get('work_mode'), summary: fd.get('summary'), responsibilities: resp, is_published: 1 })
        });
        toast('Role added'); renderRolesTab(root);
      };
      root.querySelectorAll('[data-del-role]').forEach(function(btn){
        btn.onclick = async function(){
          if (!confirm('Delete this role?')) return;
          await api('/api/owner/cms/careers/' + btn.getAttribute('data-del-role'), { method: 'DELETE' });
          toast('Role deleted'); renderRolesTab(root);
        };
      });
    }

    async function renderContactInfoTab(root) {
      var setRes = await api('/api/owner/settings').catch(function(){ return { settings: {} }; });
      var ct = (setRes.settings && setRes.settings.contact) || {};
      root.innerHTML = '<div class="card"><h3 style="margin-top:0;">Contact Details &amp; Social Links</h3>' +
        '<form id="hubContactForm" class="form-grid">' +
          '<div class="field"><label>Official Email</label><input name="email" value="' + esc(ct.email || '') + '"></div>' +
          '<div class="field"><label>Phone</label><input name="phone" value="' + esc(ct.phone || '') + '"></div>' +
          '<div class="field"><label>WhatsApp Number (digits)</label><input name="whatsappNumber" value="' + esc(ct.whatsappNumber || '') + '"></div>' +
          '<div class="field"><label>Working Hours</label><input name="workingHours" value="' + esc(ct.workingHours || '') + '"></div>' +
          '<div class="field"><label>Instagram URL</label><input name="instagram" value="' + esc(ct.instagram || '') + '"></div>' +
          '<div class="field"><label>LinkedIn URL</label><input name="linkedin" value="' + esc(ct.linkedin || '') + '"></div>' +
          '<div style="display:flex;align-items:flex-end;"><button class="btn btn-primary" type="submit">Save Contact Details</button></div>' +
        '</form></div>';
      document.getElementById('hubContactForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/owner/settings', { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ contact: Object.fromEntries(fd) }) });
        toast('Contact details saved');
      };
    }

    async function renderPackages(root) {
      var res = await api('/api/owner/cms/packages');
      var rows = res.items || res.rows || [];
      root.innerHTML = '<h2 style="margin-top:0;">Packages &amp; Pricing (' + rows.length + ')</h2><p style="color:var(--text-muted);margin:-0.4rem 0 1rem;font-size:0.86rem;">Top 3 published packages appear on the Home Page; all published packages appear on the Packages page.</p>' +
        '<div class="card"><h3 style="margin-top:0;">Add Package</h3><form id="newPkgForm" class="form-grid">' +
          '<div class="field"><label>Package Name</label><input name="name" required placeholder="e.g. GOLD"></div>' +
          '<div class="field"><label>Badge</label><input name="badge" placeholder="e.g. STANDARD"></div>' +
          '<div class="field"><label>Price Label</label><input name="price_label" required placeholder="e.g. ₹9,999"></div>' +
          '<div class="field"><label>Tier Group</label><input name="tier_group" value="Digital Marketing"></div>' +
          '<div class="field" style="grid-column:1/-1;"><label>Features (one per line)</label><textarea name="features" rows="3" placeholder="6 Creative Posts&#10;5 Reels / Videos"></textarea></div>' +
          '<div class="field"><label><input type="checkbox" name="is_featured" style="width:auto;"> Featured / Most Popular</label></div>' +
          '<div><button class="btn btn-primary" type="submit">Add Package</button></div>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Name</th><th>Price</th><th>Badge</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
        rows.map(function(pk){
          return '<tr><td><strong>' + esc(pk.name) + '</strong></td><td>' + esc(pk.price_label) + '</td><td>' + esc(pk.badge) + '</td>' +
            '<td><span class="badge ' + (pk.is_published ? 'badge-ok' : 'badge-warn') + '">' + (pk.is_published ? 'Published' : 'Hidden') + '</span></td>' +
            '<td class="row-actions">' +
              '<button class="btn btn-sm" data-tog-pkg="' + pk.id + '" data-pub="' + (pk.is_published ? 0 : 1) + '">' + (pk.is_published ? 'Hide' : 'Publish') + '</button>' +
              '<button class="btn btn-sm btn-danger" data-del-pkg="' + pk.id + '">Delete</button>' +
            '</td></tr>';
        }).join('') + '</tbody></table></div>';
      document.getElementById('newPkgForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var features = String(fd.get('features') || '').split(/\\r?\\n/).map(function(x){ return x.trim(); }).filter(Boolean);
        await api('/api/owner/cms/packages', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            name: fd.get('name'), badge: fd.get('badge'), price_label: fd.get('price_label'),
            tier_group: fd.get('tier_group'), features: features, is_featured: fd.get('is_featured') ? 1 : 0, is_published: 1
          })
        });
        toast('Package added'); renderPackages(root);
      };
      root.querySelectorAll('[data-tog-pkg]').forEach(function(btn){
        btn.onclick = async function(){
          await api('/api/owner/cms/packages/' + btn.getAttribute('data-tog-pkg'), {
            method: 'PUT', headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ is_published: Number(btn.getAttribute('data-pub')) })
          });
          toast('Package updated'); renderPackages(root);
        };
      });
      root.querySelectorAll('[data-del-pkg]').forEach(function(btn){
        btn.onclick = async function(){
          if (!confirm('Delete this package?')) return;
          await api('/api/owner/cms/packages/' + btn.getAttribute('data-del-pkg'), { method: 'DELETE' });
          toast('Package deleted'); renderPackages(root);
        };
      });
    }

    async function renderWall(root) {
      var res = await api('/api/owner/cms/wall_items');
      var rows = res.items || res.rows || [];
      root.innerHTML = '<h2 style="margin-top:0;">3D Studio Wall (' + rows.length + ')</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Add Wall Item</h3><form id="newWallForm" class="form-grid">' +
          '<div class="field"><label>Title</label><input name="title" required></div>' +
          '<div class="field"><label>Category</label><input name="category" value="Branding"></div>' +
          '<div class="field"><label>Image File (optional upload to R2)</label><input type="file" name="file" accept="image/png,image/jpeg,image/webp"></div>' +
          '<div class="field"><label>Or Image URL</label><input name="img_url" placeholder="/assets/portfolio/pf-01.webp"></div>' +
          '<div><button class="btn btn-primary" type="submit">Add Wall Item</button></div>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Image</th><th>Actions</th></tr></thead><tbody>' +
        rows.map(function(w){
          return '<tr><td><strong>' + esc(w.title) + '</strong></td><td>' + esc(w.category) + '</td><td><code>' + esc(w.img_url) + '</code></td>' +
            '<td><button class="btn btn-sm btn-danger" data-del-wall="' + w.id + '">Delete</button></td></tr>';
        }).join('') + '</tbody></table></div>';
      document.getElementById('newWallForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var imgUrl = String(fd.get('img_url') || '').trim();
        var file = fd.get('file');
        if (file && file.size > 0) {
          var upFd = new FormData();
          upFd.append('file', file);
          var up = await api('/api/owner/wall/upload', { method: 'POST', body: upFd });
          imgUrl = up.img_url;
        }
        await api('/api/owner/cms/wall_items', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ title: fd.get('title'), category: fd.get('category'), img_url: imgUrl, alt_text: fd.get('title'), is_published: 1 })
        });
        toast('Wall item added'); renderWall(root);
      };
      root.querySelectorAll('[data-del-wall]').forEach(function(btn){
        btn.onclick = async function(){
          if (!confirm('Delete wall item?')) return;
          await api('/api/owner/cms/wall_items/' + btn.getAttribute('data-del-wall'), { method: 'DELETE' });
          toast('Wall item deleted'); renderWall(root);
        };
      });
    }

    async function renderSpotlights(root) {
      var res = await api('/api/owner/cms/spotlights');
      var rows = res.items || res.rows || [];
      root.innerHTML = '<h2 style="margin-top:0;">Homepage Spotlights (' + rows.length + ')</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Add Spotlight Slide</h3><form id="newSpotForm" class="form-grid">' +
          '<div class="field"><label>Eyebrow</label><input name="eyebrow" required placeholder="CINEFRAME WEDDINGS"></div>' +
          '<div class="field"><label>Title Line 1</label><input name="title_line1" required placeholder="Stories of Love,"></div>' +
          '<div class="field"><label>Title Line 2</label><input name="title_line2" required placeholder="Beautifully Framed."></div>' +
          '<div class="field"><label>CTA Label</label><input name="cta_label" value="Explore Works"></div>' +
          '<div class="field"><label>CTA Type</label><select name="cta_type"><option value="portfolio">Portfolio</option><option value="service">Service</option><option value="contact">Contact</option></select></div>' +
          '<div class="field"><label>CTA Target Index</label><input name="cta_target" value="0"></div>' +
          '<div class="field"><label>Image URL</label><input name="img_url" required value="/assets/portfolio/pf-21.webp"></div>' +
          '<div><button class="btn btn-primary" type="submit">Add Spotlight</button></div>' +
        '</form></div>' +
        '<div class="card table-wrap"><table><thead><tr><th>Eyebrow</th><th>Headline</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
        rows.map(function(sp){
          return '<tr><td><strong>' + esc(sp.eyebrow) + '</strong></td><td>' + esc(sp.title_line1 + ' ' + sp.title_line2) + '</td>' +
            '<td><span class="badge ' + (sp.is_published ? 'badge-ok' : 'badge-warn') + '">' + (sp.is_published ? 'Published' : 'Hidden') + '</span></td>' +
            '<td><button class="btn btn-sm btn-danger" data-del-spot="' + sp.id + '">Delete</button></td></tr>';
        }).join('') + '</tbody></table></div>';
      document.getElementById('newSpotForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/owner/cms/spotlights', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify(Object.assign(Object.fromEntries(fd), { is_published: 1 }))
        });
        toast('Spotlight added'); renderSpotlights(root);
      };
      root.querySelectorAll('[data-del-spot]').forEach(function(btn){
        btn.onclick = async function(){
          if (!confirm('Delete spotlight?')) return;
          await api('/api/owner/cms/spotlights/' + btn.getAttribute('data-del-spot'), { method: 'DELETE' });
          toast('Spotlight deleted'); renderSpotlights(root);
        };
      });
    }

    async function renderLegal(root) {
      var res = await api('/api/owner/legal-docs');
      var docs = res.docs || [];
      root.innerHTML = '<h2 style="margin-top:0;">Legal Pages (Privacy &amp; Terms)</h2>' +
        docs.map(function(d){
          return '<div class="card"><h3 style="margin-top:0;">/' + esc(d.slug) + '</h3>' +
            '<form data-legal-slug="' + esc(d.slug) + '">' +
              '<div class="form-grid">' +
                '<div class="field"><label>Title</label><input name="title" value="' + esc(d.title) + '" required></div>' +
                '<div class="field"><label>Effective Date</label><input name="effective_date" value="' + esc(d.effective_date || '') + '"></div>' +
              '</div>' +
              '<div class="field"><label>Body HTML (safe tags)</label><textarea name="body_html" rows="8">' + esc(d.body_html) + '</textarea></div>' +
              '<button class="btn btn-primary" type="submit">Save ' + esc(d.title) + '</button>' +
            '</form></div>';
        }).join('');
      root.querySelectorAll('[data-legal-slug]').forEach(function(form){
        form.onsubmit = async function(e){
          e.preventDefault();
          var slug = form.getAttribute('data-legal-slug');
          var fd = new FormData(form);
          await api('/api/owner/legal-docs/' + slug, {
            method: 'PUT', headers: {'Content-Type':'application/json'},
            body: JSON.stringify(Object.fromEntries(fd))
          });
          toast('Legal page updated');
        };
      });
    }

    var ANALYTICS_DAYS = 30;
    async function renderAnalytics(root) {
      var data = await api('/api/owner/analytics?days=' + ANALYTICS_DAYS);
      var t = data.totals || { page_views: 0, unique_visitors: 0 };
      root.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<h2 style="margin:0;">Traffic &amp; Lead Attribution</h2>' +
        '<select id="anDaysSel" style="max-width:140px;">' +
          [7, 30, 90].map(function(d){ return '<option value="' + d + '"' + (ANALYTICS_DAYS === d ? ' selected' : '') + '>Last ' + d + ' days</option>'; }).join('') +
        '</select></div>' +
        '<div class="grid-stats">' +
          '<div class="card"><div class="stat-lbl">Page Views (' + ANALYTICS_DAYS + 'd)</div><div class="stat-val">' + t.page_views + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Unique Visitors (' + ANALYTICS_DAYS + 'd)</div><div class="stat-val">' + t.unique_visitors + '</div></div>' +
        '</div>' +
        '<div class="form-grid">' +
          '<div class="card"><h3 style="margin-top:0;">Top Sources</h3><table><thead><tr><th>Source</th><th>Views</th></tr></thead><tbody>' +
            (data.sources || []).map(function(r){ return '<tr><td>' + esc(r.source) + '</td><td>' + r.views + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="card"><h3 style="margin-top:0;">Top Pages</h3><table><thead><tr><th>Path</th><th>Views</th></tr></thead><tbody>' +
            (data.pages || []).map(function(r){ return '<tr><td>' + esc(r.path) + '</td><td>' + r.views + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="card"><h3 style="margin-top:0;">Devices</h3><table><thead><tr><th>Device</th><th>Views</th></tr></thead><tbody>' +
            (data.devices || []).map(function(r){ return '<tr><td>' + esc(r.device_type) + '</td><td>' + r.views + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="card"><h3 style="margin-top:0;">Countries</h3><table><thead><tr><th>Country</th><th>Views</th></tr></thead><tbody>' +
            (data.countries || []).map(function(r){ return '<tr><td>' + esc(r.country) + '</td><td>' + r.views + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
        '</div>' +
        '<div class="card"><h3 style="margin-top:0;">Lead Attribution Breakdown</h3><table><thead><tr><th>Channel</th><th>Form Source</th><th>Leads</th></tr></thead><tbody>' +
          (data.leadAttribution || []).map(function(r){ return '<tr><td>' + esc(r.channel) + '</td><td>' + esc(r.form_source) + '</td><td>' + r.leads + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
      document.getElementById('anDaysSel').onchange = function(e){
        ANALYTICS_DAYS = Number(e.target.value);
        renderAnalytics(root);
      };
    }

    var THREAT_FILTER = { severity: 'all', event_type: 'all', q: '' };
    async function renderThreats(root) {
      var qs = '?severity=' + encodeURIComponent(THREAT_FILTER.severity) + '&event_type=' + encodeURIComponent(THREAT_FILTER.event_type) + '&q=' + encodeURIComponent(THREAT_FILTER.q);
      var data = await api('/api/owner/security-events' + qs);
      var k24 = (data.kpis && data.kpis.last24h) || {};
      var evs = data.events || [];
      root.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<h2 style="margin:0;">Security &amp; Attack Monitor</h2>' +
        '<div class="row-actions">' +
          '<a href="/api/owner/security-events/export.csv" class="btn btn-sm">Export CSV</a>' +
          '<button class="btn btn-sm btn-danger" id="pruneSecBtn">Clear Old (&gt;30d)</button>' +
        '</div></div>' +
        '<div class="grid-stats">' +
          '<div class="card"><div class="stat-lbl">Events (24h)</div><div class="stat-val">' + (k24.total || 0) + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Failed Logins / 2FA</div><div class="stat-val">' + (k24.failed_logins || 0) + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Bot Catches</div><div class="stat-val">' + (k24.bot_catches || 0) + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Rate Limits (429)</div><div class="stat-val">' + (k24.rate_limits || 0) + '</div></div>' +
          '<div class="card"><div class="stat-lbl">High / Critical (24h)</div><div class="stat-val" style="color:var(--danger);">' + (k24.high_critical || 0) + '</div></div>' +
          '<div class="card"><div class="stat-lbl">Events (7d)</div><div class="stat-val">' + ((data.kpis && data.kpis.last7dTotal) || 0) + '</div></div>' +
        '</div>' +
        '<div class="card"><div class="row-actions" style="margin-bottom:0.85rem;">' +
          '<input id="secSearchInp" placeholder="Filter path, IP hash, details..." value="' + esc(THREAT_FILTER.q) + '" style="max-width:240px;">' +
          '<select id="secSevSel" style="max-width:140px;">' +
            ['all','low','medium','high','critical'].map(function(s){ return '<option value="' + s + '"' + (THREAT_FILTER.severity === s ? ' selected' : '') + '>' + (s === 'all' ? 'All Severities' : s) + '</option>'; }).join('') +
          '</select>' +
          '<button class="btn btn-sm btn-primary" id="secFilterBtn">Apply</button>' +
        '</div>' +
        '<div class="table-wrap"><table><thead><tr><th>Time</th><th>Severity</th><th>Event</th><th>Path</th><th>Country / IP</th><th>Details</th></tr></thead><tbody>' +
        evs.map(function(ev){
          var bCls = (ev.severity === 'high' || ev.severity === 'critical') ? 'badge-warn' : 'badge';
          return '<tr><td>' + esc(ev.created_at) + '</td><td><span class="badge ' + bCls + '">' + esc(ev.severity) + '</span></td>' +
            '<td><code>' + esc(ev.event_type) + '</code></td><td>' + esc(ev.method + ' ' + ev.path) + '</td>' +
            '<td>' + esc(ev.country || '') + ' · <code>' + esc((ev.ip_hash || '').slice(0, 12)) + '</code></td>' +
            '<td style="max-width:260px;font-size:0.8rem;">' + esc(ev.details || '') + '</td></tr>';
        }).join('') +
        '</tbody></table></div></div>';
      document.getElementById('secFilterBtn').onclick = function(){
        THREAT_FILTER.q = document.getElementById('secSearchInp').value.trim();
        THREAT_FILTER.severity = document.getElementById('secSevSel').value;
        renderThreats(root);
      };
      document.getElementById('pruneSecBtn').onclick = async function(){
        if (!confirm('Delete security events older than 30 days?')) return;
        var res = await api('/api/owner/security-events/old', { method: 'DELETE' });
        toast('Pruned ' + res.deleted + ' old event(s)');
        renderThreats(root);
      };
    }

    async function renderSecurity(root) {
      var uRes = await api('/api/owner/users');
      var aRes = (USER && USER.is_owner === 1) ? await api('/api/owner/audit-logs').catch(function(){ return { logs: [] }; }) : { logs: [] };
      var users = uRes.users || [];
      var logs = aRes.logs || [];
      var permDefs = [
        ['can_manage_content', 'Home, Packages, Blogs & Wall'],
        ['can_manage_seo', 'Services, Legal & SEO'],
        ['can_manage_portfolio', 'Portfolio & Media'],
        ['can_manage_reels', 'Reels & Films'],
        ['can_manage_team', 'Manage Team'],
        ['can_manage_inquiries', 'Leads, Careers & Newsletter'],
        ['can_manage_projects', 'Projects & Tasks'],
        ['can_manage_certificates', 'Certificates'],
        ['can_manage_users', 'Users & Permissions']
      ];
      root.innerHTML = '<h2 style="margin-top:0;">Users &amp; Permissions (RBAC), 2FA &amp; Audit Log</h2>' +
        '<div class="card"><h3 style="margin-top:0;">Create Team / Admin Account</h3>' +
        '<form id="newUserForm">' +
          '<div class="form-grid">' +
            '<div class="field"><label>Name</label><input name="name" required></div>' +
            '<div class="field"><label>Email</label><input type="email" name="email" required></div>' +
            '<div class="field"><label>Role</label><select name="role"><option>Creative & Production</option><option>Tech & Engineering</option><option>Data & BI</option><option>Core Leadership</option><option>Founder</option></select></div>' +
            '<div class="field"><label>Password (min 10 chars)</label><input type="password" name="password" minlength="10" required></div>' +
          '</div>' +
          '<div class="field"><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;"><label style="margin:0;">Module Permissions</label><button type="button" class="btn btn-sm" id="selectAllPermsBtn">Select All Modules</button></div><div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:0.35rem;">' +
            permDefs.map(function(p){ return '<label style="display:inline-flex;align-items:center;gap:0.35rem;font-weight:500;"><input type="checkbox" name="perm_' + p[0] + '" style="width:auto;"> ' + p[1] + '</label>'; }).join('') +
          '</div></div>' +
          '<button class="btn btn-primary" type="submit">Create Account</button>' +
        '</form>' +
        '<div class="table-wrap" style="margin-top:1.25rem;"><table><thead><tr><th>Name &amp; Email</th><th>Role</th><th>Permissions</th><th>Status</th><th>Save</th></tr></thead><tbody>' +
        users.map(function(u){
          var p = u.permissions || {};
          var permBoxes = u.is_owner === 1
            ? '<span class="badge badge-gold">Full Owner Access</span>'
            : permDefs.map(function(pd){
                return '<label style="display:inline-flex;align-items:center;gap:0.25rem;margin-right:0.55rem;font-size:0.78rem;"><input type="checkbox" data-uperm="' + u.id + ':' + pd[0] + '"' + (p[pd[0]] ? ' checked' : '') + ' style="width:auto;"> ' + pd[1] + '</label>';
              }).join('');
          return '<tr><td><strong>' + esc(u.name) + '</strong><br><span style="font-size:0.8rem;color:var(--text-muted);">' + esc(u.email) + '</span></td>' +
            '<td>' + esc(u.role) + '</td>' +
            '<td>' + permBoxes + '</td>' +
            '<td><select data-uact="' + u.id + '"' + (u.is_owner === 1 ? ' disabled' : '') + '><option value="1"' + (u.is_active ? ' selected' : '') + '>Active</option><option value="0"' + (!u.is_active ? ' selected' : '') + '>Disabled</option></select></td>' +
            '<td class="row-actions">' + (u.is_owner === 1 ? '' : '<button class="btn btn-sm btn-primary" data-save-usr="' + u.id + '">Save</button>') + '<button class="btn btn-sm" data-reset-usr="' + u.id + '" data-reset-email="' + esc(u.email) + '">Reset PW</button></td></tr>';
        }).join('') +
        '</tbody></table></div></div>' +
        '<div class="card"><h3 style="margin-top:0;">Your 2FA Security</h3>' +
        '<div class="row-actions"><button class="btn btn-sm btn-primary" id="setup2faBtn">Setup / Rotate TOTP 2FA</button></div>' +
        '<div id="totpSetupBox" style="margin-top:0.85rem;"></div>' +
        '<form id="disable2faForm" style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid var(--border);display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">' +
          '<input type="password" name="password" placeholder="Current Password" required style="max-width:200px;">' +
          '<input type="text" name="code" placeholder="TOTP or Backup Code" required style="max-width:180px;">' +
          '<button type="submit" class="btn btn-sm btn-danger">Disable 2FA</button>' +
        '</form></div>' +
        '<div class="card"><h3 style="margin-top:0;">Audit Log (Recent 150)</h3><div class="table-wrap"><table><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Entity</th></tr></thead><tbody>' +
        logs.map(function(l){ return '<tr><td>' + esc(l.created_at) + '</td><td>' + esc(l.actor_email) + '</td><td><span class="badge">' + esc(l.action) + '</span></td><td>' + esc(l.entity_type + ':' + l.entity_id) + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>';

      var selAllBtn = document.getElementById('selectAllPermsBtn');
      if (selAllBtn) {
        selAllBtn.onclick = function(){
          var boxes = document.querySelectorAll('#newUserForm input[type="checkbox"][name^="perm_"]');
          var allChecked = Array.from(boxes).every(function(b){ return b.checked; });
          boxes.forEach(function(b){ b.checked = !allChecked; });
          selAllBtn.textContent = allChecked ? 'Select All Modules' : 'Deselect All';
        };
      }
      document.getElementById('newUserForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        var perms = {};
        permDefs.forEach(function(p){ perms[p[0]] = Boolean(fd.get('perm_' + p[0])); });
        await api('/api/owner/users', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            name: fd.get('name'),
            email: fd.get('email'),
            role: fd.get('role'),
            password: fd.get('password'),
            permissions: perms
          })
        });
        toast('Account created with assigned permissions');
        loadTab('security');
      };
      root.querySelectorAll('[data-reset-usr]').forEach(function(btn){
        btn.onclick = async function(){
          var uid = btn.getAttribute('data-reset-usr');
          var uemail = btn.getAttribute('data-reset-email');
          var np = window.prompt('Reset password for ' + uemail + ':\\nEnter a new password (min 10 chars), OR leave blank and click OK to email a 15-min reset link via Resend:');
          if (np === null) return;
          if (np.trim().length > 0) {
            if (np.trim().length < 10) { toast('Password must be at least 10 characters'); return; }
            await api('/api/owner/users/' + uid + '/reset-password', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ mode: 'direct', new_password: np.trim() }) });
            toast('Password updated & active sessions revoked');
          } else {
            await api('/api/owner/users/' + uid + '/reset-password', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ mode: 'email' }) });
            toast('15-min password reset link sent to ' + uemail);
          }
          loadTab('security');
        };
      });
      root.querySelectorAll('[data-save-usr]').forEach(function(btn){
        btn.onclick = async function(){
          var uid = btn.getAttribute('data-save-usr');
          var perms = {};
          permDefs.forEach(function(p){
            var cb = root.querySelector('[data-uperm="' + uid + ':' + p[0] + '"]');
            perms[p[0]] = Boolean(cb && cb.checked);
          });
          var isAct = Number(root.querySelector('[data-uact="' + uid + '"]').value);
          await api('/api/owner/users/' + uid, {
            method: 'PATCH',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ is_active: isAct, permissions: perms })
          });
          toast('User permissions updated');
        };
      });
      document.getElementById('setup2faBtn').onclick = async function(){
        var res = await api('/api/auth/2fa/setup', { method: 'POST' });
        var box = document.getElementById('totpSetupBox');
        box.innerHTML = '<p style="font-size:0.86rem;">Add this secret to Google Authenticator / 1Password: <code>' + esc(res.secret) + '</code></p>' +
          '<div class="row-actions"><input id="verify2faCode" placeholder="6-digit code" style="max-width:160px;"><button class="btn btn-sm btn-primary" id="confirm2faBtn">Verify &amp; Enable</button></div>';
        document.getElementById('confirm2faBtn').onclick = async function(){
          var vRes = await api('/api/auth/2fa/verify', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ code: document.getElementById('verify2faCode').value }) });
          toast('2FA enabled!');
          if (vRes.backup_codes && vRes.backup_codes.length) {
            box.innerHTML = '<div class="card" style="border-color:var(--gold-mid);margin:0;"><strong>Save these 8 one-time backup codes now (shown once):</strong><pre style="margin:0.5rem 0 0;user-select:all;">' + esc(vRes.backup_codes.join('\\n')) + '</pre></div>';
          } else {
            loadTab('security');
          }
        };
      };
      document.getElementById('disable2faForm').onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/auth/2fa/disable', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(fd)) });
        toast('2FA disabled');
        loadTab('security');
      };
    }


    // Unified Media Picker Modal (R2 Media Library + Upload)
    function attachMediaPickers(container) {
      if (!container) return;
      var sels = 'input[name="img_url"],input[name="hero_img"],input[name="media_url"],input[name="thumb_url"],input[name="photo_url"],input[name="cover_img"],input[name="og_image"]';
      container.querySelectorAll(sels).forEach(function(inp) {
        if (inp.dataset.hasPicker === '1') return;
        inp.dataset.hasPicker = '1';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm btn-ghost';
        btn.textContent = 'Pick / Upload Media';
        btn.style.marginTop = '4px';
        btn.onclick = function() { openMediaPicker(inp); };
        inp.parentNode.insertBefore(btn, inp.nextSibling);
      });
    }

    async function openMediaPicker(targetInput) {
      var ov = document.getElementById('cfMediaPickerModal');
      if (ov) ov.remove();
      ov = document.createElement('div');
      ov.id = 'cfMediaPickerModal';
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,12,20,0.72);display:flex;align-items:center;justify-content:center;padding:20px;';
      ov.innerHTML = '<div class="card" style="max-width:760px;width:100%;max-height:85vh;overflow:auto;margin:0;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<strong>Unified Media Picker (R2 Library)</strong>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="mpCloseBtn">Close</button>' +
        '</div>' +
        '<div class="row-actions" style="margin-bottom:14px;">' +
          '<input type="file" id="mpUploadFile" accept="image/*,video/*,application/pdf" style="max-width:260px;">' +
          '<button type="button" class="btn btn-sm btn-primary" id="mpUploadBtn">Upload to R2</button>' +
        '</div>' +
        '<div id="mpGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;">Loading media...</div>' +
      '</div>';
      document.body.appendChild(ov);
      document.getElementById('mpCloseBtn').onclick = function() { ov.remove(); };
      ov.onclick = function(e) { if (e.target === ov) ov.remove(); };

      async function loadGrid() {
        var res = await api('/api/owner/media').catch(function(){ return { media: [] }; });
        var grid = document.getElementById('mpGrid');
        var list = res.media || [];
        if (!list.length) { grid.innerHTML = '<span style="opacity:.7">No R2 media uploaded yet. Upload above.</span>'; return; }
        grid.innerHTML = list.map(function(m) {
          var url = m.public_url || ('/media/' + m.r2_key);
          var isVid = (m.mime_type || '').indexOf('video/') === 0;
          return '<button type="button" class="card mp-pick-item" data-url="' + esc(url) + '" style="padding:8px;margin:0;cursor:pointer;text-align:left;">' +
            (isVid ? '<div style="height:80px;display:grid;place-items:center;background:#111;color:#fff;border-radius:6px;font-size:12px;">VIDEO</div>'
                   : '<img src="' + esc(url) + '" alt="" style="width:100%;height:80px;object-fit:cover;border-radius:6px;">') +
            '<div style="font-size:11px;margin-top:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(m.filename || url) + '</div>' +
          '</button>';
        }).join('');
        grid.querySelectorAll('.mp-pick-item').forEach(function(b) {
          b.onclick = function() {
            targetInput.value = b.getAttribute('data-url') || '';
            targetInput.dispatchEvent(new Event('change', { bubbles: true }));
            ov.remove();
            toast('Media selected');
          };
        });
      }
      document.getElementById('mpUploadBtn').onclick = async function() {
        var fInp = document.getElementById('mpUploadFile');
        if (!fInp.files || !fInp.files[0]) return toast('Select a file first');
        var fd = new FormData();
        fd.append('file', fInp.files[0]);
        var up = await api('/api/owner/media/upload', { method: 'POST', body: fd });
        if (up && up.url) {
          targetInput.value = up.url;
          ov.remove();
          toast('Uploaded & selected!');
        } else {
          await loadGrid();
        }
      };
      await loadGrid();
    }

    async function renderCertificatesTab(root) {
      var res = await api('/api/owner/certificates').catch(function(){ return { certificates: [] }; });
      var list = res.certificates || [];
      root.innerHTML =
        '<div class="card"><h3>Issue New Certificate</h3>' +
        '<form id="addCertForm">' +
          '<div class="grid-3">' +
            '<div><label>Recipient Full Name *</label><input name="recipient_name" required placeholder="e.g. Aarav Sharma"></div>' +
            '<div><label>Role / Work Completed *</label><input name="role_or_work" required placeholder="e.g. Graphic Design Intern"></div>' +
            '<div><label>Certificate ID (Optional, auto if blank)</label><input name="cert_code" placeholder="e.g. CFM-2026-001"></div>' +
          '</div>' +
          '<div class="grid-3">' +
            '<div><label>Type</label><select name="work_type"><option>Internship</option><option>Freelance</option><option>Project</option><option>Employment</option></select></div>' +
            '<div><label>Department</label><input name="department" placeholder="e.g. Creative & Brand Design"></div>' +
            '<div><label>Issued Date</label><input name="issued_at" type="date" value="' + new Date().toISOString().slice(0,10) + '"></div>' +
          '</div>' +
          '<div class="grid-3">' +
            '<div><label>Start Date</label><input name="start_date" type="date"></div>' +
            '<div><label>End Date</label><input name="end_date" type="date"></div>' +
            '<div><label>Issuing Authority</label><input name="issuer_name" value="Jafarali Khan, Founder — CINE FRAME MEDIA"></div>' +
          '</div>' +
          '<div style="margin-top:8px;"><label>Work Description</label><textarea name="description" rows="2" placeholder="Summary of responsibilities and project outcomes..."></textarea></div>' +
          '<div class="row-actions" style="margin-top:10px;"><button type="submit" class="btn btn-primary">Issue Certificate</button></div>' +
        '</form></div>' +
        '<div class="card"><h3>Issued Certificates (' + list.length + ')</h3>' +
        (list.length ? list.map(function(c) {
          var vUrl = location.origin + '/verify/' + encodeURIComponent(c.cert_code);
          var isValid = c.status === 'valid';
          return '<div class="card" style="margin:0 0 10px;border-color:' + (isValid ? 'rgba(22,163,74,0.35)' : 'rgba(220,38,38,0.35)') + ';">' +
            '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;">' +
              '<div><strong>' + esc(c.recipient_name) + '</strong> · <code>' + esc(c.cert_code) + '</code> <span class="badge">' + esc(c.work_type) + '</span> <span class="badge">' + esc(c.status) + '</span>' +
              '<div style="font-size:12.5px;opacity:.8;margin-top:4px;">' + esc(c.role_or_work) + (c.department ? ' · ' + esc(c.department) : '') + ' · Issued ' + esc(c.issued_at || '') + '</div></div>' +
              '<div class="row-actions">' +
                '<button type="button" class="btn btn-sm btn-ghost cert-copy-btn" data-url="' + esc(vUrl) + '">Copy Verification Link</button>' +
                '<button type="button" class="btn btn-sm btn-ghost cert-toggle-btn" data-id="' + c.id + '" data-next="' + (isValid ? 'revoked' : 'valid') + '">' + (isValid ? 'Revoke' : 'Restore') + '</button>' +
                '<button type="button" class="btn btn-sm btn-danger cert-del-btn" data-id="' + c.id + '">Delete</button>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') : '<p style="opacity:.7">No certificates issued yet.</p>') +
        '</div>';

      document.getElementById('addCertForm').onsubmit = async function(e) {
        e.preventDefault();
        var body = Object.fromEntries(new FormData(e.target));
        await api('/api/owner/certificates', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
        toast('Certificate issued!');
        loadTab('certificates');
      };
      root.querySelectorAll('.cert-copy-btn').forEach(function(b) {
        b.onclick = function() {
          var u = b.getAttribute('data-url') || '';
          if (navigator.clipboard) navigator.clipboard.writeText(u);
          toast('Copied: ' + u);
        };
      });
      root.querySelectorAll('.cert-toggle-btn').forEach(function(b) {
        b.onclick = async function() {
          await api('/api/owner/certificates/' + b.getAttribute('data-id'), {
            method: 'PUT', headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ status: b.getAttribute('data-next') })
          });
          toast('Certificate status updated');
          loadTab('certificates');
        };
      });
      root.querySelectorAll('.cert-del-btn').forEach(function(b) {
        b.onclick = async function() {
          if (!confirm('Delete this certificate permanently?')) return;
          await api('/api/owner/certificates/' + b.getAttribute('data-id'), { method: 'DELETE' });
          toast('Certificate deleted');
          loadTab('certificates');
        };
      });
    }

    function applyNavPermissions() {
      var isOwner = USER && USER.is_owner === 1;
      var perms = (USER && USER.permissions) || {};
      document.querySelectorAll('.nav-item[data-tab]').forEach(function(btn) {
        var reqPerm = btn.getAttribute('data-perm');
        var ownerOnly = btn.getAttribute('data-owner-only');
        var ok = isOwner || (reqPerm && (perms[reqPerm] || (reqPerm === 'can_manage_certificates' && perms.can_manage_team)));
        if (ownerOnly && !isOwner) ok = false;
        btn.style.display = ok ? '' : 'none';
      });
      document.getElementById('previewBtn').style.display = (isOwner || perms.can_manage_seo) ? '' : 'none';
      document.getElementById('publishBtn').style.display = (isOwner || perms.can_manage_seo) ? '' : 'none';
    }

    var resetTokenParam = new URLSearchParams(location.search).get('reset_token');
    if (resetTokenParam) {
      document.getElementById('loginForm').style.display = 'none';
      document.getElementById('resetForm').style.display = 'block';
    }
    document.getElementById('showForgotBtn').onclick = function() {
      document.getElementById('loginForm').style.display = 'none';
      document.getElementById('forgotForm').style.display = 'block';
    };
    document.getElementById('backToLoginBtn').onclick = function() {
      document.getElementById('forgotForm').style.display = 'none';
      document.getElementById('loginForm').style.display = 'block';
    };
    document.getElementById('forgotForm').onsubmit = async function(e) {
      e.preventDefault();
      var msg = document.getElementById('forgotMsg');
      msg.style.display = 'block';
      msg.style.color = 'var(--text-muted)';
      msg.textContent = 'Sending reset link...';
      try {
        var res = await api('/api/auth/forgot-password', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ email: document.getElementById('forgotEmail').value.trim(), portal: 'owner' })
        });
        msg.style.color = 'var(--success)';
        msg.textContent = res.message;
        attachMediaPickers(root);
      } catch (err) {
        msg.style.color = 'var(--danger)';
        msg.textContent = err.message;
      }
    };
    document.getElementById('resetForm').onsubmit = async function(e) {
      e.preventDefault();
      var msg = document.getElementById('resetMsg');
      msg.style.display = 'block';
      try {
        var res = await api('/api/auth/reset-password', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ token: resetTokenParam, new_password: document.getElementById('resetNewPass').value })
        });
        msg.style.color = 'var(--success)';
        msg.textContent = res.message || 'Password updated! Redirecting...';
        setTimeout(function(){ location.href = location.pathname; }, 1400);
        attachMediaPickers(root);
      } catch (err) {
        msg.style.color = 'var(--danger)';
        msg.textContent = err.message;
      }
    };

    boot();
  })();
  </script>
</body>
</html>`;
}

export function renderTeamPortalHtml(_portalPath: string): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Team Workspace — CINE FRAME MEDIA</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>${SHARED_PORTAL_CSS}</style>
</head>
<body>
  <div id="toast" class="toast" role="status"></div>
  <div id="authView" class="auth-wrap">
    <div class="auth-card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <div>
          <div class="badge badge-gold">TEAM WORKSPACE</div>
          <h1 style="margin:0.45rem 0 0;font-size:1.55rem;">CINE FRAME MEDIA</h1>
        </div>
        <button type="button" class="btn btn-sm" id="themeBtnAuth">Theme</button>
      </div>
      <p style="color:var(--text-muted);font-size:0.88rem;margin:0 0 1.25rem;">Sign in to view your assigned project tasks, upload deliverables, and submit work for review.</p>
      <form id="loginForm">
        <div class="field"><label for="loginEmail">Email</label><input id="loginEmail" type="email" required autocomplete="username"></div>
        <div class="field"><label for="loginPass">Password</label><input id="loginPass" type="password" required autocomplete="current-password"></div>
        <div class="field" id="totpWrap" style="display:none;"><label for="loginTotp">2FA Code</label><input id="loginTotp" type="text" inputmode="numeric" maxlength="6"></div>
        <div id="loginErr" style="color:var(--danger);font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Sign In to Team Workspace</button>
        <div style="margin-top:0.75rem;text-align:right;">
          <button type="button" id="showForgotBtn" style="background:none;border:none;color:var(--gold-dark);font-weight:600;font-size:0.82rem;cursor:pointer;">Forgot Password?</button>
        </div>
      </form>
      <form id="forgotForm" style="display:none;">
        <div class="field"><label for="forgotEmail">Account Email</label><input id="forgotEmail" type="email" required placeholder="team@cineframemedia.in"></div>
        <div id="forgotMsg" style="font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Send 15-Min Reset Link</button>
        <div style="margin-top:0.75rem;text-align:center;">
          <button type="button" id="backToLoginBtn" style="background:none;border:none;color:var(--text-muted);font-weight:600;font-size:0.82rem;cursor:pointer;">Back to Sign In</button>
        </div>
      </form>
      <form id="resetForm" style="display:none;">
        <div class="field"><label for="resetNewPass">New Password (min 10 chars)</label><input id="resetNewPass" type="password" minlength="10" required></div>
        <div id="resetMsg" style="font-size:0.84rem;margin-bottom:0.75rem;display:none;"></div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Set New Password</button>
      </form>
    </div>
  </div>

  <div id="appView" style="display:none;">
    <header class="topbar">
      <div class="row-actions">
        <strong class="brand-serif" style="font-size:1.15rem;">CINE FRAME · Team</strong>
        <span class="badge" id="teamIdentity"></span>
      </div>
      <div class="row-actions">
        <button type="button" class="btn btn-sm" id="themeBtnApp">Theme</button>
        <button type="button" class="btn btn-sm btn-danger" id="logoutBtn">Sign Out</button>
      </div>
    </header>
    <main class="content" id="teamMain" style="margin:0 auto;"></main>
  </div>

  <script nonce="__CF_CSP_NONCE__">
  (function(){
    var CSRF = '';
    var USER = null;
    function toast(msg) {
      var el = document.getElementById('toast');
      el.textContent = msg;
      el.style.display = 'block';
      clearTimeout(window.__tTimer);
      window.__tTimer = setTimeout(function(){ el.style.display = 'none'; }, 3500);
    }
    function toggleTheme() {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('cf_portal_theme', next);
    }
    var savedTheme = localStorage.getItem('cf_portal_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeBtnAuth').onclick = toggleTheme;
    document.getElementById('themeBtnApp').onclick = toggleTheme;

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
      });
    }

    async function api(url, opts) {
      opts = opts || {};
      opts.headers = opts.headers || {};
      if (CSRF && opts.method && opts.method !== 'GET') opts.headers['X-CSRF-Token'] = CSRF;
      var res = await fetch(url, opts);
      var ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        var data = await res.json();
        if (!res.ok && !data.requires_2fa) throw new Error(data.error || ('Request failed (' + res.status + ')'));
        return data;
      }
      if (!res.ok) {
        var txt = await res.text().catch(function(){ return ''; });
        throw new Error(txt || ('Request failed (' + res.status + ')'));
      }
      return res;
    }

    async function boot() {
      try {
        var me = await api('/api/auth/me');
        if (me.authenticated && me.user) {
          CSRF = me.csrfToken;
          USER = me.user;
          showApp();
        }
      } catch (e) {}
    }

    document.getElementById('loginForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('loginErr');
      errEl.style.display = 'none';
      try {
        var res = await api('/api/auth/login', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            email: document.getElementById('loginEmail').value.trim(),
            password: document.getElementById('loginPass').value,
            totp_code: document.getElementById('loginTotp').value.trim()
          })
        });
        if (res.requires_2fa) {
          document.getElementById('totpWrap').style.display = 'block';
          errEl.textContent = res.error;
          errEl.style.display = 'block';
          return;
        }
        CSRF = res.csrfToken;
        USER = res.user;
        showApp();
        attachMediaPickers(root);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.style.display = 'block';
      }
    };

    document.getElementById('logoutBtn').onclick = async function(){
      await api('/api/auth/logout', { method: 'POST' }).catch(function(){});
      location.reload();
    };

    async function showApp() {
      document.getElementById('authView').style.display = 'none';
      document.getElementById('appView').style.display = 'block';
      document.getElementById('teamIdentity').textContent = USER.name + ' · ' + USER.role;
      await renderWorkspace();
    }

    async function renderWorkspace() {
      var [tRes, nRes] = await Promise.all([api('/api/team/tasks'), api('/api/team/notifications')]);
      var tasks = tRes.tasks || [];
      var dels = tRes.deliverables || [];
      var notifs = nRes.notifications || [];
      var main = document.getElementById('teamMain');

      var html = '<h2 style="margin-top:0;">Assigned Tasks (' + tasks.length + ')</h2>';
      if (!tasks.length) {
        html += '<div class="card">No tasks assigned to you yet.</div>';
      }
      tasks.forEach(function(t){
        var tdels = dels.filter(function(d){ return d.task_id === t.id; });
        html += '<div class="card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;flex-wrap:wrap;">' +
            '<div><div style="font-size:0.78rem;color:var(--text-muted);">' + esc(t.project_title) + ' · ' + esc(t.client_name) + '</div>' +
            '<h3 style="margin:0.2rem 0;">' + esc(t.title) + '</h3></div>' +
            '<span class="badge badge-gold">' + esc(t.status) + '</span>' +
          '</div>' +
          '<p style="margin:0.5rem 0;color:var(--text-muted);">' + esc(t.description || t.project_brief) + '</p>' +
          (t.review_notes ? '<p style="margin:0.5rem 0;padding:0.55rem;background:var(--bg-subtle);border-radius:8px;"><strong>Owner Review Note:</strong> ' + esc(t.review_notes) + '</p>' : '') +
          '<div class="row-actions" style="margin-top:0.75rem;">' +
            '<button class="btn btn-sm" data-t-stat="in_progress" data-tid="' + esc(t.id) + '">Mark In Progress</button>' +
            '<button class="btn btn-sm btn-primary" data-t-stat="submitted" data-tid="' + esc(t.id) + '">Submit for Review</button>' +
          '</div>' +
          '<form data-del-form="' + esc(t.id) + '" style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid var(--border);display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">' +
            '<input type="file" name="file" required style="max-width:260px;">' +
            '<input type="text" name="notes" placeholder="Deliverable note..." style="max-width:240px;">' +
            '<button class="btn btn-sm" type="submit">Upload Deliverable</button>' +
          '</form>' +
          (tdels.length ? '<div style="margin-top:0.65rem;font-size:0.84rem;"><strong>Uploaded:</strong> ' + tdels.map(function(d){ return '<a href="/api/team/deliverables/' + esc(d.id) + '/download">' + esc(d.filename) + '</a>'; }).join(' · ') + '</div>' : '') +
        '</div>';
      });

      html += '<div class="card"><h3 style="margin-top:0;">Notifications (' + notifs.length + ')</h3>' +
        (notifs.length ? notifs.map(function(n){ return '<div style="padding:0.45rem 0;border-bottom:1px solid var(--border);"><strong>' + esc(n.title) + '</strong><br><span style="font-size:0.82rem;color:var(--text-muted);">' + esc(n.body) + '</span></div>'; }).join('') : '<p style="color:var(--text-muted);">No notifications.</p>') +
      '</div>' +
      '<div class="card"><h3 style="margin-top:0;">2FA Security</h3>' +
        '<div class="row-actions"><button class="btn btn-sm btn-primary" id="teamSetup2faBtn">Setup / Rotate TOTP 2FA</button></div>' +
        '<div id="teamTotpBox" style="margin-top:0.75rem;"></div>' +
        '<form id="teamDisable2faForm" style="margin-top:0.85rem;padding-top:0.75rem;border-top:1px solid var(--border);display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">' +
          '<input type="password" name="password" placeholder="Current Password" required style="max-width:200px;">' +
          '<input type="text" name="code" placeholder="TOTP or Backup Code" required style="max-width:180px;">' +
          '<button type="submit" class="btn btn-sm btn-danger">Disable 2FA</button>' +
        '</form>' +
      '</div>';

      main.innerHTML = html;

      main.querySelectorAll('[data-t-stat]').forEach(function(btn){
        btn.onclick = async function(){
          await api('/api/team/tasks/' + btn.getAttribute('data-tid'), {
            method: 'PATCH',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ status: btn.getAttribute('data-t-stat') })
          });
          toast('Task status updated');
          renderWorkspace();
        };
      });

      main.querySelectorAll('[data-del-form]').forEach(function(form){
        form.onsubmit = async function(e){
          e.preventDefault();
          var fd = new FormData(form);
          await api('/api/team/tasks/' + form.getAttribute('data-del-form') + '/deliverables', { method: 'POST', body: fd });
          toast('Deliverable uploaded to R2');
          renderWorkspace();
        };
      });

      var tSetup = document.getElementById('teamSetup2faBtn');
      if (tSetup) tSetup.onclick = async function(){
        var res = await api('/api/auth/2fa/setup', { method: 'POST' });
        var box = document.getElementById('teamTotpBox');
        box.innerHTML = '<p style="font-size:0.86rem;">Add secret: <code>' + esc(res.secret) + '</code></p>' +
          '<div class="row-actions"><input id="teamVerify2faCode" placeholder="6-digit code" style="max-width:160px;"><button class="btn btn-sm btn-primary" id="teamConfirm2faBtn">Verify &amp; Enable</button></div>';
        document.getElementById('teamConfirm2faBtn').onclick = async function(){
          var vRes = await api('/api/auth/2fa/verify', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ code: document.getElementById('teamVerify2faCode').value }) });
          toast('2FA enabled!');
          if (vRes.backup_codes && vRes.backup_codes.length) {
            box.innerHTML = '<strong>Save these 8 backup codes (shown once):</strong><pre style="margin:0.5rem 0 0;user-select:all;">' + esc(vRes.backup_codes.join('\\n')) + '</pre>';
          }
        };
      };
      var tDis = document.getElementById('teamDisable2faForm');
      if (tDis) tDis.onsubmit = async function(e){
        e.preventDefault();
        var fd = new FormData(e.target);
        await api('/api/auth/2fa/disable', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(fd)) });
        toast('2FA disabled');
      };
    }

    var resetTokenParam = new URLSearchParams(location.search).get('reset_token');
    if (resetTokenParam) {
      document.getElementById('loginForm').style.display = 'none';
      document.getElementById('resetForm').style.display = 'block';
    }
    document.getElementById('showForgotBtn').onclick = function() {
      document.getElementById('loginForm').style.display = 'none';
      document.getElementById('forgotForm').style.display = 'block';
    };
    document.getElementById('backToLoginBtn').onclick = function() {
      document.getElementById('forgotForm').style.display = 'none';
      document.getElementById('loginForm').style.display = 'block';
    };
    document.getElementById('forgotForm').onsubmit = async function(e) {
      e.preventDefault();
      var msg = document.getElementById('forgotMsg');
      msg.style.display = 'block';
      msg.style.color = 'var(--text-muted)';
      msg.textContent = 'Sending reset link...';
      try {
        var res = await api('/api/auth/forgot-password', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ email: document.getElementById('forgotEmail').value.trim(), portal: 'team' })
        });
        msg.style.color = 'var(--success)';
        msg.textContent = res.message;
        attachMediaPickers(root);
      } catch (err) {
        msg.style.color = 'var(--danger)';
        msg.textContent = err.message;
      }
    };
    document.getElementById('resetForm').onsubmit = async function(e) {
      e.preventDefault();
      var msg = document.getElementById('resetMsg');
      msg.style.display = 'block';
      try {
        var res = await api('/api/auth/reset-password', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({ token: resetTokenParam, new_password: document.getElementById('resetNewPass').value })
        });
        msg.style.color = 'var(--success)';
        msg.textContent = res.message || 'Password updated! Redirecting...';
        setTimeout(function(){ location.href = location.pathname; }, 1400);
        attachMediaPickers(root);
      } catch (err) {
        msg.style.color = 'var(--danger)';
        msg.textContent = err.message;
      }
    };

    boot();
  })();
  </script>
</body>
</html>`;
}
