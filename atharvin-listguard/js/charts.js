/* ==========================================================================
   ATHARVIN – LISTGUARD | Animated Inline SVG Chart & Illustration Engine
   100% crisp vector rendering, zero external dependencies, interactive tooltips
   ========================================================================== */

(function () {
  /* Hero Showcase Visual — Clean Transparent Cutout 3D Shield (Background Removed) */
  function renderHeroIllustration() {
    return `
      <div class="hero-shield-cutout-wrap">
        <img src="assets/hero-shield.png?v=3" alt="AtharvIN bold 3D shield protecting rising sapphire and teal IPO growth towers" class="hero-shield-cutout" />
      </div>
    `;
  }

  /* Stacked Column Chart: Historical IPO Performance (Last 5 Years) */
  function renderHistoricalComboChart(rows) {
    if (!rows || !rows.length) return '';
    const W = 560, H = 265;
    const padL = 42, padR = 18, padT = 26, padB = 40;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxCount = Math.max(...rows.map((r) => r.profit + r.below), 100) * 1.16;

    const groupW = chartW / rows.length;
    const colW = Math.min(54, groupW * 0.56);

    // Y gridlines
    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = padT + chartH - t * chartH;
      const val = Math.round(maxCount * t);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="${t === 0 ? '' : '3 4'}"/>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${val}</text>
      `;
    }).join('');

    // Stacked Columns
    const barsHtml = rows.map((r, i) => {
      const cx = padL + groupW * i + groupW / 2;
      const x = cx - colW / 2;
      const profitH = (r.profit / maxCount) * chartH;
      const belowH = (r.below / maxCount) * chartH;
      const gap = belowH > 4 && profitH > 4 ? 2 : 0;
      const profitY = padT + chartH - profitH;
      const belowY = profitY - belowH - gap;
      const total = r.profit + r.below;

      const tip = encodeURIComponent(JSON.stringify({
        title: `${r.fy} (Illustrative)`,
        rows: [
          ['Total IPOs Listed', `${r.total}`],
          ['Opened at Profit', `${r.profit}`],
          ['Below Issue Price', `${r.below}`]
        ]
      }));

      return `
        <g class="chart-hover-target" data-tooltip="${tip}" style="cursor:pointer;">
          <rect x="${cx - groupW * 0.44}" y="${padT}" width="${groupW * 0.88}" height="${chartH}" fill="transparent"/>
          <!-- Bottom Stack: Opened at Profit -->
          <rect class="svg-bar-anim" style="animation-delay:${i * 70}ms;" x="${x}" y="${profitY}" width="${colW}" height="${profitH}" rx="0" fill="url(#barProfitGrad)"/>
          ${profitH >= 20 ? `<text x="${cx}" y="${profitY + profitH / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${r.profit}</text>` : ''}
          <!-- Top Stack: Below Issue Price -->
          <rect class="svg-bar-anim" style="animation-delay:${i * 70 + 70}ms;" x="${x}" y="${belowY}" width="${colW}" height="${belowH}" rx="0" fill="url(#barLossGrad)"/>
          ${belowH >= 18 ? `<text x="${cx}" y="${belowY + belowH / 2 + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${r.below}</text>` : ''}
          <!-- Total label above column -->
          <text x="${cx}" y="${belowY - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0b1f44">${total}</text>
          <text x="${cx}" y="${H - 14}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">${r.fy.replace('FY ', '')}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="chart-container">
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="height:auto; display:block;" role="img" aria-label="Historical IPO Performance Stacked Column Chart">
          <defs>
            <linearGradient id="barProfitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d4ed8"/>
              <stop offset="100%" stop-color="#3b82f6"/>
            </linearGradient>
            <linearGradient id="barLossGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488"/>
              <stop offset="100%" stop-color="#14b8a6"/>
            </linearGradient>
          </defs>
          ${gridLines}
          ${barsHtml}
        </svg>
        <div class="chart-legend">
          <span class="chart-legend-item"><span class="legend-dot" style="background:#1d4ed8;"></span>Opened at Profit</span>
          <span class="chart-legend-item"><span class="legend-dot" style="background:#0d9488;"></span>Below Issue Price</span>
        </div>
      </div>
    `;
  }

  /* Retail Participation Area Trend Chart */
  function renderRetailAreaChart(trend) {
    const W = 460, H = 200;
    const padL = 38, padR = 16, padT = 18, padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxVal = 110;

    const pts = trend.map((d, i) => ({
      x: padL + (chartW / (trend.length - 1)) * i,
      y: padT + chartH - (d.applicationsM / maxVal) * chartH,
      d
    }));

    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x} ${padT + chartH} L ${pts[0].x} ${padT + chartH} Z`;

    const grid = [0, 50, 100].map((v) => {
      const y = padT + chartH - (v / maxVal) * chartH;
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3 4"/>
        <text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b">${v}M</text>
      `;
    }).join('');

    const nodes = pts.map((p) => {
      const tip = encodeURIComponent(JSON.stringify({
        title: `FY ${p.d.year} (Demo Est.)`,
        rows: [
          ['Est. Applications', `${p.d.applicationsM}M`],
          ['Participation Index', `${p.d.participationIdx}/100`]
        ]
      }));
      return `
        <g class="chart-hover-target" data-tooltip="${tip}" style="cursor:pointer;">
          <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#fff" stroke="#0d9488" stroke-width="2.5"/>
          <text x="${p.x}" y="${H - 12}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">${p.d.year}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="chart-container">
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="height:auto; display:block;" role="img" aria-label="Retail IPO Application Trend">
          <defs>
            <linearGradient id="retailAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#0d9488" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${grid}
          <path d="${areaD}" fill="url(#retailAreaGrad)"/>
          <path d="${lineD}" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          ${nodes}
        </svg>
      </div>
    `;
  }

  /* Claim Transparency Donut Chart */
  function renderDonutChart(ct) {
    const size = 216, cx = size / 2, cy = size / 2, r = 78, sw = 24;
    const circumference = 2 * Math.PI * r;
    const total = ct.totalReceived || 1;
    const segments = [
      { label: 'Approved', value: ct.approved, color: '#0d9488' },
      { label: 'Rejected', value: ct.rejected, color: '#e11d48' },
      { label: 'Processing', value: ct.processing, color: '#2563eb' }
    ];

    let offset = 0;
    const arcs = segments.map((seg) => {
      const len = (seg.value / total) * circumference;
      const tip = encodeURIComponent(JSON.stringify({
        title: `${seg.label} Claims (Demo)`,
        rows: [
          ['Count', seg.value.toLocaleString('en-IN')],
          ['Share of Received', `${((seg.value / total) * 100).toFixed(1)}%`]
        ]
      }));
      const arc = `<circle class="chart-hover-target" data-tooltip="${tip}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${sw}" stroke-dasharray="${Math.max(0, len - 3)} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" style="cursor:pointer; transition: stroke-width 200ms;"/>`;
      offset += len;
      return arc;
    }).join('');

    return `
      <svg viewBox="0 0 ${size} ${size}" width="216" height="216" role="img" aria-label="Claim Settlement Transparency Donut Chart">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef2f7" stroke-width="${sw}"/>
        ${arcs}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="30" font-weight="800" fill="#0b1f44">${ct.settlementPct}%</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#64748b">Demo Settlement</text>
        <text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#94a3b8">of Eligible Claims</text>
      </svg>
    `;
  }

  /* Bind floating tooltips to SVG hover targets */
  function bindChartTooltips(rootEl) {
    const tooltip = document.getElementById('chart-tooltip');
    if (!tooltip || !rootEl) return;

    rootEl.querySelectorAll('.chart-hover-target').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        try {
          const data = JSON.parse(decodeURIComponent(el.getAttribute('data-tooltip')));
          const rowsHtml = (data.rows || [])
            .map(([k, v]) => `<div class="tooltip-row"><span>${k}</span><span class="tooltip-val">${v}</span></div>`)
            .join('');
          tooltip.innerHTML = `<strong>${data.title}</strong>${rowsHtml}`;
          tooltip.classList.remove('hidden');
        } catch (e) {}
      });

      el.addEventListener('mousemove', (e) => {
        const pad = 14;
        let x = e.clientX + pad;
        let y = e.clientY + pad;
        const rect = tooltip.getBoundingClientRect();
        if (x + rect.width > window.innerWidth - 12) x = e.clientX - rect.width - pad;
        if (y + rect.height > window.innerHeight - 12) y = e.clientY - rect.height - pad;
        tooltip.style.left = x + 'px';
        tooltip.style.top = y + 'px';
      });

      el.addEventListener('mouseleave', () => {
        tooltip.classList.add('hidden');
      });
    });
  }

  window.Charts = {
    renderHeroIllustration,
    renderHistoricalComboChart,
    renderRetailAreaChart,
    renderDonutChart,
    bindChartTooltips
  };
})();
