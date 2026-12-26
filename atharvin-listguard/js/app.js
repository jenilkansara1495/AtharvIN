/* ==========================================================================
   ATHARVIN – LISTGUARD | Application Shell, Router, Interactions & Demo Mode
   ========================================================================== */

(function () {
  const uiState = {
    route: 'home',
    param: null,
    ipoMenuOpen: true,
    sidebarCollapsed: false,
    demoDrawerOpen: false,
    histFY: 'ALL',
    ipoStatusFilter: 'All',
    ipoSearch: '',
    ipoSort: 'status',
    holdingsFilter: 'All',
    settingsTab: 'profile',
    appForm: null
  };

  /* Format today's date nicely for topbar */
  function formatCurrentDate() {
    const d = new Date();
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' });
  }

  /* Toast Notification */
  function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const ic = type === 'success' ? 'checkCircle' : type === 'warning' ? 'alertTriangle' : type === 'error' ? 'xCircle' : 'info';
    el.innerHTML = `<span style="color:${type === 'success' ? 'var(--teal-600)' : type === 'warning' ? 'var(--amber-600)' : type === 'error' ? 'var(--rose-600)' : 'var(--royal-600)'}; display:flex;">${icon(ic, 18)}</span><span>${msg}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 3400);
  }

  /* Modal Manager */
  function openModal(html, large = false) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `<div class="modal-dialog ${large ? 'modal-lg' : ''}">${html}</div>`;
    root.classList.remove('hidden');
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.classList.add('hidden');
    root.innerHTML = '';
  }

  /* Animated Number Counters */
  function animateCounters(root) {
    if (!root) return;
    root.querySelectorAll('[data-counter]').forEach((el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10) || 0;
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 760;
      const start = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const raw = target * eased;
        const formatted = decimals > 0
          ? (Math.abs(Number(raw.toFixed(decimals))) === 0 ? (0).toFixed(decimals) : raw.toFixed(decimals))
          : Math.round(raw).toLocaleString('en-IN');
        el.textContent = `${prefix}${formatted}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* Animated Progress Bars */
  function animateProgressBars(root) {
    if (!root) return;
    requestAnimationFrame(() => {
      setTimeout(() => {
        root.querySelectorAll('[data-target-width]').forEach((bar) => {
          bar.style.width = bar.getAttribute('data-target-width');
        });
      }, 60);
    });
  }

  /* Sidebar Renderer */
  function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;
    const cs = Store.getClaimsSummary();
    const openIpos = window.DEMO_IPOS.filter((i) => i.status === 'Open').length;
    const r = uiState.route;
    const isIpoSection = r === 'ipo-main' || r === 'ipo-sme' || r === 'ipo-detail';

    nav.innerHTML = `
      <div class="nav-section-label">Platform</div>
      <button class="nav-item ${r === 'home' ? 'active' : ''}" data-nav="home" title="Home">
        <span class="nav-icon">${icon('home', 18)}</span>
        <span class="nav-label">Home</span>
      </button>

      <div>
        <button class="nav-item ${isIpoSection ? 'active' : ''}" data-action="toggle-ipo-menu" title="IPO Apply">
          <span class="nav-icon">${icon('layers', 18)}</span>
          <span class="nav-label">IPO Apply</span>
          <span class="nav-badge">${openIpos} Open</span>
          <span class="nav-chevron ${uiState.ipoMenuOpen ? 'open' : ''}">${icon('chevronDown', 15)}</span>
        </button>
        <div class="nav-submenu ${uiState.ipoMenuOpen ? '' : 'hidden'}">
          <button class="nav-subitem ${r === 'ipo-main' || (r === 'ipo-detail' && Store.getIpo(uiState.param)?.category === 'MAIN') ? 'active' : ''}" data-nav="ipo-main">
            <span>Mainboard IPO</span>
            <span class="muted" style="font-size:11px;">~₹15K</span>
          </button>
          <button class="nav-subitem ${r === 'ipo-sme' || (r === 'ipo-detail' && Store.getIpo(uiState.param)?.category === 'SME') ? 'active' : ''}" data-nav="ipo-sme">
            <span>SME IPO</span>
            <span class="muted" style="font-size:11px;">~₹2L+</span>
          </button>
        </div>
      </div>

      <button class="nav-item ${r === 'holdings' || r === 'holding-detail' ? 'active' : ''}" data-nav="holdings" title="Holdings">
        <span class="nav-icon">${icon('briefcase', 18)}</span>
        <span class="nav-label">Holdings</span>
        <span class="nav-badge">${Store.getState().holdings.length}</span>
      </button>

      <button class="nav-item ${r === 'claims' || r === 'claim-detail' ? 'active' : ''}" data-nav="claims" title="Insurance Claims">
        <span class="nav-icon">${icon('shieldCheck', 18)}</span>
        <span class="nav-label">Insurance Claims</span>
        ${cs.eligible > 0 ? `<span class="nav-badge teal">${cs.eligible}</span>` : ''}
      </button>

      <div class="nav-section-label" style="margin-top:8px;">Account</div>
      <button class="nav-item ${r === 'settings' ? 'active' : ''}" data-nav="settings" title="Settings">
        <span class="nav-icon">${icon('settings', 18)}</span>
        <span class="nav-label">Settings</span>
      </button>
    `;

    // Sync collapse icon
    const collapseSlot = document.getElementById('collapse-icon-slot');
    if (collapseSlot) {
      collapseSlot.innerHTML = icon(uiState.sidebarCollapsed ? 'panelLeftOpen' : 'panelLeftClose', 17);
    }
  }

  /* Update Header */
  function renderTopbar() {
    const state = Store.getState();
    const u = state.user;
    const titles = {
      home: `Welcome back, ${u.name.split(' ')[0]}`,
      'ipo-main': 'Mainboard IPOs',
      'ipo-sme': 'SME IPOs',
      'ipo-detail': 'IPO Details & AtharvIN',
      holdings: 'My Holdings',
      'holding-detail': 'Holding & Simulator',
      claims: 'Insurance Claims',
      'claim-detail': 'Claim Assessment',
      settings: 'Account Settings'
    };

    document.getElementById('topbar-title').textContent = titles[uiState.route] || 'AtharvIN';
    document.getElementById('topbar-subtitle').textContent = uiState.route === 'home'
      ? `${formatCurrentDate()} · AtharvIN Protection Concept`
      : `${formatCurrentDate()} · ${window.DEMO_CONFIG.product} Protection Concept`;
    document.getElementById('sidebar-user-name').textContent = u.name;
    document.getElementById('header-user-name').textContent = u.name;
    document.getElementById('sidebar-avatar').innerHTML = `<img src="assets/rahul-patel.jpg" alt="${u.name}" class="avatar-img" />`;
    document.getElementById('header-avatar').innerHTML = `<img src="assets/rahul-patel.jpg" alt="${u.name}" class="avatar-img" />`;

    const unreadCount = state.notifications.filter((n) => n.unread).length;
    const dot = document.getElementById('notif-dot');
    if (dot) dot.classList.toggle('hidden', unreadCount === 0);

    const badge = document.getElementById('demo-step-counter');
    if (badge) badge.textContent = `${state.completedSteps.length}/15`;
  }

  /* Notifications Dropdown */
  function renderNotifDropdown() {
    const dd = document.getElementById('notif-dropdown');
    if (!dd) return;
    const state = Store.getState();
    dd.innerHTML = `
      <div class="notif-header">
        <span class="fw-700 text-navy">Notifications</span>
        <button class="btn btn-ghost btn-sm" style="height:26px; font-size:11.5px;" data-action="mark-all-read">Mark all read</button>
      </div>
      <div class="notif-list">
        ${state.notifications.map((n) => `
          <div class="notif-item ${n.unread ? 'unread' : ''}" data-nav="${n.nav || 'home'}" data-action="close-notif">
            <div class="stat-icon ${n.unread ? 'teal' : 'blue'}" style="width:32px; height:32px; border-radius:9px;">${icon('bell', 15)}</div>
            <div style="min-width:0;">
              <div class="fw-700 text-navy" style="font-size:12.5px;">${n.title}</div>
              <div class="muted" style="font-size:11.5px; line-height:1.4;">${n.desc}</div>
              <div class="muted" style="font-size:10.5px; margin-top:3px;">${n.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* Demo Mode Drawer (15-Step Interactive Presentation Guide) */
  function renderDemoDrawer() {
    const drawer = document.getElementById('demo-drawer');
    if (!drawer) return;
    if (!uiState.demoDrawerOpen) {
      drawer.classList.add('hidden');
      return;
    }
    drawer.classList.remove('hidden');
    const state = Store.getState();
    const completed = state.completedSteps;
    const nextStep = window.DEMO_JOURNEY_STEPS.find((s) => !completed.includes(s.step)) || window.DEMO_JOURNEY_STEPS[0];

    drawer.innerHTML = `
      <div class="demo-drawer-header">
        <div>
          <h3>Demo Mode · Guided Journey</h3>
          <div style="font-size:11.5px; color:#bfdbfe; margin-top:2px;">${completed.length} of 15 presentation steps completed</div>
        </div>
        <button class="icon-btn" style="color:#fff;" data-action="close-demo-drawer" aria-label="Close demo guide">${icon('x', 18)}</button>
      </div>
      <div style="height:4px; background:#e2e8f0;">
        <div style="height:100%; width:${Math.round((completed.length / 15) * 100)}%; background:linear-gradient(90deg, #0d9488, #2563eb); transition:width 360ms ease;"></div>
      </div>
      <div class="demo-drawer-body">
        ${window.DEMO_JOURNEY_STEPS.map((s) => {
          const done = completed.includes(s.step);
          const isCur = s.step === nextStep.step;
          return `
            <div class="demo-step-item ${done ? 'completed' : ''} ${isCur ? 'current' : ''}" data-action="jump-step" data-nav="${s.nav}" data-step="${s.step}">
              <div class="demo-step-num">${done ? icon('check', 12) : s.step}</div>
              <div>
                <div class="fw-700 text-navy" style="font-size:12.5px;">${s.title}</div>
                <div class="muted" style="font-size:11px;">${s.desc}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="demo-drawer-footer">
        <button class="btn btn-teal btn-sm" style="flex:1;" data-action="jump-step" data-nav="${nextStep.nav}" data-step="${nextStep.step}">
          Jump: Step ${nextStep.step} ${icon('arrowRight', 14)}
        </button>
        <button class="btn btn-secondary btn-sm" data-action="reset-demo">
          ${icon('rotateCcw', 14)} Reset
        </button>
      </div>
    `;
  }

  /* Main Router */
  function navigate(rawPath, pushHash = true) {
    const clean = (rawPath || 'home').replace(/^#/, '');
    const [route, param] = clean.split('/');
    uiState.route = route || 'home';
    uiState.param = param || null;

    if (route === 'ipo-main') Store.markStepDone(2);
    if (route === 'ipo-sme') Store.markStepDone(3);
    if (route === 'ipo-detail') Store.markStepDone(4);
    if (route === 'holdings') Store.markStepDone(10);
    if (route === 'claims') Store.markStepDone(12);
    if (route === 'claim-detail') Store.markStepDone(13);

    // Close mobile sidebar
    document.getElementById('app').classList.remove('mobile-sidebar-open');

    if (pushHash && window.location.hash !== '#' + clean) {
      history.pushState(null, '', '#' + clean);
    }

    renderPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPage() {
    const container = document.getElementById('page-content');
    if (!container) return;

    renderSidebar();
    renderTopbar();
    renderDemoDrawer();

    let html = '';
    switch (uiState.route) {
      case 'home':
        html = Pages.renderHome(uiState);
        break;
      case 'ipo-main':
        html = Pages.renderIpoList('MAIN', uiState);
        break;
      case 'ipo-sme':
        html = Pages.renderIpoList('SME', uiState);
        break;
      case 'ipo-detail':
        html = Pages.renderIpoDetail(uiState.param, uiState);
        break;
      case 'holdings':
        html = Pages.renderHoldings(uiState);
        break;
      case 'holding-detail':
        html = Pages.renderHoldingDetail(uiState.param);
        break;
      case 'claims':
        html = Pages.renderClaims();
        break;
      case 'claim-detail':
        html = Pages.renderClaimDetail(uiState.param);
        break;
      case 'settings':
        html = Pages.renderSettings(uiState);
        break;
      default:
        html = Pages.renderHome(uiState);
    }

    // Retrigger subtle page entrance animation
    container.style.animation = 'none';
    void container.offsetWidth;
    container.style.animation = '';
    container.innerHTML = html;

    // Post-render bindings & animations
    Charts.bindChartTooltips(container);
    animateCounters(container);
    animateProgressBars(container);
    bindPageControls();
  }

  /* Live Updates inside IPO Application Form (no full re-render flicker) */
  function syncAppFormCalculations() {
    const ipo = Store.getIpo(uiState.param);
    if (!ipo || !uiState.appForm) return;
    const totals = Store.calcApplicationTotals(ipo, uiState.appForm.lots);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('app-shares-label', `${totals.shares.toLocaleString('en-IN')} total shares`);
    setTxt('calc-shares', totals.shares.toLocaleString('en-IN'));
    setTxt('calc-app-amount', Store.formatINR(totals.appAmount));
    setTxt('lg-premium-val', Store.formatINR(totals.premium));
    setTxt('sep-ipo-amt', Store.formatINR(totals.appAmount));
    setTxt('sep-prem-amt', Store.formatINR(totals.premium));

    const lotsInput = document.getElementById('app-lots-input');
    if (lotsInput && lotsInput.value != totals.lots) lotsInput.value = totals.lots;
  }

  function validateAppFormFields() {
    const nameEl = document.getElementById('app-investor-name');
    const panEl = document.getElementById('app-pan');
    const dematEl = document.getElementById('app-demat');
    const errEl = document.getElementById('form-error-msg');
    if (!nameEl || !panEl || !dematEl) return { ok: false };

    let ok = true;
    [nameEl, panEl, dematEl].forEach((el) => {
      if (!el.value.trim()) {
        el.classList.add('invalid');
        ok = false;
      } else {
        el.classList.remove('invalid');
      }
    });

    if (!ok && errEl) {
      errEl.textContent = 'Please fill in Investor Name, masked PAN, and demo Demat account details.';
      errEl.classList.remove('hidden');
    } else if (errEl) {
      errEl.classList.add('hidden');
    }

    return { ok, name: nameEl.value.trim(), pan: panEl.value.trim(), demat: dematEl.value.trim() };
  }

  function submitIpoForm(withInsurance) {
    const ipo = Store.getIpo(uiState.param);
    if (!ipo) return;
    const v = validateAppFormFields();
    if (!v.ok) return;

    const form = uiState.appForm;
    if (withInsurance) {
      // If user clicked Apply with ListGuard while toggle off, turn it on and prompt T&C!
      if (!form.insured) {
        form.insured = true;
        const toggle = document.getElementById('listguard-toggle');
        if (toggle) toggle.checked = true;
        document.getElementById('listguard-addon-card')?.classList.add('enabled');
        document.getElementById('listguard-expanded')?.classList.remove('hidden');
        document.getElementById('btn-apply-insured').disabled = !form.termsAccepted;
        showToast('AtharvIN enabled — please review Terms & Conditions and accept to proceed.', 'warning');
        return;
      }
      if (!form.termsAccepted) {
        document.getElementById('terms-error')?.classList.remove('hidden');
        showToast('Please accept the AtharvIN Terms & Conditions first.', 'warning');
        return;
      }
    }

    const holding = Store.submitApplication({
      ipo,
      investorName: v.name,
      lots: form.lots,
      insured: withInsurance,
      termsAccepted: withInsurance ? form.termsAccepted : false
    });

    // Animated Success Modal
    openModal(`
      <div style="text-align:center;">
        <div class="success-ring">${icon('checkCircle', 38)}</div>
        <h3 style="font-size:21px; font-weight:800; color:var(--navy-900);">
          ${withInsurance ? 'Protected IPO Application Submitted!' : 'IPO Application Submitted'}
        </h3>
        <p class="muted" style="font-size:13.5px; margin-top:6px;">
          Simulated application recorded for <strong>${holding.ipoName}</strong> (Demo Ref: <strong>${holding.id}</strong>).
        </p>

        <div class="calc-summary-box" style="text-align:left; margin:18px 0;">
          <div class="calc-row"><span>Lots Applied</span><span class="fw-700">${holding.lots} (${(holding.lots * holding.lotSize).toLocaleString('en-IN')} shares)</span></div>
          <div class="calc-row"><span>IPO Bid Amount</span><span class="fw-700 tabular">${Store.formatINR(holding.investmentAmount)}</span></div>
          <div class="calc-row"><span>AtharvIN Protection</span><span class="fw-700 ${holding.insured ? 'text-teal' : 'muted'}">${holding.insured ? 'Selected · Pending Allotment' : 'Not Selected'}</span></div>
          ${holding.insured ? `<div class="calc-row"><span>Separate Demo Premium</span><span class="fw-700 text-teal tabular">${Store.formatINR(holding.premiumPaid)}</span></div>` : ''}
        </div>

        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-teal" data-action="modal-go" data-nav="holding-detail/${holding.id}">
            Simulate Allotment Verification ${icon('arrowRight', 15)}
          </button>
          <button class="btn btn-secondary" data-action="modal-go" data-nav="holdings">
            View Holdings
          </button>
        </div>
      </div>
    `);

    renderTopbar();
    renderDemoDrawer();
    showToast(`Demo application ${holding.id} saved!`, 'success');
  }

  /* Bind Form & Interactive Controls on Active Page */
  function bindPageControls() {
    // IPO List Search & Sort
    const ipoSearch = document.getElementById('ipo-search-input');
    if (ipoSearch) {
      ipoSearch.addEventListener('input', (e) => {
        uiState.ipoSearch = e.target.value;
        renderPage();
        const fresh = document.getElementById('ipo-search-input');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      });
    }
    const ipoSort = document.getElementById('ipo-sort-select');
    if (ipoSort) {
      ipoSort.addEventListener('change', (e) => {
        uiState.ipoSort = e.target.value;
        renderPage();
      });
    }

    // IPO Application Form Controls
    const lotsInput = document.getElementById('app-lots-input');
    if (lotsInput) {
      lotsInput.addEventListener('input', (e) => {
        const val = Math.max(1, Math.min(13, parseInt(e.target.value, 10) || 1));
        uiState.appForm.lots = val;
        syncAppFormCalculations();
      });
    }

    const nameIn = document.getElementById('app-investor-name');
    if (nameIn) nameIn.addEventListener('input', (e) => (uiState.appForm.investorName = e.target.value));
    const panIn = document.getElementById('app-pan');
    if (panIn) panIn.addEventListener('input', (e) => (uiState.appForm.pan = e.target.value));
    const dematIn = document.getElementById('app-demat');
    if (dematIn) dematIn.addEventListener('input', (e) => (uiState.appForm.demat = e.target.value));

    const lgToggle = document.getElementById('listguard-toggle');
    if (lgToggle) {
      lgToggle.addEventListener('change', (e) => {
        const on = e.target.checked;
        uiState.appForm.insured = on;
        document.getElementById('listguard-addon-card')?.classList.toggle('enabled', on);
        document.getElementById('listguard-expanded')?.classList.toggle('hidden', !on);
        const btnIns = document.getElementById('btn-apply-insured');
        if (btnIns) btnIns.disabled = on && !uiState.appForm.termsAccepted;
        if (on) {
          Store.markStepDone(6);
          renderTopbar();
          renderDemoDrawer();
        }
      });
    }

    const tcCheck = document.getElementById('listguard-terms-checkbox');
    if (tcCheck) {
      tcCheck.addEventListener('change', (e) => {
        const ok = e.target.checked;
        uiState.appForm.termsAccepted = ok;
        document.getElementById('terms-error')?.classList.toggle('hidden', ok);
        const btnIns = document.getElementById('btn-apply-insured');
        if (btnIns) btnIns.disabled = uiState.appForm.insured && !ok;
        if (ok) {
          Store.markStepDone(7);
          renderTopbar();
          renderDemoDrawer();
        }
      });
    }

    document.getElementById('btn-apply-insured')?.addEventListener('click', () => submitIpoForm(true));
    document.getElementById('btn-apply-plain')?.addEventListener('click', () => submitIpoForm(false));

    // Holding Listing-Day Price Simulator Slider
    const simSlider = document.getElementById('sim-price-slider');
    if (simSlider) {
      simSlider.addEventListener('input', (e) => {
        const p = e.target.value;
        const readout = document.getElementById('sim-price-readout');
        if (readout) readout.textContent = `₹${p}`;
      });
    }

    // Settings Forms
    document.getElementById('settings-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      Store.updateUser({
        name: document.getElementById('set-name').value.trim(),
        email: document.getElementById('set-email').value.trim(),
        mobile: document.getElementById('set-mobile').value.trim(),
        dob: document.getElementById('set-dob').value.trim(),
        address: document.getElementById('set-address').value.trim()
      });
      renderTopbar();
      showToast('Sample profile updated in session!', 'success');
    });

    document.getElementById('settings-password-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Password updated (simulated demo action).', 'success');
    });

    document.getElementById('toggle-2fa')?.addEventListener('change', (e) => {
      Store.updateUser({ twoFA: e.target.checked });
      showToast(`Demo 2FA ${e.target.checked ? 'enabled' : 'disabled'}.`, 'info');
    });

    document.querySelectorAll('.notif-pref-toggle').forEach((el) => {
      el.addEventListener('change', (e) => {
        const k = e.target.getAttribute('data-key');
        Store.updateNotificationsPrefs({ [k]: e.target.checked });
        showToast('Notification preference saved.', 'info');
      });
    });

    document.getElementById('pref-language')?.addEventListener('change', (e) => {
      Store.updateUser({ language: e.target.value });
      showToast(`Language preference set to ${e.target.value}.`, 'info');
    });
  }

  /* Global Search Dropdown */
  function bindGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const results = document.getElementById('global-search-results');
    if (!input || !results) return;

    input.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        results.classList.add('hidden');
        return;
      }
      const ipos = window.DEMO_IPOS.filter((i) => i.name.toLowerCase().includes(q) || i.sector.toLowerCase().includes(q)).slice(0, 4);
      const holds = Store.getState().holdings.filter((h) => h.ipoName.toLowerCase().includes(q) || h.id.toLowerCase().includes(q)).slice(0, 3);

      let html = '';
      if (ipos.length) {
        html += `<div class="search-group-label">IPOs</div>`;
        html += ipos.map((i) => `
          <button class="search-result-item" data-nav="ipo-detail/${i.id}" data-action="close-search">
            <div><div class="fw-600 text-navy" style="font-size:12.5px;">${i.name}</div><div class="muted" style="font-size:11px;">${i.category} · ${i.status}</div></div>
            ${icon('arrowRight', 13)}
          </button>
        `).join('');
      }
      if (holds.length) {
        html += `<div class="search-group-label">Holdings</div>`;
        html += holds.map((h) => `
          <button class="search-result-item" data-nav="holding-detail/${h.id}" data-action="close-search">
            <div><div class="fw-600 text-navy" style="font-size:12.5px;">${h.ipoName}</div><div class="muted" style="font-size:11px;">${h.allotmentStatus} · ${h.id}</div></div>
            ${icon('arrowRight', 13)}
          </button>
        `).join('');
      }
      if (!html) {
        html = `<div style="padding:14px; text-align:center;" class="muted">No results for “${e.target.value}”</div>`;
      }
      results.innerHTML = html;
      results.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#global-search-wrapper')) results.classList.add('hidden');
      if (!e.target.closest('.notif-wrapper')) document.getElementById('notif-dropdown')?.classList.add('hidden');
    });
  }

  /* Global Click Delegation */
  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    const navEl = e.target.closest('[data-nav]');

    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'toggle-ipo-menu') {
        uiState.ipoMenuOpen = !uiState.ipoMenuOpen;
        renderSidebar();
        return;
      }
      if (action === 'filter-fy') {
        uiState.histFY = actionEl.getAttribute('data-fy');
        renderPage();
        return;
      }
      if (action === 'ipo-filter-status') {
        uiState.ipoStatusFilter = actionEl.getAttribute('data-status');
        renderPage();
        return;
      }
      if (action === 'ipo-tab') {
        uiState.appForm.activeTab = actionEl.getAttribute('data-tab');
        renderPage();
        return;
      }
      if (action === 'lots-inc' || action === 'lots-dec') {
        const delta = action === 'lots-inc' ? 1 : -1;
        uiState.appForm.lots = Math.max(1, Math.min(13, (uiState.appForm.lots || 1) + delta));
        syncAppFormCalculations();
        return;
      }
      if (action === 'holdings-filter') {
        uiState.holdingsFilter = actionEl.getAttribute('data-filter');
        renderPage();
        return;
      }
      if (action === 'sim-allotment') {
        const id = actionEl.getAttribute('data-id');
        const allotted = actionEl.getAttribute('data-allotted') === 'true';
        Store.simulateAllotment(id, allotted);
        showToast(allotted ? 'Simulated: Shares Allotted! AtharvIN is now Active.' : 'Simulated: Not Allotted. Coverage remains Inactive.', allotted ? 'success' : 'info');
        renderPage();
        return;
      }
      if (action === 'sim-preset') {
        const p = actionEl.getAttribute('data-price');
        const slider = document.getElementById('sim-price-slider');
        if (slider) {
          slider.value = p;
          document.getElementById('sim-price-readout').textContent = `₹${p}`;
        }
        return;
      }
      if (action === 'apply-sim-price') {
        const id = actionEl.getAttribute('data-id');
        const p = document.getElementById('sim-price-slider')?.value;
        const res = Store.simulateListingPrice(id, p);
        if (res) {
          showToast(
            res.assessment.eligible
              ? `Listing close ₹${p}: Claim eligible (${Store.formatINR(res.assessment.eligibleReimbursement)} illustrative)!`
              : `Listing close ₹${p}: Re-evaluated outcome.`,
            res.assessment.eligible ? 'success' : 'info'
          );
          renderPage();
        }
        return;
      }
      if (action === 'initiate-claim') {
        const id = actionEl.getAttribute('data-id');
        const h = Store.initiateClaim(id);
        if (h) {
          showToast(`Simulated claim ${h.claimRef} submitted!`, 'success');
          renderPage();
        }
        return;
      }
      if (action === 'advance-claim') {
        const id = actionEl.getAttribute('data-id');
        const h = Store.advanceClaimStatus(id);
        if (h) {
          showToast(`Claim moved to: ${h.claimStatus} (demo)`, 'success');
          renderPage();
        }
        return;
      }
      if (action === 'reject-claim') {
        const id = actionEl.getAttribute('data-id');
        Store.advanceClaimStatus(id, 'Rejected');
        showToast('Simulated policy rejection triggered for demo.', 'warning');
        renderPage();
        return;
      }
      if (action === 'settings-tab') {
        uiState.settingsTab = actionEl.getAttribute('data-tab');
        renderPage();
        return;
      }
      if (action === 'view-legal-doc') {
        const docTitle = actionEl.getAttribute('data-doc');
        openModal(`
          <div class="modal-header">
            <div>
              <h3 style="font-size:18px; font-weight:800;">${docTitle}</h3>
              <span class="data-label" style="margin-top:4px;">Draft Prototype Document</span>
            </div>
            <button class="icon-btn" id="modal-close-btn">${icon('x', 18)}</button>
          </div>
          <div style="font-size:13px; color:var(--slate-600); line-height:1.65;">
            <p style="margin-bottom:10px;"><strong>Summary:</strong> ${window.DEMO_CONFIG.policy.termsSummary}</p>
            <p style="margin-bottom:6px; font-weight:700; color:var(--navy-900);">Terms &amp; Conditions:</p>
            <ol class="exclusion-list" style="list-style:decimal; padding-left:20px; gap:6px; color:var(--slate-700);">
              ${window.DEMO_CONFIG.policy.termsConditions.map((x) => `<li>${x}</li>`).join('')}
            </ol>
            <p style="margin-top:12px; font-size:11.5px;" class="muted">For presentation at GIFT City, Gujarat. Not a legally binding contract or regulatory prospectus.</p>
          </div>
          <div style="display:flex; justify-content:flex-end; margin-top:18px;">
            <button class="btn btn-primary btn-sm" id="modal-ok-btn">Close Preview</button>
          </div>
        `, true);
        document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
        document.getElementById('modal-ok-btn')?.addEventListener('click', closeModal);
        return;
      }
      if (action === 'modal-go') {
        closeModal();
        navigate(actionEl.getAttribute('data-nav'));
        return;
      }
      if (action === 'open-demo-drawer') {
        uiState.demoDrawerOpen = true;
        renderDemoDrawer();
        return;
      }
      if (action === 'close-demo-drawer') {
        uiState.demoDrawerOpen = false;
        renderDemoDrawer();
        return;
      }
      if (action === 'jump-step') {
        const target = actionEl.getAttribute('data-nav');
        navigate(target);
        return;
      }
      if (action === 'reset-demo') {
        Store.resetDemo();
        uiState.histFY = 'ALL';
        uiState.ipoStatusFilter = 'All';
        uiState.ipoSearch = '';
        uiState.holdingsFilter = 'All';
        uiState.appForm = null;
        showToast('Demo reset to fresh initial state! Ready to replay.', 'success');
        navigate('home');
        return;
      }
      if (action === 'mark-all-read') {
        Store.markAllNotificationsRead();
        renderNotifDropdown();
        renderTopbar();
        return;
      }
      if (action === 'close-notif') {
        document.getElementById('notif-dropdown')?.classList.add('hidden');
      }
      if (action === 'close-search') {
        document.getElementById('global-search-results')?.classList.add('hidden');
        const inp = document.getElementById('global-search-input');
        if (inp) inp.value = '';
      }
      if (action === 'toast-demo') {
        showToast(actionEl.getAttribute('data-msg') || 'Simulated action', 'info');
        return;
      }
    }

    if (navEl) {
      e.preventDefault();
      navigate(navEl.getAttribute('data-nav'));
    }
  });

  /* Shell Buttons */
  function initShell() {
    document.getElementById('mobile-menu-icon-slot').innerHTML = icon('menu', 20);
    document.getElementById('global-search-icon').innerHTML = icon('search', 16);
    document.getElementById('notif-icon-slot').innerHTML = icon('bell', 18);
    document.getElementById('demo-mode-icon').innerHTML = icon('sparkles', 15, 'text-teal');
    document.getElementById('banner-info-icon').innerHTML = icon('info', 15);

    document.getElementById('sidebar-collapse-btn')?.addEventListener('click', () => {
      uiState.sidebarCollapsed = !uiState.sidebarCollapsed;
      document.getElementById('app').classList.toggle('sidebar-collapsed', uiState.sidebarCollapsed);
      renderSidebar();
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('app').classList.toggle('mobile-sidebar-open');
    });

    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
      document.getElementById('app').classList.remove('mobile-sidebar-open');
    });

    document.getElementById('demo-mode-btn')?.addEventListener('click', () => {
      uiState.demoDrawerOpen = !uiState.demoDrawerOpen;
      renderDemoDrawer();
    });

    document.getElementById('notif-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = document.getElementById('notif-dropdown');
      const isHidden = dd.classList.contains('hidden');
      if (isHidden) {
        renderNotifDropdown();
        dd.classList.remove('hidden');
      } else {
        dd.classList.add('hidden');
      }
    });

    document.getElementById('banner-dismiss-btn')?.addEventListener('click', () => {
      document.getElementById('prototype-banner')?.classList.add('hidden');
    });

    document.getElementById('modal-root')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-root') closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    window.addEventListener('popstate', () => {
      navigate(window.location.hash || 'home', false);
    });

    bindGlobalSearch();

    // Initial Route
    navigate(window.location.hash || 'home', false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
