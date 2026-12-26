/* ==========================================================================
   ATHARVIN – LISTGUARD | Account Pages: Holdings, Claims & Settings
   Includes Allotment Verification Simulator, Listing-Day Price Simulator,
   and Animated Claim Processing Timeline.
   ========================================================================== */

window.Pages = window.Pages || {};

(function () {
  const statusBadge = (...args) => window.Pages.statusBadge(...args);

  /* ------------------------------------------------------------------------
     4. HOLDINGS DASHBOARD
     ------------------------------------------------------------------------ */
  window.Pages.renderHoldings = function (uiState) {
    const state = Store.getState();
    const sum = Store.getHoldingsSummary();
    const filter = uiState.holdingsFilter || 'All';

    let rows = state.holdings;
    if (filter === 'Allotted') rows = rows.filter((h) => h.allotmentStatus === 'Allotted');
    else if (filter === 'Not Allotted') rows = rows.filter((h) => h.allotmentStatus === 'Not Allotted');
    else if (filter === 'Applied') rows = rows.filter((h) => h.allotmentStatus === 'Applied');
    else if (filter === 'Protected') rows = rows.filter((h) => h.insured);

    const tableRows = rows.length ? rows.map((h) => {
      const pct = h.listingPrice != null
        ? (((h.listingPrice - h.issuePrice) / h.issuePrice) * 100).toFixed(1)
        : null;
      return `
        <tr>
          <td>
            <div class="table-company">
              <div class="ipo-logo ipo-logo-sm" style="background:${h.color};">${h.short}</div>
              <div>
                <div class="fw-700 text-navy">${h.ipoName}</div>
                <div style="font-size:11.5px;" class="muted">${h.category === 'SME' ? 'SME IPO' : 'Mainboard'} · ${h.id}</div>
              </div>
            </div>
          </td>
          <td class="tabular">${h.appliedDate}</td>
          <td class="tabular fw-600">${h.lots} <span class="muted">(${(h.lots * h.lotSize).toLocaleString('en-IN')} Shares)</span></td>
          <td>${statusBadge(h.allotmentStatus)}</td>
          <td class="tabular fw-600">₹${h.issuePrice}</td>
          <td class="tabular">
            ${h.listingPrice != null
              ? `<span class="fw-700 ${Number(pct) >= 0 ? 'text-emerald' : 'text-rose'}">₹${h.listingPrice} (${Number(pct) >= 0 ? '+' : ''}${pct}%)</span>`
              : '<span class="muted">Pending</span>'}
          </td>
          <td>
            ${h.insured
              ? (h.insuranceStatus === 'Active'
                  ? statusBadge('Active').replace('Active', 'Protection Active')
                  : h.insuranceStatus === 'Inactive'
                    ? statusBadge('Inactive').replace('Inactive', 'Protection Inactive')
                    : statusBadge(h.insuranceStatus))
              : statusBadge('Not Insured')}
          </td>
          <td class="text-right">
            <button class="btn btn-secondary btn-sm" data-nav="holding-detail/${h.id}">View Details</button>
          </td>
        </tr>
      `;
    }).join('') : `
      <tr><td colspan="8"><div class="empty-state"><p>No holdings match this filter.</p></div></td></tr>
    `;

    return `
      <div class="page-hero-bar">
        <div>
          <h2>Investment Holdings &amp; Protection</h2>
          <p>Track all simulated IPO applications, verify allotment outcomes, and simulate listing-day prices to see AtharvIN react live.</p>
        </div>
        <button class="btn btn-primary" data-nav="ipo-main">${icon('layers', 16)} Apply New IPO</button>
      </div>

      <section class="grid-5" style="margin-bottom:20px;">
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Total Applications</span><div class="stat-icon blue">${icon('briefcase', 18)}</div></div>
          <div class="stat-value stat-value-sm">${sum.total}</div>
          <div class="stat-meta"><span>Main &amp; SME</span><span class="data-label">Demo</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Shares Allotted</span><div class="stat-icon emerald">${icon('checkCircle', 18)}</div></div>
          <div class="stat-value stat-value-sm text-emerald">${sum.allotted}</div>
          <div class="stat-meta"><span>Active holdings</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Not Allotted</span><div class="stat-icon navy">${icon('xCircle', 18)}</div></div>
          <div class="stat-value stat-value-sm">${sum.notAllotted}</div>
          <div class="stat-meta"><span>Coverage inactive</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Total Investment</span><div class="stat-icon blue">${icon('wallet', 18)}</div></div>
          <div class="stat-value stat-value-sm">${Store.formatINR(sum.totalInvestment)}</div>
          <div class="stat-meta"><span>Applied value</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">AtharvIN Protected</span><div class="stat-icon teal">${icon('shieldCheck', 18)}</div></div>
          <div class="stat-value stat-value-sm text-teal">${sum.protectedCount}</div>
          <div class="stat-meta"><span>With opt-in add-on</span></div>
        </div>
      </section>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Your IPO Applications</h3>
            <p class="card-subtitle">Click any holding to run simulated allotment verification or listing-day price movement</p>
          </div>
          <div class="filter-pills">
            ${['All', 'Applied', 'Allotted', 'Not Allotted', 'Protected'].map((f) => `
              <button class="pill-btn ${filter === f ? 'active' : ''}" data-action="holdings-filter" data-filter="${f}">${f}</button>
            `).join('')}
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>IPO Company</th>
                <th>Applied Date</th>
                <th>Lots Applied</th>
                <th>Allotment Status</th>
                <th>Issue Price</th>
                <th>Listing Price</th>
                <th>Insurance Status</th>
                <th class="text-right">Action</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     5. HOLDING DETAILS + ALLOTMENT & LISTING-DAY SIMULATOR
     ------------------------------------------------------------------------ */
  window.Pages.renderHoldingDetail = function (holdingId) {
    const h = Store.getHolding(holdingId) || Store.getState().holdings[0];
    if (!h) {
      return `<div class="card empty-state"><h3>Holding not found</h3><button class="btn btn-primary" data-nav="holdings">Back to Holdings</button></div>`;
    }

    const assess = Store.assessClaimEligibility(h);
    const defaultSimPrice = h.listingPrice != null ? h.listingPrice : Math.round(h.issuePrice * 0.88);
    const minSim = Math.round(h.issuePrice * 0.65);
    const maxSim = Math.round(h.issuePrice * 1.45);

    const timelineSteps = [
      { title: 'IPO Application Submitted', desc: `${h.appliedDate} · ${h.lots} lot(s) (${Store.formatINR(h.investmentAmount)})`, state: 'done' },
      { title: 'AtharvIN Election', desc: h.insured ? `Opted in · Demo premium ${Store.formatINR(h.premiumPaid)} (separate)` : 'Applied without insurance', state: h.insured ? 'done' : '' },
      {
        title: 'Allotment Verification',
        desc: h.allotmentStatus === 'Applied'
          ? 'Pending registrar verification — use simulator below.'
          : h.allotmentStatus === 'Allotted'
            ? `Allotted ${h.sharesAllotted.toLocaleString('en-IN')} shares.`
            : 'Shares Not Allotted — coverage remains Inactive.',
        state: h.allotmentStatus === 'Applied' ? 'active' : h.allotmentStatus === 'Allotted' ? 'done' : 'rejected'
      },
      {
        title: 'Listing-Day Close & Assessment',
        desc: h.listingPrice != null
          ? `Closed at ₹${h.listingPrice} vs ₹${h.issuePrice} issue price.`
          : 'Awaiting official listing-day close price.',
        state: h.allotmentStatus === 'Not Allotted' ? '' : h.listingPrice != null ? 'done' : h.allotmentStatus === 'Allotted' ? 'active' : ''
      },
      {
        title: 'Claim Status',
        desc: h.claimStatus ? `Current status: ${h.claimStatus}` : 'No claim required/initiated.',
        state: h.claimStatus === 'Settled' || h.claimStatus === 'Approved' ? 'done' : h.claimStatus === 'Eligible' || h.claimStatus === 'Submitted' || h.claimStatus === 'Under Review' ? 'active' : h.claimStatus === 'Rejected' ? 'rejected' : ''
      }
    ];

    return `
      <button class="back-link" data-nav="holdings">${icon('arrowLeft', 15)} Back to Holdings</button>

      <div class="grid-detail">
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="card">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <div style="display:flex; gap:12px; align-items:center;">
                <div class="ipo-logo" style="width:52px; height:52px; font-size:17px; background:${h.color};">${h.short}</div>
                <div>
                  <h2 style="font-size:20px; font-weight:800;">${h.ipoName}</h2>
                  <div class="muted" style="font-size:12.5px; margin-top:3px;">Ref: ${h.id} · ${h.category === 'SME' ? 'SME IPO' : 'Mainboard IPO'} · Applied ${h.appliedDate}</div>
                </div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                ${statusBadge(h.allotmentStatus)}
                ${h.insured
                  ? (h.insuranceStatus === 'Active' ? '<span class="badge badge-teal"><span class="badge-dot"></span>Protection Active</span>' : h.insuranceStatus === 'Inactive' ? '<span class="badge badge-slate"><span class="badge-dot"></span>Protection Inactive</span>' : statusBadge(h.insuranceStatus))
                  : statusBadge('Not Insured')}
              </div>
            </div>

            <div class="grid-3" style="gap:10px; margin-top:18px;">
              <div class="lg-mini-box"><div class="ipo-meta-label">Lots / Shares</div><div class="fw-800 tabular">${h.lots} / ${(h.lots * h.lotSize).toLocaleString('en-IN')} Shares</div></div>
              <div class="lg-mini-box"><div class="ipo-meta-label">Issue Price</div><div class="fw-800 tabular">₹${h.issuePrice}</div></div>
              <div class="lg-mini-box" style="background:var(--bg-ice-soft);"><div class="ipo-meta-label">Total Applied</div><div class="fw-800 text-royal tabular">${Store.formatINR(h.investmentAmount)}</div></div>
            </div>
          </div>

          <!-- Interactive Allotment Verification Simulator (Step 9) -->
          <div class="card">
            <div class="card-header" style="margin-bottom:12px;">
              <div>
                <h3 class="card-title">Step 1: Simulated Allotment Verification</h3>
                <p class="card-subtitle">Demonstrate both registrar outcomes to investors live</p>
              </div>
              <span class="data-label">${icon('zap', 12)} Interactive Simulator</span>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:14px; border-radius:12px; background:var(--bg-subtle); border:1px solid var(--slate-200);">
              <div>
                <div class="fw-700 text-navy">Current Status: ${h.allotmentStatus}</div>
                <div style="font-size:12px;" class="muted">${h.claimReason || 'Run verification to update protection activation status.'}</div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-teal btn-sm" data-action="sim-allotment" data-id="${h.id}" data-allotted="true">
                  ${icon('checkCircle', 15)} Simulate Allotted
                </button>
                <button class="btn btn-secondary btn-sm" data-action="sim-allotment" data-id="${h.id}" data-allotted="false">
                  ${icon('xCircle', 15)} Simulate Not Allotted
                </button>
              </div>
            </div>
          </div>

          <!-- Interactive Listing-Day Price Movement Simulator (Step 11) -->
          <div class="card">
            <div class="card-header" style="margin-bottom:12px;">
              <div>
                <h3 class="card-title">Step 2: Listing-Day Closing Price Simulator</h3>
                <p class="card-subtitle">Move the slider to test gains, flat listing, or listing-day losses</p>
              </div>
              <span class="data-label">${icon('trendingUp', 12)} Live Evaluation</span>
            </div>

            ${h.allotmentStatus !== 'Allotted' ? `
              <div style="padding:16px; border-radius:12px; background:var(--bg-amber-soft); border:1px solid #fde68a; font-size:13px; color:var(--amber-700);">
                <strong>Allotment required:</strong> Listing-day price simulation activates once shares are <strong>Allotted</strong>. Click <em>Simulate Allotted</em> above to unlock.
              </div>
            ` : `
              <div class="sim-panel">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                  <div>
                    <div style="font-size:11.5px; font-weight:700;" class="muted">Simulated Listing-Day Close</div>
                    <div class="fw-800 text-navy tabular" style="font-size:26px;" id="sim-price-readout">₹${defaultSimPrice}</div>
                  </div>
                  <div class="filter-pills">
                    <button class="pill-btn" data-action="sim-preset" data-id="${h.id}" data-price="${Math.round(h.issuePrice * 1.24)}">+24% Gain</button>
                    <button class="pill-btn" data-action="sim-preset" data-id="${h.id}" data-price="${h.issuePrice}">Flat (0%)</button>
                    <button class="pill-btn" data-action="sim-preset" data-id="${h.id}" data-price="${Math.round(h.issuePrice * 0.88)}">−12% Loss</button>
                    <button class="pill-btn" data-action="sim-preset" data-id="${h.id}" data-price="${Math.round(h.issuePrice * 0.72)}">−28% Drop</button>
                  </div>
                </div>

                <input type="range" id="sim-price-slider" class="sim-slider" min="${minSim}" max="${maxSim}" value="${defaultSimPrice}" data-id="${h.id}" />
                <div style="display:flex; justify-content:space-between; font-size:11px;" class="muted tabular">
                  <span>₹${minSim} (−35%)</span>
                  <span>Issue Price: <strong>₹${h.issuePrice}</strong></span>
                  <span>₹${maxSim} (+45%)</span>
                </div>

                <div style="display:flex; justify-content:flex-end; margin-top:12px;">
                  <button class="btn btn-primary btn-sm" data-action="apply-sim-price" data-id="${h.id}">
                    Apply Listing Close &amp; Re-Evaluate Claim ${icon('arrowRight', 14)}
                  </button>
                </div>

                <div class="sim-outcome-box">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
                    <span class="fw-700 text-navy">Eligibility Assessment</span>
                    ${statusBadge(assess.eligible ? 'Eligible' : assess.category === 'LISTED_GAIN' ? 'Not Eligible' : assess.category === 'WITHIN_THRESHOLD' ? 'Rejected' : assess.category === 'AWAITING_LISTING' ? 'Active' : assess.category === 'NOT_INSURED' ? 'Not Insured' : 'Pending Allotment')}
                  </div>
                  <p style="font-size:12.5px; color:var(--slate-600); line-height:1.55;">${assess.explanation}</p>
                  ${assess.eligible ? `
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:12px; padding-top:10px; border-top:1px solid var(--slate-100);">
                      <div>
                        <span style="font-size:11px;" class="muted fw-600">Illustrative Eligible Claim</span>
                        <div class="fw-800 text-teal tabular" style="font-size:20px;">${Store.formatINR(assess.eligibleReimbursement)}</div>
                      </div>
                      <button class="btn btn-teal btn-sm" data-nav="claim-detail/${h.id}">Open in Insurance Claims ${icon('arrowRight', 14)}</button>
                    </div>
                  ` : ''}
                </div>
              </div>
            `}
          </div>
        </div>

        <!-- Right Column: Journey Timeline -->
        <div class="card">
          <div class="card-header" style="margin-bottom:16px;">
            <div>
              <h3 class="card-title">Application Journey</h3>
              <p class="card-subtitle">Live status of your IPO &amp; AtharvIN policy</p>
            </div>
          </div>
          <div class="timeline">
            ${timelineSteps.map((s) => `
              <div class="timeline-step ${s.state}">
                <div class="timeline-dot">${s.state === 'done' ? icon('check', 13) : s.state === 'rejected' ? icon('x', 13) : '•'}</div>
                <div class="timeline-body">
                  <div class="timeline-title">${s.title}</div>
                  <div class="timeline-desc">${s.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
          ${h.termsAcceptedAt ? `
            <div style="margin-top:18px; padding:11px 13px; border-radius:10px; background:var(--bg-teal-soft); border:1px solid var(--teal-100); font-size:12px; color:var(--teal-700);">
              <strong>AtharvIN Terms Consent Logged:</strong><br/>${h.termsAcceptedAt}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     6. INSURANCE CLAIMS DASHBOARD
     ------------------------------------------------------------------------ */
  window.Pages.renderClaims = function () {
    const cs = Store.getClaimsSummary();

    const cards = cs.items.map((h) => {
      const a = Store.assessClaimEligibility(h);
      const outcomeBadge = h.claimStatus || (a.eligible ? 'Eligible' : a.category === 'NOT_ALLOTTED' ? 'Inactive' : 'Not Eligible');
      return `
        <article class="claim-item-card">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div style="display:flex; gap:12px; align-items:center;">
              <div class="ipo-logo" style="background:${h.color};">${h.short}</div>
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <h4 style="font-size:16px; font-weight:700;">${h.ipoName}</h4>
                  <span class="badge ${h.category === 'SME' ? 'badge-sme' : 'badge-main'}">${h.category}</span>
                </div>
                <div style="font-size:12px; margin-top:3px;" class="muted">${h.claimRef ? `Claim Ref: <strong>${h.claimRef}</strong> · ` : ''}Allotment: <strong>${h.allotmentStatus}</strong> · Policy: <strong>${h.insuranceStatus}</strong></div>
              </div>
            </div>
            ${statusBadge(outcomeBadge)}
          </div>

          <div class="claim-metrics-row" style="grid-template-columns: repeat(4, minmax(0, 1fr));">
            <div><div class="ipo-meta-label">Issue Price</div><div class="fw-700 tabular">₹${h.issuePrice}</div></div>
            <div><div class="ipo-meta-label">Listing Close</div><div class="fw-700 tabular ${h.listingPrice != null && h.listingPrice < h.issuePrice ? 'text-rose' : h.listingPrice != null ? 'text-emerald' : ''}">${h.listingPrice != null ? '₹' + h.listingPrice : 'Pending'}</div></div>
            <div><div class="ipo-meta-label">Gross Loss</div><div class="fw-700 tabular">${a.grossLoss > 0 ? Store.formatINR(a.grossLoss) : '₹0'}</div></div>
            <div><div class="ipo-meta-label">Est. Claim Amount</div><div class="fw-800 text-teal tabular">${a.eligible ? Store.formatINR(a.eligibleReimbursement) : '₹0'}</div></div>
          </div>

          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <p style="font-size:12.5px; color:var(--slate-600); flex:1; min-width:220px;">${h.claimReason || a.explanation}</p>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-secondary btn-sm" data-nav="holding-detail/${h.id}">Simulate Price</button>
              <button class="btn btn-primary btn-sm" data-nav="claim-detail/${h.id}">
                ${h.claimStatus === 'Eligible' ? 'Review & Submit Claim' : 'View Assessment'} ${icon('arrowRight', 14)}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="page-hero-bar">
        <div>
          <h2>Insurance Claims Center</h2>
          <p>Transparent AtharvIN eligibility assessment vs simulated insurer review &amp; settlement workflow.</p>
        </div>
        <span class="data-label">${icon('info', 12)} Simulated Claims — Demo Data Only</span>
      </div>

      <section class="grid-5" style="margin-bottom:20px;">
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Total Insured IPOs</span><div class="stat-icon blue">${icon('shieldCheck', 18)}</div></div>
          <div class="stat-value stat-value-sm">${cs.totalInsured}</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Eligible Claims</span><div class="stat-icon teal">${icon('checkCircle', 18)}</div></div>
          <div class="stat-value stat-value-sm text-teal">${cs.eligible}</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Under Review</span><div class="stat-icon amber">${icon('clock', 18)}</div></div>
          <div class="stat-value stat-value-sm text-amber">${cs.underReview}</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Approved / Settled</span><div class="stat-icon emerald">${icon('badgeCheck', 18)}</div></div>
          <div class="stat-value stat-value-sm text-emerald">${cs.approved}</div>
        </div>
        <div class="stat-card">
          <div class="stat-top"><span class="stat-label">Rejected Claims</span><div class="stat-icon rose">${icon('xCircle', 18)}</div></div>
          <div class="stat-value stat-value-sm text-rose">${cs.rejected}</div>
        </div>
      </section>

      <div style="padding:12px 16px; border-radius:12px; background:var(--bg-ice-soft); border:1px solid var(--royal-100); margin-bottom:18px; display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--navy-800);">
        ${icon('info', 17, 'text-royal')}
        <span><strong>Important Distinction:</strong> Automatic <em>eligibility assessment</em> only computes illustrative loss under demo policy rules. Actual insurer approval and payout settlement are strictly simulated here and never guaranteed.</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:14px;">${cards}</div>
    `;
  };

  /* ------------------------------------------------------------------------
     7. CLAIM DETAILS & ANIMATED PROCESSING TIMELINE
     ------------------------------------------------------------------------ */
  window.Pages.renderClaimDetail = function (holdingId) {
    const h = Store.getHolding(holdingId) || Store.getState().holdings.find((x) => x.insured);
    if (!h) {
      return `<div class="card empty-state"><h3>Claim record not found</h3><button class="btn btn-primary" data-nav="claims">Back to Claims</button></div>`;
    }

    const a = Store.assessClaimEligibility(h);
    const st = h.claimStatus || (a.eligible ? 'Eligible' : a.category === 'NOT_ALLOTTED' ? 'Inactive' : 'Not Eligible');
    const order = ['Eligible', 'Submitted', 'Under Review', 'Approved', 'Settled'];
    const curIdx = order.indexOf(st);

    const claimTimeline = [
      { key: 'Eligible', title: '1. Eligible Assessment', desc: 'Listing-day close fell more than 2% below base issue price.' },
      { key: 'Submitted', title: '2. Claim Submitted', desc: h.claimSubmittedDate ? `Submitted on ${h.claimSubmittedDate} · Ref: ${h.claimRef}` : 'Awaiting investor submission.' },
      { key: 'Under Review', title: '3. Under Review (Simulated)', desc: 'Automated check of Demat allotment & closing price (incl. consecutive lower circuit).' },
      { key: 'Approved', title: '4. Approved (Demo)', desc: 'Illustrative approval covering difference between base & closing price.' },
      { key: 'Settled', title: '5. Settled (Illustrative)', desc: 'Simulated payout marked complete in demo ledger.' }
    ].map((step, i) => {
      let cls = '';
      if (st === 'Rejected' && i === 2) cls = 'rejected';
      else if (curIdx > i || (st === 'Settled' && i === 4)) cls = 'done';
      else if (curIdx === i) cls = 'active';
      return { ...step, cls };
    });

    return `
      <button class="back-link" data-nav="claims">${icon('arrowLeft', 15)} Back to Insurance Claims</button>

      <div class="grid-detail">
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="card">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <div>
                <div class="muted" style="font-size:12px; font-weight:600;">CLAIM ASSESSMENT · ${h.claimRef || 'NOT GENERATED'}</div>
                <h2 style="font-size:22px; font-weight:800; margin-top:4px;">${h.ipoName}</h2>
              </div>
              ${statusBadge(st)}
            </div>

            <div class="grid-3" style="gap:12px; margin-top:18px;">
              <div class="lg-mini-box"><div class="ipo-meta-label">Issue Price</div><div class="fw-800 tabular" style="font-size:18px;">₹${h.issuePrice}</div></div>
              <div class="lg-mini-box"><div class="ipo-meta-label">Listing-Day Close</div><div class="fw-800 tabular ${h.listingPrice != null && h.listingPrice < h.issuePrice ? 'text-rose' : 'text-emerald'}" style="font-size:18px;">${h.listingPrice != null ? '₹' + h.listingPrice : 'Pending'}</div></div>
              <div class="lg-mini-box" style="background:var(--bg-teal-soft);"><div class="ipo-meta-label">Illustrative Claim Amount</div><div class="fw-800 text-teal tabular" style="font-size:18px;">${a.eligible ? Store.formatINR(a.eligibleReimbursement) : '₹0'}</div></div>
            </div>

            <div class="calc-summary-box" style="margin-top:16px; background:var(--bg-subtle); border-color:var(--slate-200);">
              <div class="calc-row"><span>Shares Allotted</span><span class="fw-700 tabular">${h.sharesAllotted.toLocaleString('en-IN')}</span></div>
              <div class="calc-row"><span>Allotted Value (at Issue Price)</span><span class="fw-700 tabular">${Store.formatINR(a.issueValue)}</span></div>
              <div class="calc-row"><span>Gross Listing-Day Loss (Base − Close)</span><span class="fw-700 text-rose tabular">${Store.formatINR(a.grossLoss)}</span></div>
              <div class="calc-row"><span>Submission Date</span><span class="fw-700">${h.claimSubmittedDate || 'Not yet submitted'}</span></div>
              <div class="calc-row"><span>Claim Reference Number</span><span class="fw-700">${h.claimRef || 'Pending initiation'}</span></div>
              <div class="calc-row total"><span>Illustrative Reimbursement (Full Diff. if &gt;2% drop)</span><span class="text-teal tabular">${a.eligible ? Store.formatINR(a.eligibleReimbursement) : '₹0'}</span></div>
            </div>

            <div style="padding:13px 15px; border-radius:11px; background:${a.eligible ? 'var(--bg-teal-soft)' : 'var(--bg-rose-soft)'}; border:1px solid ${a.eligible ? 'var(--teal-200)' : '#fecdd3'}; font-size:13px; color:${a.eligible ? 'var(--teal-700)' : 'var(--rose-700)'};">
              <strong>${a.eligible ? 'Eligibility Result:' : 'Why No Claim / Rejection:'}</strong> ${h.claimReason || a.explanation}
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:18px;">
              ${a.eligible && st === 'Eligible' ? `
                <button class="btn btn-teal btn-lg" data-action="initiate-claim" data-id="${h.id}">
                  ${icon('shieldCheck', 18)} Initiate Simulated Claim
                </button>
              ` : ''}
              ${['Submitted', 'Under Review', 'Approved'].includes(st) ? `
                <button class="btn btn-primary" data-action="advance-claim" data-id="${h.id}">
                  Advance Demo Stage (${order[curIdx + 1]}) ${icon('arrowRight', 15)}
                </button>
              ` : ''}
              ${st === 'Under Review' ? `
                <button class="btn btn-danger-outline" data-action="reject-claim" data-id="${h.id}">
                  Simulate Rejection
                </button>
              ` : ''}
              <button class="btn btn-secondary" data-nav="holding-detail/${h.id}">Adjust Listing Price</button>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header" style="margin-bottom:14px;">
            <div>
              <h3 class="card-title">Claim Processing Timeline</h3>
              <p class="card-subtitle">Simulated insurer assessment workflow</p>
            </div>
          </div>
          <div class="timeline">
            ${claimTimeline.map((s) => `
              <div class="timeline-step ${s.cls}">
                <div class="timeline-dot">${s.cls === 'done' ? icon('check', 13) : s.cls === 'rejected' ? icon('x', 13) : '•'}</div>
                <div class="timeline-body">
                  <div class="timeline-title">${s.title}</div>
                  <div class="timeline-desc">${s.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <p style="font-size:11.5px; margin-top:16px;" class="muted">
            Note: In a live regulated product, claim approval requires verified registrar allotment records, official exchange closing data, and underwriter sign-off.
          </p>
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     8. SETTINGS SECTION (All 6 Sub-Sections)
     ------------------------------------------------------------------------ */
  window.Pages.renderSettings = function (uiState) {
    const state = Store.getState();
    const u = state.user;
    const tab = uiState.settingsTab || 'profile';

    const menu = [
      ['profile', 'user', 'Personal Profile'],
      ['kyc', 'badgeCheck', 'KYC Information'],
      ['legal', 'fileText', 'Legal Documents'],
      ['security', 'lock', 'Security'],
      ['notifications', 'bell', 'Notifications'],
      ['preferences', 'sliders', 'Account Preferences']
    ];

    let panelHtml = '';

    if (tab === 'profile') {
      panelHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Personal Profile</h3>
              <p class="card-subtitle">Sample investor profile details stored locally for this demo</p>
            </div>
            <span class="data-label">Sample Data</span>
          </div>
          <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px; padding-bottom:18px; border-bottom:1px solid var(--slate-100);">
            <div class="avatar avatar-lg"><img src="assets/rahul-patel.jpg" alt="${u.name}" class="avatar-img" /></div>
            <div>
              <div class="fw-800 text-navy" style="font-size:18px;">${u.name}</div>
              <div class="muted" style="font-size:13px;">Retail Investor · GIFT City Showcase Demo</div>
              <button class="btn btn-secondary btn-sm" style="margin-top:8px;" data-action="toast-demo" data-msg="Profile photo upload is simulated in this prototype.">Change Avatar</button>
            </div>
          </div>
          <form id="settings-profile-form">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input class="form-input" id="set-name" value="${u.name}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input class="form-input" id="set-email" type="email" value="${u.email}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Mobile Number</label>
                <input class="form-input" id="set-mobile" value="${u.mobile}" />
              </div>
              <div class="form-group">
                <label class="form-label">Date of Birth</label>
                <input class="form-input" id="set-dob" value="${u.dob}" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Address</label>
              <textarea class="form-textarea" id="set-address">${u.address}</textarea>
            </div>
            <button type="submit" class="btn btn-primary">Save Profile Changes</button>
          </form>
        </div>
      `;
    } else if (tab === 'kyc') {
      panelHtml = `
        <div class="card">
          <div class="card-header">
            <div><h3 class="card-title">KYC Information</h3><p class="card-subtitle">Masked placeholder identifiers — no real PAN or Demat connection</p></div>
            <span class="badge badge-emerald"><span class="badge-dot"></span>${u.kycStatus}</span>
          </div>
          <div class="grid-2" style="gap:14px;">
            <div class="lg-mini-box" style="padding:14px;">
              <div class="ipo-meta-label">PAN Details (Masked)</div>
              <div class="fw-800 text-navy" style="font-size:17px; margin-top:4px;">${u.panMasked}</div>
              <div class="muted" style="font-size:11.5px; margin-top:4px;">Simulated e-KYC record</div>
            </div>
            <div class="lg-mini-box" style="padding:14px;">
              <div class="ipo-meta-label">Demat Account (Demo)</div>
              <div class="fw-800 text-navy" style="font-size:17px; margin-top:4px;">${u.demat}</div>
              <div class="muted" style="font-size:11.5px; margin-top:4px;">${u.dpName}</div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'legal') {
      panelHtml = `
        <div class="card" style="margin-bottom:18px;">
          <div class="card-header"><h3 class="card-title">Legal &amp; Policy Documents</h3></div>
          <div class="grid-3" style="gap:12px;">
            ${[
              ['Terms & Conditions', 'Platform & AtharvIN usage terms (v1.0 Draft)'],
              ['Privacy Policy', 'Demo data handling & local-storage note'],
              ['AtharvIN Policy Summary', 'Coverage terms, lower-circuit rule & >2% loss eligibility']
            ].map(([title, desc]) => `
              <div class="lg-mini-box" style="padding:14px; display:flex; flex-direction:column; gap:8px;">
                <div class="fw-700 text-navy">${title}</div>
                <div class="muted" style="font-size:12px; flex:1;">${desc}</div>
                <button class="btn btn-secondary btn-sm" data-action="view-legal-doc" data-doc="${title}">${icon('eye', 14)} View Summary</button>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><h3 class="card-title">Consent History</h3><p class="card-subtitle">Live log of accepted AtharvIN Terms &amp; Conditions</p></div></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Timestamp</th><th>IPO</th><th>Document</th><th>Status</th></tr></thead>
              <tbody>
                ${state.consents.map((c) => `
                  <tr>
                    <td class="fw-700 tabular">${c.id}</td>
                    <td class="tabular">${c.date}</td>
                    <td class="fw-600 text-navy">${c.ipo}</td>
                    <td>${c.doc}</td>
                    <td>${statusBadge('Approved').replace('Approved', c.status)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'security') {
      panelHtml = `
        <div class="card" style="margin-bottom:18px;">
          <div class="card-header"><h3 class="card-title">Security Settings</h3></div>
          <form id="settings-password-form" style="max-width:420px; margin-bottom:20px;">
            <div class="form-group"><label class="form-label">Current Password (Demo)</label><input class="form-input" type="password" placeholder="••••••••" required /></div>
            <div class="form-group"><label class="form-label">New Password</label><input class="form-input" id="new-pass" type="password" placeholder="Min 8 characters" minlength="8" required /></div>
            <button type="submit" class="btn btn-primary btn-sm">Update Password (Demo)</button>
          </form>
          <div class="setting-toggle-row" style="border-top:1px solid var(--slate-100); padding-top:16px;">
            <div>
              <div class="fw-700 text-navy">Two-Factor Authentication (Demo)</div>
              <div class="muted" style="font-size:12.5px;">Require simulated OTP verification on login</div>
            </div>
            <label class="switch">
              <input type="checkbox" id="toggle-2fa" ${u.twoFA ? 'checked' : ''} />
              <span class="switch-slider"></span>
            </label>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3 class="card-title">Recent Login Activity (Demo)</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Device</th><th>Location</th><th>Time</th><th>Status</th></tr></thead>
              <tbody>
                ${state.loginActivity.map((l) => `
                  <tr><td class="fw-600 text-navy">${l.device}</td><td>${l.location}</td><td class="tabular">${l.time}</td><td>${statusBadge(l.status === 'Active Session' ? 'Active' : 'Closed').replace(l.status === 'Active Session' ? 'Active' : 'Closed', l.status)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'notifications') {
      const n = u.notifications;
      const items = [
        ['ipoAlerts', 'IPO Alerts', 'New Mainboard & SME IPO opening reminders'],
        ['allotmentAlerts', 'Allotment Notifications', 'Simulated registrar allotment status updates'],
        ['insuranceAlerts', 'AtharvIN Insurance Updates', 'Policy activation, inactive status & term notices'],
        ['claimAlerts', 'Claim Status Notifications', 'Eligibility assessments & simulated claim progress']
      ];
      panelHtml = `
        <div class="card">
          <div class="card-header"><div><h3 class="card-title">Notification Preferences</h3><p class="card-subtitle">Control alerts shown inside this demo workspace</p></div></div>
          ${items.map(([k, title, desc]) => `
            <div class="setting-toggle-row">
              <div><div class="fw-700 text-navy">${title}</div><div class="muted" style="font-size:12.5px;">${desc}</div></div>
              <label class="switch">
                <input type="checkbox" class="notif-pref-toggle" data-key="${k}" ${n[k] ? 'checked' : ''} />
                <span class="switch-slider"></span>
              </label>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'preferences') {
      panelHtml = `
        <div class="card">
          <div class="card-header"><div><h3 class="card-title">Account Preferences &amp; Demo Controls</h3><p class="card-subtitle">Manage display language and local prototype state</p></div></div>
          <div class="form-group" style="max-width:300px;">
            <label class="form-label">Language</label>
            <select class="form-select" id="pref-language">
              ${['English (India)', 'Gujarati (Preview Soon)', 'Hindi (Preview Soon)'].map((lang) => `
                <option value="${lang}" ${u.language === lang ? 'selected' : ''}>${lang}</option>
              `).join('')}
            </select>
          </div>
          <div style="margin-top:22px; padding:18px; border-radius:14px; background:var(--bg-subtle); border:1px solid var(--slate-200); display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
            <div>
              <div class="fw-700 text-navy">Reset Prototype Demo State</div>
              <div class="muted" style="font-size:12.5px;">Restore default sample IPOs, holdings, claims, consents &amp; 15-step journey progress.</div>
            </div>
            <button class="btn btn-danger-outline" data-action="reset-demo">
              ${icon('rotateCcw', 15)} Reset &amp; Replay Demo
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-hero-bar">
        <div>
          <h2>Account Settings</h2>
          <p>Manage Rahul Patel’s sample profile, KYC preview, policy consents, security, and preferences.</p>
        </div>
      </div>
      <div class="settings-layout">
        <nav class="settings-nav" aria-label="Settings sections">
          ${menu.map(([id, ic, label]) => `
            <button class="settings-nav-btn ${tab === id ? 'active' : ''}" data-action="settings-tab" data-tab="${id}">
              ${icon(ic, 16)} <span>${label}</span>
            </button>
          `).join('')}
        </nav>
        <div>${panelHtml}</div>
      </div>
    `;
  };
})();
