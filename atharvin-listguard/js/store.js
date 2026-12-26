/* ==========================================================================
   ATHARVIN – LISTGUARD | State Store & Business Logic Engine
   Persists demo interactions in localStorage so presenters can pause/resume.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'atharvin_state_v5';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatINR(num) {
    const n = Number(num || 0);
    return '₹' + Math.round(n).toLocaleString('en-IN');
  }

  function nowFormatted() {
    const d = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = String(d.getDate()).padStart(2, '0');
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hr12 = h % 12 || 12;
    return `${day} ${months[d.getMonth()]} ${d.getFullYear()}, ${hr12}:${m} ${ampm}`;
  }

  function todayShort() {
    const d = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.user && Array.isArray(parsed.holdings)) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage errors (private mode / quota)
    }
    return clone(window.DEMO_DEFAULT_STATE);
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors
    }
  }

  /* Business Logic Helpers */
  function calcMinInvestment(ipo) {
    return ipo.priceHigh * ipo.lotSize;
  }

  function calcApplicationTotals(ipo, lots) {
    const safeLots = Math.max(1, Math.min(13, parseInt(lots, 10) || 1));
    const shares = safeLots * ipo.lotSize;
    const appAmount = shares * ipo.priceHigh;
    const policy = window.DEMO_CONFIG.policy;
    const rate = ipo.category === 'SME' ? policy.smePremiumRate : policy.mainPremiumRate;
    const premium = Math.round(appAmount * rate);
    const ratePct = Number((rate * 100).toFixed(2)).toString();
    return {
      lots: safeLots,
      shares,
      appAmount,
      premium,
      ratePct
    };
  }

  function assessClaimEligibility(holding) {
    const policy = window.DEMO_CONFIG.policy;
    const minDropPct = (policy.minDropPercent || 0.02) * 100;
    const result = {
      eligible: false,
      category: 'NONE', // NOT_INSURED | PENDING_ALLOTMENT | NOT_ALLOTTED | AWAITING_LISTING | LISTED_GAIN | WITHIN_THRESHOLD | ELIGIBLE
      issueValue: holding.sharesAllotted * holding.issuePrice,
      listingValue: holding.listingPrice != null ? holding.sharesAllotted * holding.listingPrice : null,
      grossLoss: 0,
      lossPct: 0,
      eligibleReimbursement: 0,
      explanation: ''
    };

    if (!holding.insured) {
      result.category = 'NOT_INSURED';
      result.explanation = 'AtharvIN protection was not selected for this application.';
      return result;
    }

    if (holding.allotmentStatus === 'Applied') {
      result.category = 'PENDING_ALLOTMENT';
      result.explanation = 'Awaiting simulated allotment verification before coverage can activate.';
      return result;
    }

    if (holding.allotmentStatus === 'Not Allotted') {
      result.category = 'NOT_ALLOTTED';
      result.explanation = 'Shares were not allotted. AtharvIN protection never activated, so no claim can be initiated.';
      return result;
    }

    if (holding.listingPrice == null) {
      result.category = 'AWAITING_LISTING';
      result.explanation = 'Shares allotted and AtharvIN protection is Active. Awaiting official listing-day closing price.';
      return result;
    }

    const diffPerShare = holding.listingPrice - holding.issuePrice;
    const pctChange = ((holding.listingPrice - holding.issuePrice) / holding.issuePrice) * 100;
    result.lossPct = pctChange;

    if (diffPerShare >= 0) {
      result.category = 'LISTED_GAIN';
      result.explanation = `Listing-day close (${formatINR(holding.listingPrice)}) was ${pctChange === 0 ? 'equal to' : `+${pctChange.toFixed(1)}% above`} issue price (${formatINR(holding.issuePrice)}). You keep 100% of the profit and our role ends.`;
      return result;
    }

    const grossLoss = Math.round(Math.abs(diffPerShare) * holding.sharesAllotted);
    result.grossLoss = grossLoss;

    if (Math.abs(pctChange) <= minDropPct) {
      result.category = 'WITHIN_THRESHOLD';
      result.explanation = `Price dropped ${Math.abs(pctChange).toFixed(1)}% (${formatINR(grossLoss)}) from the base value — 2% or less is not eligible for a claim.`;
      return result;
    }

    result.eligibleReimbursement = grossLoss;
    result.eligible = true;
    result.category = 'ELIGIBLE';
    result.explanation = `Shares allotted & listing close (${formatINR(holding.listingPrice)}) closed ${Math.abs(pctChange).toFixed(1)}% below base issue price (${formatINR(holding.issuePrice)}). Loss exceeds 2%, so the full difference (${formatINR(grossLoss)}) is eligible for simulated reimbursement.`;
    return result;
  }

  function markStepDone(stepNum) {
    if (!state.completedSteps.includes(stepNum)) {
      state.completedSteps.push(stepNum);
      state.completedSteps.sort((a, b) => a - b);
      saveState();
    }
  }

  function addNotification(title, desc, nav) {
    state.notifications.unshift({
      id: 'n-' + Date.now(),
      title,
      desc,
      time: 'Just now',
      unread: true,
      nav
    });
    if (state.notifications.length > 15) state.notifications.pop();
    saveState();
  }

  function submitApplication({ ipo, investorName, lots, insured, termsAccepted }) {
    const totals = calcApplicationTotals(ipo, lots);
    const id = 'HLD-2026-' + Math.floor(200 + Math.random() * 799);
    const ts = nowFormatted();

    const holding = {
      id,
      ipoId: ipo.id,
      ipoName: ipo.name,
      short: ipo.short,
      color: ipo.color,
      category: ipo.category,
      appliedDate: todayShort(),
      investorName: investorName || state.user.name,
      lots: totals.lots,
      lotSize: ipo.lotSize,
      issuePrice: ipo.priceHigh,
      investmentAmount: totals.appAmount,
      allotmentStatus: 'Applied',
      sharesAllotted: 0,
      listingPrice: null,
      insured: !!insured,
      insuranceStatus: insured ? 'Pending Allotment' : 'Not Insured',
      premiumPaid: insured ? totals.premium : 0,
      termsAcceptedAt: insured && termsAccepted ? ts : null,
      claimRef: null,
      claimStatus: null,
      claimSubmittedDate: null,
      claimReason: insured
        ? 'Application submitted with AtharvIN selected. Awaiting allotment verification.'
        : 'Application submitted without AtharvIN insurance.'
    };

    state.holdings.unshift(holding);

    if (insured && termsAccepted) {
      state.consents.unshift({
        id: 'CNS-' + Math.floor(100 + Math.random() * 899),
        date: ts,
        ipo: ipo.name,
        doc: 'AtharvIN Terms & Conditions v1.0 (Demo)',
        status: 'Accepted'
      });
    }

    addNotification(
      insured ? 'Protected Application Submitted' : 'IPO Application Submitted',
      `${ipo.name} · ${totals.lots} lot(s) (${formatINR(totals.appAmount)})${insured ? ' with AtharvIN' : ''}`,
      `holding-detail/${id}`
    );

    markStepDone(4);
    markStepDone(5);
    if (insured) markStepDone(6);
    if (insured && termsAccepted) markStepDone(7);
    markStepDone(8);
    saveState();
    return holding;
  }

  function simulateAllotment(holdingId, isAllotted) {
    const h = state.holdings.find((x) => x.id === holdingId);
    if (!h) return null;

    if (isAllotted) {
      h.allotmentStatus = 'Allotted';
      h.sharesAllotted = h.lots * h.lotSize;
      h.insuranceStatus = h.insured ? 'Active' : 'Not Insured';
      h.claimReason = h.insured
        ? 'Shares allotted. AtharvIN protection is now Active pending official listing-day close.'
        : 'Shares allotted without insurance protection.';
      addNotification(
        'Shares Allotted!',
        `${h.ipoName}: ${h.sharesAllotted} shares allotted.${h.insured ? ' AtharvIN protection is now Active.' : ''}`,
        `holding-detail/${h.id}`
      );
    } else {
      h.allotmentStatus = 'Not Allotted';
      h.sharesAllotted = 0;
      h.insuranceStatus = h.insured ? 'Inactive' : 'Not Insured';
      h.claimStatus = h.insured ? 'Inactive' : null;
      h.claimReason = h.insured
        ? 'Shares were not allotted. AtharvIN protection remains Inactive and no claim can be initiated.'
        : 'Shares were not allotted.';
      addNotification(
        'Allotment Outcome: Not Allotted',
        `${h.ipoName}: Shares not allotted.${h.insured ? ' AtharvIN coverage did not activate.' : ''}`,
        `holding-detail/${h.id}`
      );
    }

    markStepDone(9);
    markStepDone(10);
    saveState();
    return h;
  }

  function simulateListingPrice(holdingId, listingPrice) {
    const h = state.holdings.find((x) => x.id === holdingId);
    if (!h || h.allotmentStatus !== 'Allotted') return null;

    h.listingPrice = Math.max(1, Math.round(Number(listingPrice)));
    const assessment = assessClaimEligibility(h);

    if (h.insured) {
      if (assessment.eligible) {
        if (!h.claimRef) {
          h.claimRef = 'CLM-LG-2026-' + Math.floor(1000 + Math.random() * 8999);
        }
        if (!h.claimStatus || h.claimStatus === 'Not Eligible' || h.claimStatus === 'Rejected' || h.claimStatus === 'Inactive') {
          h.claimStatus = 'Eligible';
        }
        h.claimReason = assessment.explanation;
        markStepDone(12);
      } else {
        if (h.claimStatus !== 'Settled' && h.claimStatus !== 'Approved') {
          h.claimStatus = assessment.category === 'WITHIN_THRESHOLD' ? 'Rejected' : 'Not Eligible';
          h.claimReason = assessment.explanation;
        }
      }
    }

    markStepDone(11);
    saveState();
    return { holding: h, assessment };
  }

  function initiateClaim(holdingId) {
    const h = state.holdings.find((x) => x.id === holdingId);
    if (!h) return null;
    const assessment = assessClaimEligibility(h);
    if (!assessment.eligible) return null;

    if (!h.claimRef) {
      h.claimRef = 'CLM-LG-2026-' + Math.floor(1000 + Math.random() * 8999);
    }
    h.claimStatus = 'Submitted';
    h.claimSubmittedDate = todayShort();
    h.claimReason = assessment.explanation;

    addNotification(
      'Simulated Claim Submitted',
      `${h.claimRef} for ${h.ipoName} submitted for review.`,
      `claim-detail/${h.id}`
    );

    markStepDone(13);
    markStepDone(14);
    saveState();
    return h;
  }

  function advanceClaimStatus(holdingId, targetStatus) {
    const h = state.holdings.find((x) => x.id === holdingId);
    if (!h) return null;
    const sequence = ['Eligible', 'Submitted', 'Under Review', 'Approved', 'Settled'];
    if (targetStatus) {
      h.claimStatus = targetStatus;
    } else {
      const idx = sequence.indexOf(h.claimStatus);
      if (idx >= 0 && idx < sequence.length - 1) {
        h.claimStatus = sequence[idx + 1];
      }
    }
    if (h.claimStatus === 'Submitted' && !h.claimSubmittedDate) {
      h.claimSubmittedDate = todayShort();
    }
    if (h.claimStatus === 'Settled' || h.claimStatus === 'Approved') {
      markStepDone(15);
      addNotification(
        `Demo Claim ${h.claimStatus}`,
        `${h.claimRef} (${h.ipoName}) moved to ${h.claimStatus} (illustrative).`,
        `claim-detail/${h.id}`
      );
    } else if (h.claimStatus === 'Rejected') {
      markStepDone(15);
      h.claimReason = 'Simulated policy review rejection: Illustrative verification discrepancy triggered during demo scenario.';
    }
    saveState();
    return h;
  }

  function updateUser(patch) {
    state.user = Object.assign({}, state.user, patch);
    if (patch.name) {
      const parts = patch.name.trim().split(/\s+/);
      state.user.initials = parts.slice(0, 2).map((p) => p[0] || '').join('').toUpperCase() || 'RP';
    }
    saveState();
  }

  function updateNotificationsPrefs(patch) {
    state.user.notifications = Object.assign({}, state.user.notifications, patch);
    saveState();
  }

  function markAllNotificationsRead() {
    state.notifications.forEach((n) => (n.unread = false));
    saveState();
  }

  function resetDemo() {
    state = clone(window.DEMO_DEFAULT_STATE);
    saveState();
    return state;
  }

  function getIpo(id) {
    return window.DEMO_IPOS.find((i) => i.id === id) || null;
  }

  function getHolding(id) {
    return state.holdings.find((h) => h.id === id) || null;
  }

  function getHoldingsSummary() {
    const all = state.holdings;
    return {
      total: all.length,
      allotted: all.filter((h) => h.allotmentStatus === 'Allotted').length,
      notAllotted: all.filter((h) => h.allotmentStatus === 'Not Allotted').length,
      pending: all.filter((h) => h.allotmentStatus === 'Applied').length,
      totalInvestment: all.reduce((s, h) => s + Number(h.investmentAmount || 0), 0),
      protectedCount: all.filter((h) => h.insured).length
    };
  }

  function getClaimsSummary() {
    const insured = state.holdings.filter((h) => h.insured);
    let eligible = 0, underReview = 0, approved = 0, rejected = 0;
    insured.forEach((h) => {
      const st = h.claimStatus;
      if (st === 'Eligible') eligible++;
      else if (st === 'Submitted' || st === 'Under Review') underReview++;
      else if (st === 'Approved' || st === 'Settled') approved++;
      else if (st === 'Rejected') rejected++;
    });
    return { totalInsured: insured.length, eligible, underReview, approved, rejected, items: insured };
  }

  window.Store = {
    getState: () => state,
    saveState,
    formatINR,
    todayShort,
    nowFormatted,
    calcMinInvestment,
    calcApplicationTotals,
    assessClaimEligibility,
    markStepDone,
    submitApplication,
    simulateAllotment,
    simulateListingPrice,
    initiateClaim,
    advanceClaimStatus,
    updateUser,
    updateNotificationsPrefs,
    markAllNotificationsRead,
    resetDemo,
    getIpo,
    getHolding,
    getHoldingsSummary,
    getClaimsSummary
  };
})();
