/* ==========================================================================
   ATHARVIN – LISTGUARD | Core Pages: Home, IPO Apply (Main/SME), IPO Details
   ========================================================================== */

window.Pages = window.Pages || {};

(function () {
  function statusBadge(status) {
    const map = {
      Open: 'badge-emerald',
      Upcoming: 'badge-blue',
      Closed: 'badge-slate',
      Applied: 'badge-blue',
      Allotted: 'badge-emerald',
      'Not Allotted': 'badge-slate',
      Active: 'badge-teal',
      Inactive: 'badge-slate',
      'Pending Allotment': 'badge-amber',
      'Not Insured': 'badge-slate',
      Eligible: 'badge-teal',
      Submitted: 'badge-blue',
      'Under Review': 'badge-amber',
      Approved: 'badge-emerald',
      Settled: 'badge-emerald',
      Rejected: 'badge-rose',
      'Not Eligible': 'badge-slate'
    };
    const cls = map[status] || 'badge-slate';
    return `<span class="badge ${cls}"><span class="badge-dot"></span>${status}</span>`;
  }

  window.Pages.statusBadge = statusBadge;

  /* ------------------------------------------------------------------------
     1. HOME – MAIN DASHBOARD
     ------------------------------------------------------------------------ */
  window.Pages.renderHome = function (uiState) {
    const cfg = window.DEMO_CONFIG;
    const selectedFY = uiState.histFY || 'ALL';
    const histRows = selectedFY === 'ALL'
      ? cfg.historicalIpo
      : cfg.historicalIpo.filter((r) => r.fy === selectedFY);

    const sumTotal = histRows.reduce((s, r) => s + r.total, 0);
    const sumBelow = histRows.reduce((s, r) => s + r.below, 0);
    const sumProfit = histRows.reduce((s, r) => s + r.profit, 0);
    const ct = cfg.claimTransparency;

    const kpisHtml = cfg.platformStats.map((k, idx) => {
      const dec = k.decimals || 0;
      const formatted = dec > 0
        ? k.value.toFixed(dec)
        : k.value.toLocaleString('en-IN');
      const barPct = Math.min(100, Math.max(18, Math.abs(k.value)));
      const accentGrad = k.color === 'rose'
        ? 'linear-gradient(90deg, #fb7185, #e11d48)'
        : k.color === 'amber'
          ? 'linear-gradient(90deg, #fbbf24, #d97706)'
          : k.color === 'blue'
            ? 'linear-gradient(90deg, #2563eb, #0ea5e9)'
            : 'linear-gradient(90deg, #0d9488, #10b981)';
      return `
      <div class="stat-card stat-card-v2 stat-v2-${k.color}" style="animation-delay:${idx * 70}ms;">
        <div class="stat-glow"></div>
        <div class="stat-top">
          <span class="stat-label">${k.label}</span>
          <div class="stat-icon ${k.color} stat-icon-v2">${icon(k.icon, 20)}</div>
        </div>
        <div class="stat-value stat-value-v2" data-counter="${k.value}" data-decimals="${dec}" data-prefix="${k.prefix || ''}" data-suffix="${k.suffix || ''}">${k.prefix || ''}${formatted}${k.suffix || ''}</div>
        <div class="stat-spark-track">
          <div class="stat-spark-fill" data-target-width="${barPct}%" style="width:0%; background:${accentGrad};"></div>
        </div>
        <div class="stat-meta">
          <span>${k.sub}</span>
          <span class="data-label">Demo</span>
        </div>
      </div>
    `;
    }).join('');

    const fyPills = ['ALL', ...cfg.historicalIpo.map((r) => r.fy)].map((fy) => `
      <button class="pill-btn ${selectedFY === fy ? 'active' : ''}" data-action="filter-fy" data-fy="${fy}">${fy === 'ALL' ? 'All 5 Years' : fy.replace('FY ', '')}</button>
    `).join('');

    return `
      <!-- Hero Section (Unified Animated Main Attraction) -->
      <section class="hero-card hero-card-v2 hero-card-stage">
        <div class="hero-orb hero-orb-1" aria-hidden="true"></div>
        <div class="hero-orb hero-orb-2" aria-hidden="true"></div>
        <div class="hero-grid-bg" aria-hidden="true"></div>

        <!-- Same Beloved Shield Animations — Now Highlighting the ENTIRE Hero Card -->
        <div class="hero-card-glow-layer" aria-hidden="true"></div>
        <div class="hero-card-ring card-ring-a" aria-hidden="true"></div>
        <div class="hero-card-ring card-ring-b" aria-hidden="true"></div>
        <div class="hero-card-sheen" aria-hidden="true"></div>
        <div class="hero-card-particles" aria-hidden="true">
          <span class="hp hp-1"></span>
          <span class="hp hp-2"></span>
          <span class="hp hp-3"></span>
          <span class="hp hp-4"></span>
          <span class="hp hp-5"></span>
          <span class="hp hp-6"></span>
        </div>
        <svg class="hero-card-orbit-svg" viewBox="0 0 1100 380" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
          <ellipse cx="560" cy="195" rx="490" ry="126" stroke="url(#cardOrbA)" stroke-width="2" stroke-dasharray="95 360" stroke-linecap="round" class="hero-orbit-arc"/>
          <ellipse cx="560" cy="195" rx="410" ry="96" stroke="url(#cardOrbB)" stroke-width="1.6" stroke-dasharray="60 280" stroke-linecap="round" class="hero-orbit-arc-rev"/>
          <defs>
            <linearGradient id="cardOrbA" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0"/>
              <stop offset="50%" stop-color="#d97706" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#0d9488" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="cardOrbB" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0"/>
              <stop offset="50%" stop-color="#0d9488" stop-opacity="0.62"/>
              <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
            </linearGradient>
          </defs>
        </svg>

        <div class="hero-content-v2">
          <div class="hero-eyebrow hero-eyebrow-v2">
            <span class="hero-live-dot"></span>
            ${icon('shieldCheck', 14)}
            AtharvIN Protection · GIFT City Showcase
          </div>
          <h2 class="hero-title hero-title-v2">Welcome to <span class="hero-title-accent">AtharvIN</span></h2>
          <p class="hero-subtitle">Invest in IPOs with confidence. Protect your capital with intelligent listing-loss protection — integrated directly into your IPO application journey.</p>
          <p class="hero-tagline">“${cfg.tagline}”</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg hero-cta-primary" data-nav="ipo-main">
              ${icon('layers', 17)}
              Explore IPOs
            </button>
            <button class="btn btn-secondary btn-lg hero-cta-secondary" data-nav="holdings">
              ${icon('shieldCheck', 17)}
              View My Protection
            </button>
          </div>
        </div>
        <div class="hero-visual hero-visual-v2">
          ${Charts.renderHeroIllustration()}
        </div>
      </section>

      <!-- A. Platform Statistics -->
      <section class="section-gap">
        <div class="grid-4">${kpisHtml}</div>
      </section>

      <!-- B. Historical IPO Performance + D. AtharvIN Claim Transparency (Side by Side) -->
      <section class="grid-2 section-gap" style="align-items: stretch;">
        <div class="card card-showcase" style="display:flex; flex-direction:column;">
          <div class="card-header">
            <div>
              <h3 class="card-title">Historical IPO Performance — Last 5 Years</h3>
              <p class="card-subtitle">Illustrative sample dataset only · Pending verification against exchange datasets</p>
            </div>
            <span class="data-label">${icon('info', 12)} Illustrative Data</span>
          </div>

          <div class="filter-pills" style="margin-bottom:14px;">${fyPills}</div>

          <div class="metric-strip" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
            <div class="metric-strip-item">
              <span class="metric-strip-label">Total IPOs</span>
              <span class="metric-strip-val">${sumTotal}</span>
            </div>
            <div class="metric-strip-item">
              <span class="metric-strip-label">Opened Profit</span>
              <span class="metric-strip-val text-royal">${sumProfit}</span>
            </div>
            <div class="metric-strip-item">
              <span class="metric-strip-label">Below Issue</span>
              <span class="metric-strip-val text-teal">${sumBelow}</span>
            </div>
          </div>

          <div style="margin-top:auto;">
            ${Charts.renderHistoricalComboChart(histRows)}
          </div>
        </div>

        <div class="card card-showcase card-showcase-teal" style="display:flex; flex-direction:column;">
          <div class="card-header">
            <div>
              <h3 class="card-title">AtharvIN Claim Transparency</h3>
              <p class="card-subtitle">Illustrative prototype claim metrics · No actual claims processed</p>
            </div>
            <span class="data-label">${icon('shieldCheck', 12)} Demo Metrics</span>
          </div>

          <div class="transparency-layout" style="grid-template-columns: 185px minmax(0, 1fr); gap:18px; margin-bottom: 20px;">
            <div style="display:flex; justify-content:center;">
              ${Charts.renderDonutChart(ct)}
            </div>
            <div>
              <div class="claim-breakdown-row">
                <div style="display:flex; align-items:center; gap:9px;">
                  <span class="legend-dot" style="background:#0b1f44;"></span>
                  <span class="fw-600 text-navy">Total Claims Received</span>
                </div>
                <span class="fw-800 tabular">${ct.totalReceived.toLocaleString('en-IN')}</span>
              </div>
              <div class="claim-breakdown-row">
                <div style="display:flex; align-items:center; gap:9px;">
                  <span class="legend-dot" style="background:#1d4ed8;"></span>
                  <span class="fw-600 text-navy">Claims Eligible</span>
                </div>
                <span class="fw-800 text-royal tabular">${ct.eligible.toLocaleString('en-IN')}</span>
              </div>
              <div class="claim-breakdown-row">
                <div style="display:flex; align-items:center; gap:9px;">
                  <span class="legend-dot" style="background:#0d9488;"></span>
                  <span class="fw-600 text-navy">Claims Approved (Demo)</span>
                </div>
                <span class="fw-800 text-teal tabular">${ct.approved.toLocaleString('en-IN')}</span>
              </div>
              <div class="claim-breakdown-row">
                <div style="display:flex; align-items:center; gap:9px;">
                  <span class="legend-dot" style="background:#e11d48;"></span>
                  <span class="fw-600 text-navy">Claims Rejected (with reasons)</span>
                </div>
                <span class="fw-800 text-rose tabular">${ct.rejected.toLocaleString('en-IN')}</span>
              </div>
              <div class="claim-breakdown-row">
                <div style="display:flex; align-items:center; gap:9px;">
                  <span class="legend-dot" style="background:#2563eb;"></span>
                  <span class="fw-600 text-navy">Currently Processing</span>
                </div>
                <span class="fw-800 text-royal tabular">${ct.processing.toLocaleString('en-IN')}</span>
              </div>

              <div class="rejection-note" style="margin-top:8px; margin-bottom:6px;">
                <strong>Top Rejection Reasons (Illustrative):</strong>
                <div style="display:grid; grid-template-columns:1fr; gap:3px; margin-top:5px;">
                  ${ct.rejectionReasons.map((x) => `<span>• ${x.reason} (<strong>${x.count}</strong>)</span>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="transparency-tagline" style="margin-top:auto; position:relative;">
            ${icon('badgeCheck', 18, 'text-teal')}
            <span>“${cfg.claimTagline}”</span>
          </div>
        </div>
      </section>
    `;
  };

  /* ------------------------------------------------------------------------
     2. IPO APPLY (MAIN IPO & SME IPO)
     ------------------------------------------------------------------------ */
  window.Pages.renderIpoList = function (category, uiState) {
    const isSme = category === 'SME';
    const filterStatus = uiState.ipoStatusFilter || 'All';
    const searchQ = (uiState.ipoSearch || '').trim().toLowerCase();
    const sortBy = uiState.ipoSort || 'status';

    let items = window.DEMO_IPOS.filter((i) => i.category === category);
    if (filterStatus !== 'All') {
      items = items.filter((i) => i.status === filterStatus);
    }
    if (searchQ) {
      items = items.filter((i) =>
        i.name.toLowerCase().includes(searchQ) ||
        i.sector.toLowerCase().includes(searchQ)
      );
    }

    const order = { Open: 0, Upcoming: 1, Closed: 2 };
    if (sortBy === 'status') items.sort((a, b) => order[a.status] - order[b.status]);
    else if (sortBy === 'min-asc') items.sort((a, b) => Store.calcMinInvestment(a) - Store.calcMinInvestment(b));
    else if (sortBy === 'min-desc') items.sort((a, b) => Store.calcMinInvestment(b) - Store.calcMinInvestment(a));

    const cardsHtml = items.length ? items.map((ipo) => {
      const minInv = Store.calcMinInvestment(ipo);
      return `
        <article class="ipo-card ${isSme ? 'sme-card' : 'main-card'}">
          <div class="ipo-card-head">
            <div style="display:flex; gap:12px; align-items:center; min-width:0;">
              <div class="ipo-logo" style="background:${ipo.color};">${ipo.short}</div>
              <div style="min-width:0;">
                <div class="ipo-title">${ipo.name}</div>
                <div class="ipo-sector">${ipo.sector}</div>
              </div>
            </div>
            ${statusBadge(ipo.status)}
          </div>

          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="badge ${isSme ? 'badge-sme' : 'badge-main'}">${isSme ? 'SME IPO · ' + ipo.exchange : 'MAINBOARD · ' + ipo.exchange}</span>
            <span class="data-label">Fictional Demo</span>
          </div>

          <div class="ipo-meta-grid">
            <div class="ipo-meta-item">
              <span class="ipo-meta-label">Price Band</span>
              <span class="ipo-meta-val">₹${ipo.priceLow} – ₹${ipo.priceHigh}</span>
            </div>
            <div class="ipo-meta-item">
              <span class="ipo-meta-label">Lot Size</span>
              <span class="ipo-meta-val">${ipo.lotSize.toLocaleString('en-IN')} Shares</span>
            </div>
            <div class="ipo-meta-item">
              <span class="ipo-meta-label">Min Investment</span>
              <span class="ipo-meta-val text-royal">${Store.formatINR(minInv)}</span>
            </div>
            <div class="ipo-meta-item">
              <span class="ipo-meta-label">Issue Size</span>
              <span class="ipo-meta-val">${ipo.issueSize}</span>
            </div>
          </div>

          <div class="ipo-dates-row">
            <span><strong>Dates:</strong> ${ipo.openDate} – ${ipo.closeDate}</span>
            <span><strong>Listing:</strong> ${ipo.listingDate}</span>
          </div>

          <div class="ipo-card-foot">
            <span class="insurance-pill">
              ${icon('shieldCheck', 13)}
              ${ipo.insuranceAvailable ? 'AtharvIN Ready' : 'Not Available'}
            </span>
            <button class="btn btn-primary btn-sm" data-nav="ipo-detail/${ipo.id}">
              View Details ${icon('arrowRight', 14)}
            </button>
          </div>
        </article>
      `;
    }).join('') : `
      <div class="card empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">${icon('search', 24)}</div>
        <h3>No matching IPOs found</h3>
        <p style="margin-top:6px;">Try clearing your search term or switching the status filter.</p>
      </div>
    `;

    return `
      <div class="page-hero-bar">
        <div>
          <h2>${isSme ? 'SME IPO Offerings' : 'Mainboard IPO Offerings'}</h2>
          <p>${isSme
            ? 'Explore fictional Small & Medium Enterprise IPOs with higher illustrative ticket sizes (~₹2L–₹2.5L), dynamically calculated from lot size × upper price band.'
            : 'Explore fictional Mainboard IPOs with illustrative retail minimum investments around ₹15,000, dynamically calculated from each issue’s price band and lot size.'
          }</p>
        </div>
        <div class="filter-pills">
          <button class="pill-btn ${!isSme ? 'active' : ''}" data-nav="ipo-main">Mainboard IPO (${window.DEMO_IPOS.filter((i) => i.category === 'MAIN').length})</button>
          <button class="pill-btn ${isSme ? 'active' : ''}" data-nav="ipo-sme">SME IPO (${window.DEMO_IPOS.filter((i) => i.category === 'SME').length})</button>
        </div>
      </div>

      <div class="category-banner ${isSme ? 'sme' : 'main'}">
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="stat-icon ${isSme ? 'amber' : 'blue'}">${icon(isSme ? 'zap' : 'building', 20)}</div>
          <div>
            <div class="fw-700 text-navy">${isSme ? 'AtharvIN SME Tier (Demo Rate: 1.5%)' : 'AtharvIN Mainboard Tier (Demo Rate: 0.75%)'}</div>
            <div style="font-size:12.5px;" class="muted">${isSme
              ? 'SME protection concept: 1.5% of total application amount.'
              : 'Mainboard protection concept: 0.75% of total application amount.'
            }</div>
          </div>
        </div>
        <span class="badge ${isSme ? 'badge-sme' : 'badge-main'}">Same Application &amp; Insurance Workflow</span>
      </div>

      <div class="toolbar-card">
        <div class="filter-pills">
          ${['All', 'Open', 'Upcoming', 'Closed'].map((st) => `
            <button class="pill-btn ${filterStatus === st ? 'active' : ''}" data-action="ipo-filter-status" data-status="${st}">${st}</button>
          `).join('')}
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <div class="toolbar-search">
            <span class="search-icon-slot">${icon('search', 15)}</span>
            <input type="text" id="ipo-search-input" placeholder="Search company or sector..." value="${uiState.ipoSearch || ''}" />
          </div>
          <select id="ipo-sort-select" class="form-select" style="width:170px; height:36px;">
            <option value="status" ${sortBy === 'status' ? 'selected' : ''}>Sort: Status</option>
            <option value="min-asc" ${sortBy === 'min-asc' ? 'selected' : ''}>Min Inv: Low → High</option>
            <option value="min-desc" ${sortBy === 'min-desc' ? 'selected' : ''}>Min Inv: High → Low</option>
          </select>
        </div>
      </div>

      <div class="ipo-grid">${cardsHtml}</div>
    `;
  };

  /* ------------------------------------------------------------------------
     3. IPO DETAILS & APPLICATION JOURNEY + LISTGUARD ADD-ON
     ------------------------------------------------------------------------ */
  window.Pages.renderIpoDetail = function (ipoId, uiState) {
    const ipo = Store.getIpo(ipoId) || window.DEMO_IPOS[0];
    const state = Store.getState();
    const isSme = ipo.category === 'SME';
    const minInv = Store.calcMinInvestment(ipo);

    const form = uiState.appForm && uiState.appForm.ipoId === ipo.id
      ? uiState.appForm
      : {
          ipoId: ipo.id,
          investorName: state.user.name,
          pan: state.user.panMasked,
          demat: state.user.demat,
          lots: 1,
          insured: false,
          termsAccepted: false,
          activeTab: 'overview'
        };
    uiState.appForm = form;

    const totals = Store.calcApplicationTotals(ipo, form.lots);
    const policy = window.DEMO_CONFIG.policy;

    return `
      <button class="back-link" data-nav="${isSme ? 'ipo-sme' : 'ipo-main'}">
        ${icon('arrowLeft', 15)} Back to ${isSme ? 'SME IPOs' : 'Mainboard IPOs'}
      </button>

      <div class="grid-detail">
        <!-- Left Column: Company Info, Details & Process Timeline -->
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="card">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap;">
              <div style="display:flex; gap:14px; align-items:center;">
                <div class="ipo-logo" style="width:54px; height:54px; font-size:18px; background:${ipo.color};">${ipo.short}</div>
                <div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <h2 style="font-size:21px; font-weight:800;">${ipo.name}</h2>
                    ${statusBadge(ipo.status)}
                  </div>
                  <div style="font-size:13px; margin-top:4px;" class="muted">${ipo.sector} · ${ipo.exchange} · Subscription: <strong>${ipo.subscription}</strong></div>
                </div>
              </div>
              <span class="badge ${isSme ? 'badge-sme' : 'badge-main'}">${isSme ? 'SME Board' : 'Mainboard'}</span>
            </div>

            <div class="grid-4" style="gap:10px; margin-top:18px;">
              <div class="lg-mini-box">
                <div class="ipo-meta-label">Price Band</div>
                <div class="fw-800 text-navy tabular" style="font-size:15px;">₹${ipo.priceLow}–₹${ipo.priceHigh}</div>
              </div>
              <div class="lg-mini-box">
                <div class="ipo-meta-label">Lot Size</div>
                <div class="fw-800 text-navy tabular" style="font-size:15px;">${ipo.lotSize.toLocaleString('en-IN')} Shares</div>
              </div>
              <div class="lg-mini-box" style="background:var(--bg-ice-soft);">
                <div class="ipo-meta-label">Min Application</div>
                <div class="fw-800 text-royal tabular" style="font-size:15px;">${Store.formatINR(minInv)}</div>
              </div>
              <div class="lg-mini-box">
                <div class="ipo-meta-label">Issue Size</div>
                <div class="fw-800 text-navy tabular" style="font-size:15px;">${ipo.issueSize}</div>
              </div>
            </div>

            <div class="tab-bar" style="margin-top:20px;">
              <button class="tab-btn ${form.activeTab === 'overview' ? 'active' : ''}" data-action="ipo-tab" data-tab="overview">Overview &amp; Highlights</button>
              <button class="tab-btn ${form.activeTab === 'dates' ? 'active' : ''}" data-action="ipo-tab" data-tab="dates">Issue Dates &amp; Financials</button>
              <button class="tab-btn ${form.activeTab === 'risks' ? 'active' : ''}" data-action="ipo-tab" data-tab="risks">Risk Information</button>
            </div>

            ${form.activeTab === 'overview' ? `
              <div>
                <p style="color:var(--slate-600); line-height:1.65; margin-bottom:14px;">${ipo.overview}</p>
                <h4 style="font-size:13.5px; margin-bottom:8px;">Illustrative Highlights</h4>
                <ul class="exclusion-list" style="color:var(--slate-700); font-size:13px;">
                  ${ipo.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            ${form.activeTab === 'dates' ? `
              <div>
                <div class="grid-4" style="gap:10px; margin-bottom:16px;">
                  <div class="lg-mini-box"><div class="ipo-meta-label">Open Date</div><div class="fw-700">${ipo.openDate}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">Close Date</div><div class="fw-700">${ipo.closeDate}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">Allotment</div><div class="fw-700">${ipo.allotmentDate}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">Listing Date</div><div class="fw-700">${ipo.listingDate}</div></div>
                </div>
                <h4 style="font-size:13.5px; margin-bottom:8px;">Financial Snapshot (Demo Data)</h4>
                <div class="grid-4" style="gap:10px;">
                  <div class="lg-mini-box"><div class="ipo-meta-label">Revenue FY26</div><div class="fw-800 text-navy">${ipo.financials.revenueFY26}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">PAT FY26</div><div class="fw-800 text-teal">${ipo.financials.patFY26}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">ROE</div><div class="fw-800 text-royal">${ipo.financials.roe}</div></div>
                  <div class="lg-mini-box"><div class="ipo-meta-label">P/E Multiple</div><div class="fw-800 text-navy">${ipo.peRatio}</div></div>
                </div>
              </div>
            ` : ''}

            ${form.activeTab === 'risks' ? `
              <div style="padding:14px; border-radius:12px; background:var(--bg-amber-soft); border:1px solid #fde68a;">
                <div style="display:flex; align-items:center; gap:8px; font-weight:700; color:var(--amber-700); margin-bottom:8px;">
                  ${icon('alertTriangle', 17)} Key Illustrative Risk Factors
                </div>
                <ul class="exclusion-list" style="color:var(--slate-700); font-size:13px;">
                  ${ipo.risks.map((r) => `<li>${r}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Right Column: Sticky Interactive Application Form + AtharvIN Add-On -->
        <div class="card" style="position:sticky; top:88px;">
          <div class="card-header" style="margin-bottom:14px;">
            <div>
              <h3 class="card-title">Apply for IPO</h3>
              <p class="card-subtitle">Simulated application · No real funds debited</p>
            </div>
            <span class="badge badge-blue">Upper Cut-off: ₹${ipo.priceHigh}</span>
          </div>

          <form id="ipo-app-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="app-investor-name">Investor Name</label>
              <input class="form-input" id="app-investor-name" type="text" value="${form.investorName}" placeholder="Full name as per Demat" required />
            </div>
            <div class="grid-2" style="gap:12px;">
              <div class="form-group">
                <label class="form-label" for="app-pan">PAN Number <span class="muted" style="font-weight:500;">(Masked Demo)</span></label>
                <input class="form-input" id="app-pan" type="text" value="${form.pan}" placeholder="ABCP****4F" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="app-demat">Demat Account <span class="muted" style="font-weight:500;">(Demo)</span></label>
                <input class="form-input" id="app-demat" type="text" value="${form.demat}" placeholder="IN300214-••••-8821" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Number of Lots <span class="muted" style="font-weight:500;">(1 Lot = ${ipo.lotSize.toLocaleString('en-IN')} shares)</span></label>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div class="lots-stepper">
                  <button type="button" data-action="lots-dec" aria-label="Decrease lots">−</button>
                  <input type="number" id="app-lots-input" min="1" max="13" value="${totals.lots}" />
                  <button type="button" data-action="lots-inc" aria-label="Increase lots">+</button>
                </div>
                <span class="fw-600 muted tabular" id="app-shares-label">${totals.shares.toLocaleString('en-IN')} total shares</span>
              </div>
            </div>

            <div class="calc-summary-box">
              <div class="calc-row">
                <span>Cut-off Price per Share</span>
                <span class="fw-700 tabular">₹${ipo.priceHigh}</span>
              </div>
              <div class="calc-row">
                <span>Total Shares</span>
                <span class="fw-700 tabular" id="calc-shares">${totals.shares.toLocaleString('en-IN')}</span>
              </div>
              <div class="calc-row total">
                <span>IPO Application Amount</span>
                <span class="text-royal tabular" id="calc-app-amount">${Store.formatINR(totals.appAmount)}</span>
              </div>
            </div>

            <!-- STAR FEATURE: LISTGUARD INSURANCE ADD-ON -->
            <div class="listguard-card ${form.insured ? 'enabled' : ''}" id="listguard-addon-card">
              <div class="listguard-header">
                <div style="display:flex; gap:11px; align-items:flex-start;">
                  <div class="listguard-badge-icon">${icon('shieldCheck', 20)}</div>
                  <div>
                    <h4 style="font-size:14.5px; font-weight:800; color:var(--navy-900);">Protect Your IPO Investment with AtharvIN</h4>
                    <p style="font-size:12px; color:var(--slate-600); margin-top:2px;">Get optional protection against eligible IPO listing-day losses.</p>
                  </div>
                </div>
                <label class="switch" title="Enable AtharvIN Insurance">
                  <input type="checkbox" id="listguard-toggle" ${form.insured ? 'checked' : ''} />
                  <span class="switch-slider"></span>
                </label>
              </div>

              <div class="listguard-stats" style="grid-template-columns: 1fr;">
                <div class="lg-mini-box" style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <div>
                    <div class="ipo-meta-label">Illustrative Premium</div>
                    <div style="font-size:11px;" class="muted">${totals.ratePct}% of total application amount</div>
                  </div>
                  <div class="fw-800 text-teal tabular" style="font-size:19px;" id="lg-premium-val">${Store.formatINR(totals.premium)}</div>
                </div>
              </div>

              <div id="listguard-expanded" class="listguard-details ${form.insured ? '' : 'hidden'}">
                <div style="font-size:12px; color:var(--navy-800); line-height:1.55;">
                  <strong>Terms &amp; Conditions (Demo Concept):</strong>
                  <ol class="exclusion-list" style="list-style:decimal; padding-left:18px; margin-top:6px; gap:5px; color:var(--slate-700);">
                    ${policy.termsConditions.map((t) => `<li>${t}</li>`).join('')}
                  </ol>
                </div>

                <div class="separate-premium-note">
                  <strong>Itemized Separately (Not bundled with ASBA bid):</strong><br/>
                  IPO Bid Amount: <strong id="sep-ipo-amt" class="tabular">${Store.formatINR(totals.appAmount)}</strong> &nbsp;|&nbsp;
                  Demo Premium: <strong id="sep-prem-amt" class="text-teal tabular">${Store.formatINR(totals.premium)}</strong>
                </div>

                <label class="terms-check" for="listguard-terms-checkbox">
                  <input type="checkbox" id="listguard-terms-checkbox" ${form.termsAccepted ? 'checked' : ''} />
                  <span>I have read and agree to the AtharvIN Insurance Terms &amp; Conditions.</span>
                </label>
                <div id="terms-error" class="form-error hidden" style="margin-top:6px;">Please accept the AtharvIN Terms &amp; Conditions to proceed with protected application.</div>
              </div>
            </div>

            <div id="form-error-msg" class="form-error hidden" style="margin-bottom:10px;"></div>

            <div class="apply-btn-stack">
              <button type="button" id="btn-apply-insured" class="btn btn-teal btn-lg btn-block" ${form.insured && !form.termsAccepted ? 'disabled' : ''}>
                ${icon('shieldCheck', 18)}
                Apply with AtharvIN Protection
              </button>
              <button type="button" id="btn-apply-plain" class="btn btn-secondary btn-block">
                Apply Without Insurance
              </button>
            </div>
            <p style="font-size:11px; text-align:center; margin-top:10px;" class="muted">
              Simulated prototype only — does not constitute an actual insurance quotation or guarantee of reimbursement.
            </p>
          </form>
        </div>
      </div>
    `;
  };
})();
