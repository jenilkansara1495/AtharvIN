/* ==========================================================================
   ATHARVIN – LISTGUARD | Illustrative Demo Data & Configuration
   ALL DATA BELOW IS FICTIONAL / ILLUSTRATIVE FOR PRESENTATION PURPOSES ONLY.
   ========================================================================== */

window.DEMO_CONFIG = {
  brand: 'AtharvIN',
  product: 'AtharvIN',
  tagline: 'Your IPO Journey, Protected Beyond the Listing.',
  altTagline: 'Invest with Confidence. Stay Protected Against IPO Listing Losses.',
  claimTagline: 'Every Eligible Claim Deserves a Fair Decision.',

  // Configurable AtharvIN Demo Parameters (NOT actual insurance quotations)
  policy: {
    mainPremiumRate: 0.0075,      // 0.75% illustrative demo premium for Mainboard IPOs
    smePremiumRate: 0.015,        // 1.5% illustrative demo premium for SME IPOs
    minDropPercent: 0.02,         // Claims apply when price drops more than 2% from base value
    termsConditions: [
      'If the stock closes at or above the issue price on listing day, the investor keeps 100% of the profit and our role ends.',
      'If the stock closes below the issue price, we will reimburse the difference between the base (issue) price and the closing price of the listing day.',
      'If the stock hits consecutive lower circuits, the closing price of the last day of that circuit will be considered.',
      'If the price drops by 2% or less from the base value, you are not eligible for a claim. Losses of more than 2% will be covered by us.'
    ],
    termsSummary: 'AtharvIN protection is evaluated strictly against the official listing-day closing price (or the final lower-circuit day closing price if applicable) versus the base issue price. Losses above 2% are eligible for reimbursement; investors always retain 100% of listing gains. This prototype is not a real insurance policy or guarantee of payout.'
  },

  // Platform KPIs (Illustrative Demo Data)
  platformStats: [
    { id: 'negOpenPct', label: 'Negative Opening IPO %', value: 28.8, decimals: 1, suffix: '%', sub: '140 of 486 IPOs (5Y Demo)', icon: 'trendingDown', color: 'rose' },
    { id: 'avgNegReturn', label: 'Avg. Negative Return', value: -12.3, decimals: 1, suffix: '%', sub: 'On below-issue listings (Demo)', icon: 'barChart', color: 'amber' },
    { id: 'insuranceRatio', label: 'Insured Subscribers Ratio', value: 64.2, decimals: 1, suffix: '%', sub: '11,826 of 18,420 subscribers (Demo)', icon: 'users', color: 'blue' },
    { id: 'claimAccuracy', label: 'Successful Claim Accuracy', value: 93.3, decimals: 1, suffix: '%', sub: '2,046 of 2,194 eligible (Demo)', icon: 'shieldCheck', color: 'teal' }
  ],

  // Historical IPO Performance – Last 5 Years (Illustrative Sample Data)
  historicalIpo: [
    { fy: 'FY 2021-22', total: 68, profit: 49, below: 19, negPct: 27.9, avgNegReturn: -11.4 },
    { fy: 'FY 2022-23', total: 54, profit: 37, below: 17, negPct: 31.5, avgNegReturn: -13.8 },
    { fy: 'FY 2023-24', total: 96, profit: 74, below: 22, negPct: 22.9, avgNegReturn: -9.6 },
    { fy: 'FY 2024-25', total: 124, profit: 88, below: 36, negPct: 29.0, avgNegReturn: -12.2 },
    { fy: 'FY 2025-26', total: 144, profit: 98, below: 46, negPct: 31.9, avgNegReturn: -14.5 }
  ],

  // Indian Retail IPO Participation (Demo Estimates — Pending Verification)
  retailParticipation: {
    estimatedSharePct: 34.8,
    yoyAppGrowthPct: 28.4,
    firstTimeRetailShare: 41.2,
    avgLotsPerApp: 1.4,
    yearlyTrend: [
      { year: '2021-22', applicationsM: 38.4, participationIdx: 52 },
      { year: '2022-23', applicationsM: 31.2, participationIdx: 48 },
      { year: '2023-24', applicationsM: 58.6, participationIdx: 69 },
      { year: '2024-25', applicationsM: 76.9, participationIdx: 82 },
      { year: '2025-26', applicationsM: 94.2, participationIdx: 91 }
    ],
    segments: [
      { label: 'Tier-1 & Metro Retail (Demo Est.)', pct: 46, color: '' },
      { label: 'Tier-2 & Tier-3 Growth (Demo Est.)', pct: 39, color: 'navy' },
      { label: 'Young Investors 21–30 (Demo Est.)', pct: 62, color: 'emerald' },
      { label: 'Repeat IPO Applicants (Demo Est.)', pct: 71, color: 'amber' }
    ]
  },

  // AtharvIN Claim Transparency (Illustrative Demo Data)
  claimTransparency: {
    totalReceived: 2480,
    eligible: 2194,
    approved: 2046,
    rejected: 286,
    processing: 148,
    settlementPct: 93.3,
    rejectionReasons: [
      { reason: 'Listing-day close ≥ Issue price (no eligible loss)', count: 142 },
      { reason: 'Shares not allotted (policy inactive)', count: 98 },
      { reason: 'Price dropped 2% or less from base value', count: 31 },
      { reason: 'Incomplete/mismatch Demat record', count: 15 }
    ]
  }
};

/* Fictional Sample IPO Catalog — Mainboard (10) & SME (6) */
window.DEMO_IPOS = [
  // ---- MAIN IPOs (~₹14,000–₹15,000 illustrative min investment) ----
  {
    id: 'main-surya-grid',
    name: 'SuryaGrid Energy Systems Ltd.',
    short: 'SG',
    color: 'linear-gradient(135deg, #1d4ed8, #0d9488)',
    category: 'MAIN',
    sector: 'Renewable Energy & Smart Grids',
    status: 'Open',
    openDate: '24 Dec 2026',
    closeDate: '27 Dec 2026',
    listingDate: '02 Jan 2027',
    allotmentDate: '30 Dec 2026',
    priceLow: 468,
    priceHigh: 492,
    lotSize: 30, // 492 * 30 = ₹14,760
    issueSize: '₹1,840 Cr',
    subscription: '4.8× (Day 2)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '28.4× (Demo)',
    overview: 'Fictional sample enterprise designing grid-scale solar inverters, BESS controllers, and automated distribution software across Gujarat, Maharashtra, and Rajasthan.',
    financials: { revenueFY26: '₹1,412 Cr', patFY26: '₹184 Cr', roe: '19.8%', debtEquity: '0.24' },
    highlights: [
      'Order book of ₹3,650 Cr spanning utility and C&I microgrids (illustrative).',
      'Flagship assembly facility near Sanand with 2.4 GW annual capacity.',
      'Eligible for AtharvIN Day-1 listing-loss protection concept.'
    ],
    risks: [
      'Exposure to imported silicon wafer price volatility and FX rates.',
      'High working-capital cycle linked to state utility disbursements.',
      'Competitive bidding margins in national solar tenders.'
    ]
  },
  {
    id: 'main-kaveri-med',
    name: 'Kaveri MedTech Diagnostics Ltd.',
    short: 'KM',
    color: 'linear-gradient(135deg, #0f766e, #0284c7)',
    category: 'MAIN',
    sector: 'Healthcare & Diagnostics',
    status: 'Open',
    openDate: '23 Dec 2026',
    closeDate: '26 Dec 2026',
    listingDate: '31 Dec 2026',
    allotmentDate: '29 Dec 2026',
    priceLow: 560,
    priceHigh: 590,
    lotSize: 25, // 590 * 25 = ₹14,750
    issueSize: '₹960 Cr',
    subscription: '7.2× (Day 3)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '34.1× (Demo)',
    overview: 'Fictional specialty diagnostics network operating automated pathology labs and AI-assisted imaging centres across 42 Indian cities.',
    financials: { revenueFY26: '₹798 Cr', patFY26: '₹112 Cr', roe: '22.4%', debtEquity: '0.11' },
    highlights: [
      'Consistent 24% YoY diagnostic test volume growth (demo data).',
      'Asset-light franchise collection hub expansion model.',
      'Zero promoter pledge and steady operating cash flows.'
    ],
    risks: [
      'Intense pricing competition from digital-first diagnostic aggregators.',
      'Regulatory price caps on essential pathology panels.',
      'High valuation multiple relative to historical peer averages.'
    ]
  },
  {
    id: 'main-navya-finserve',
    name: 'Navya Digital Finserve Ltd.',
    short: 'NF',
    color: 'linear-gradient(135deg, #0b1f44, #2563eb)',
    category: 'MAIN',
    sector: 'FinTech & Digital Lending',
    status: 'Open',
    openDate: '25 Dec 2026',
    closeDate: '28 Dec 2026',
    listingDate: '04 Jan 2027',
    allotmentDate: '31 Dec 2026',
    priceLow: 356,
    priceHigh: 374,
    lotSize: 40, // 374 * 40 = ₹14,960
    issueSize: '₹2,150 Cr',
    subscription: '2.9× (Day 1)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '21.6× (Demo)',
    overview: 'Fictional GIFT City-aligned digital supply-chain financing platform powering MSME invoice discounting and embedded credit APIs.',
    financials: { revenueFY26: '₹1,120 Cr', patFY26: '₹196 Cr', roe: '17.2%', debtEquity: '1.85' },
    highlights: [
      'Presence in 18 industrial corridors with 98.1% collection efficiency (demo).',
      'Low NPAs on short-tenure GST-verified receivables.',
      'Expanding cross-border trade finance desk at IFSC GIFT City.'
    ],
    risks: [
      'Interest-rate sensitivity impacting net interest margins.',
      'Credit concentration risk in regional manufacturing clusters.',
      'Evolving RBI/IFSCA digital lending compliance norms.'
    ]
  },
  {
    id: 'main-aravalli-logi',
    name: 'Aravalli ColdChain Logistics Ltd.',
    short: 'AC',
    color: 'linear-gradient(135deg, #1e3a8a, #0d9488)',
    category: 'MAIN',
    sector: 'Logistics & Supply Chain',
    status: 'Upcoming',
    openDate: '02 Jan 2027',
    closeDate: '05 Jan 2027',
    listingDate: '11 Jan 2027',
    allotmentDate: '07 Jan 2027',
    priceLow: 280,
    priceHigh: 296,
    lotSize: 50, // 296 * 50 = ₹14,800
    issueSize: '₹780 Cr',
    subscription: 'Opens Soon',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '25.0× (Demo)',
    overview: 'Fictional temperature-controlled warehousing and pharma reefer fleet operator linking western port gateways to inland consumption hubs.',
    financials: { revenueFY26: '₹645 Cr', patFY26: '₹71 Cr', roe: '14.9%', debtEquity: '0.68' },
    highlights: [
      '14 automated cold-storage hubs near Mundra, Kandla & Nhava Sheva.',
      'Long-term SLAs with leading pharma exporters (illustrative).',
      'Solar-roofed facilities reducing refrigeration power costs.'
    ],
    risks: [
      'Diesel and electricity tariff fluctuations.',
      'Capital-intensive fleet replacement cycle.',
      'Regional utilization dips during off-peak agricultural quarters.'
    ]
  },
  {
    id: 'main-verdan-semi',
    name: 'Verdan MicroSystems Ltd.',
    short: 'VM',
    color: 'linear-gradient(135deg, #334155, #2563eb)',
    category: 'MAIN',
    sector: 'Electronics & Semiconductors',
    status: 'Upcoming',
    openDate: '06 Jan 2027',
    closeDate: '08 Jan 2027',
    listingDate: '14 Jan 2027',
    allotmentDate: '11 Jan 2027',
    priceLow: 690,
    priceHigh: 725,
    lotSize: 20, // 725 * 20 = ₹14,500
    issueSize: '₹2,600 Cr',
    subscription: 'Opens Soon',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '39.2× (Demo)',
    overview: 'Fictional OSAT and precision PCB assembly firm supplying automotive EV controllers and industrial IoT modules.',
    financials: { revenueFY26: '₹1,840 Cr', patFY26: '₹215 Cr', roe: '21.1%', debtEquity: '0.32' },
    highlights: [
      'Strong alignment with India Semiconductor Mission incentives (demo).',
      '42% revenue derived from export contracts in EU and Japan.',
      'High-margin R&D design team of 310+ engineers.'
    ],
    risks: [
      'Global semiconductor demand cyclicality.',
      'Heavy upfront capex for next-gen packaging lines.',
      'Top-5 client concentration representing 54% of revenue.'
    ]
  },
  {
    id: 'main-indus-consumer',
    name: 'Indus PureFoods Retail Ltd.',
    short: 'IP',
    color: 'linear-gradient(135deg, #059669, #0d9488)',
    category: 'MAIN',
    sector: 'FMCG & Packaged Foods',
    status: 'Closed',
    openDate: '10 Dec 2026',
    closeDate: '13 Dec 2026',
    listingDate: '18 Dec 2026',
    allotmentDate: '15 Dec 2026',
    priceLow: 230,
    priceHigh: 245,
    lotSize: 60, // 245 * 60 = ₹14,700
    issueSize: '₹620 Cr',
    subscription: '14.6× (Closed)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '27.8× (Demo)',
    overview: 'Fictional clean-label staples and millet snacks manufacturer distributed across modern trade and quick-commerce platforms.',
    financials: { revenueFY26: '₹590 Cr', patFY26: '₹58 Cr', roe: '16.5%', debtEquity: '0.19' },
    highlights: [
      '48,000+ retail touchpoints across 9 states (demo).',
      'Rapid D2C & quick-commerce channel growth.',
      'Healthy gross margin expansion over last 3 years.'
    ],
    risks: [
      'Agricultural commodity inflation compressing gross margins.',
      'High advertising and distributor listing spend.'
    ],
    listedClosePrice: 289
  },
  {
    id: 'main-devgiri-infra',
    name: 'Devgiri InfraBuild Tech Ltd.',
    short: 'DI',
    color: 'linear-gradient(135deg, #1e40af, #475569)',
    category: 'MAIN',
    sector: 'Engineering & Infrastructure',
    status: 'Closed',
    openDate: '04 Dec 2026',
    closeDate: '07 Dec 2026',
    listingDate: '12 Dec 2026',
    allotmentDate: '09 Dec 2026',
    priceLow: 400,
    priceHigh: 420,
    lotSize: 35, // 420 * 35 = ₹14,700
    issueSize: '₹1,480 Cr',
    subscription: '1.9× (Closed)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '18.2× (Demo)',
    overview: 'Fictional precast urban transit and water-treatment EPC contractor executing municipal infrastructure packages.',
    financials: { revenueFY26: '₹2,110 Cr', patFY26: '₹142 Cr', roe: '13.4%', debtEquity: '0.92' },
    highlights: [
      'Precast technology cuts urban bridge build times by 35% (demo).',
      'Multi-year visibility via municipal water-reuse contracts.'
    ],
    risks: [
      'Delayed receivables from public sector authorities.',
      'Steel and cement cost escalation exposure.'
    ],
    listedClosePrice: 356
  },
  {
    id: 'main-solace-pharma',
    name: 'Solace BioSciences Ltd.',
    short: 'SB',
    color: 'linear-gradient(135deg, #0d9488, #1d4ed8)',
    category: 'MAIN',
    sector: 'Pharmaceuticals & APIs',
    status: 'Closed',
    openDate: '18 Nov 2026',
    closeDate: '21 Nov 2026',
    listingDate: '26 Nov 2026',
    allotmentDate: '23 Nov 2026',
    priceLow: 515,
    priceHigh: 540,
    lotSize: 27, // 540 * 27 = ₹14,580
    issueSize: '₹1,120 Cr',
    subscription: '9.4× (Closed)',
    insuranceAvailable: true,
    exchange: 'NSE · BSE',
    peRatio: '26.5× (Demo)',
    overview: 'Fictional specialty API manufacturer focused on oncology intermediates and peptide synthesis for regulated markets.',
    financials: { revenueFY26: '₹865 Cr', patFY26: '₹138 Cr', roe: '20.2%', debtEquity: '0.15' },
    highlights: ['Two USFDA-audited plants (illustrative).', 'Strong specialty R&D pipeline.'],
    risks: ['Regulatory inspection delays.', 'Concentration in select oncology molecules.'],
    listedClosePrice: 482
  },

  // ---- SME IPOs (~₹2.0L–₹2.5L illustrative min investment) ----
  {
    id: 'sme-tapi-precision',
    name: 'Tapi Precision Robotics Ltd.',
    short: 'TR',
    color: 'linear-gradient(135deg, #d97706, #0b1f44)',
    category: 'SME',
    sector: 'Industrial Automation (SME)',
    status: 'Open',
    openDate: '24 Dec 2026',
    closeDate: '27 Dec 2026',
    listingDate: '02 Jan 2027',
    allotmentDate: '30 Dec 2026',
    priceLow: 132,
    priceHigh: 140,
    lotSize: 1600, // 140 * 1600 = ₹2,24,000
    issueSize: '₹68 Cr',
    subscription: '11.4× (Day 2)',
    insuranceAvailable: true,
    exchange: 'NSE Emerge',
    peRatio: '19.5× (Demo)',
    overview: 'Fictional Surat-based SME designing automated diamond-sorting vision systems and compact factory cobots.',
    financials: { revenueFY26: '₹94 Cr', patFY26: '₹14.8 Cr', roe: '24.6%', debtEquity: '0.41' },
    highlights: [
      'High-margin optical sorting machines serving Gujarat manufacturing hubs.',
      'Dedicated AtharvIN SME protection option (1.5% demo premium rate).',
      'Minimal capital dilution post-issue.'
    ],
    risks: [
      'Lower post-listing liquidity typical of SME exchange counters.',
      'High ticket size (~₹2.24L minimum retail application).',
      'Smaller operating scale sensitive to order deferrals.'
    ]
  },
  {
    id: 'sme-kutch-agro',
    name: 'Kutch AgriTech Drones Ltd.',
    short: 'KA',
    color: 'linear-gradient(135deg, #b45309, #0f766e)',
    category: 'SME',
    sector: 'AgriTech & UAVs (SME)',
    status: 'Open',
    openDate: '23 Dec 2026',
    closeDate: '26 Dec 2026',
    listingDate: '31 Dec 2026',
    allotmentDate: '29 Dec 2026',
    priceLow: 118,
    priceHigh: 124,
    lotSize: 2000, // 124 * 2000 = ₹2,48,000
    issueSize: '₹54 Cr',
    subscription: '6.8× (Day 3)',
    insuranceAvailable: true,
    exchange: 'BSE SME',
    peRatio: '22.1× (Demo)',
    overview: 'Fictional DGCA-certified agricultural sprayer drone maker providing drone-as-a-service across cotton and groundnut belts.',
    financials: { revenueFY26: '₹62 Cr', patFY26: '₹9.4 Cr', roe: '21.3%', debtEquity: '0.52' },
    highlights: [
      'Expanding rural service partner network across 140 talukas (demo).',
      'Recurring revenue from battery swaps and annual maintenance.'
    ],
    risks: [
      'Dependence on imported flight controllers and lithium cells.',
      'Seasonal monsoon impact on agri-spraying demand.',
      'SME board price band and liquidity constraints.'
    ]
  },
  {
    id: 'sme-vayu-composite',
    name: 'Vayu Marine Composites Ltd.',
    short: 'VC',
    color: 'linear-gradient(135deg, #92400e, #1d4ed8)',
    category: 'SME',
    sector: 'Specialty Materials (SME)',
    status: 'Upcoming',
    openDate: '03 Jan 2027',
    closeDate: '06 Jan 2027',
    listingDate: '12 Jan 2027',
    allotmentDate: '08 Jan 2027',
    priceLow: 168,
    priceHigh: 175,
    lotSize: 1200, // 175 * 1200 = ₹2,10,000
    issueSize: '₹49 Cr',
    subscription: 'Opens Soon',
    insuranceAvailable: true,
    exchange: 'NSE Emerge',
    peRatio: '16.8× (Demo)',
    overview: 'Fictional fiberglass and carbon-composite hull & wind-blade sub-assembly supplier near Bhavnagar.',
    financials: { revenueFY26: '₹78 Cr', patFY26: '₹11.2 Cr', roe: '18.9%', debtEquity: '0.64' },
    highlights: ['Export-oriented wind-energy composite orders (demo).', 'ISO marine-grade certifications.'],
    risks: ['Resin raw-material price swings.', 'Customer concentration among 3 turbine OEMs.']
  },
  {
    id: 'sme-neptune-pack',
    name: 'Neptune EcoPack Industries Ltd.',
    short: 'NE',
    color: 'linear-gradient(135deg, #d97706, #059669)',
    category: 'SME',
    sector: 'Sustainable Packaging (SME)',
    status: 'Closed',
    openDate: '08 Dec 2026',
    closeDate: '11 Dec 2026',
    listingDate: '16 Dec 2026',
    allotmentDate: '13 Dec 2026',
    priceLow: 196,
    priceHigh: 205,
    lotSize: 1000, // 205 * 1000 = ₹2,05,000
    issueSize: '₹42 Cr',
    subscription: '3.1× (Closed)',
    insuranceAvailable: true,
    exchange: 'BSE SME',
    peRatio: '17.4× (Demo)',
    overview: 'Fictional biodegradable molded-fiber food packaging manufacturer supplying quick-service chains across western India.',
    financials: { revenueFY26: '₹55 Cr', patFY26: '₹7.6 Cr', roe: '17.1%', debtEquity: '0.58' },
    highlights: ['Benefits from single-use plastic restrictions.', 'Automated bagasse-pulp molding facility.'],
    risks: ['High energy cost for drying lines.', 'Limited SME secondary liquidity.'],
    listedClosePrice: 178
  }
];

/* Initial Pre-Populated User Profile & Holdings for Rahul Patel */
window.DEMO_DEFAULT_STATE = {
  user: {
    name: 'Rahul Patel',
    initials: 'RP',
    email: 'rahul.patel@example.in',
    mobile: '+91 98250 ••••1',
    dob: '14 Aug 1994',
    address: 'Block B-402, GIFT City Road, Gandhinagar, Gujarat 382355',
    panMasked: 'ABCP****4F',
    demat: 'IN300214-••••-8821',
    dpName: 'AtharvIN Demo Depository Services',
    kycStatus: 'Verified (Demo)',
    language: 'English (India)',
    twoFA: true,
    notifications: {
      ipoAlerts: true,
      allotmentAlerts: true,
      insuranceAlerts: true,
      claimAlerts: true
    }
  },

  holdings: [
    {
      id: 'HLD-2026-101',
      ipoId: 'main-devgiri-infra',
      ipoName: 'Devgiri InfraBuild Tech Ltd.',
      short: 'DI',
      color: 'linear-gradient(135deg, #1e40af, #475569)',
      category: 'MAIN',
      appliedDate: '05 Dec 2026',
      lots: 1,
      lotSize: 35,
      issuePrice: 420,
      investmentAmount: 14700,
      allotmentStatus: 'Allotted',
      sharesAllotted: 35,
      listingPrice: 356,
      insured: true,
      insuranceStatus: 'Active',
      premiumPaid: 110,
      termsAcceptedAt: '05 Dec 2026, 11:14 AM',
      claimRef: 'CLM-LG-2026-4812',
      claimStatus: 'Eligible',
      claimSubmittedDate: null,
      claimReason: 'Shares allotted and listing-day close (₹356) ended 15.2% below issue price (₹420). Eligible for simulated reimbursement assessment.'
    },
    {
      id: 'HLD-2026-102',
      ipoId: 'main-indus-consumer',
      ipoName: 'Indus PureFoods Retail Ltd.',
      short: 'IP',
      color: 'linear-gradient(135deg, #059669, #0d9488)',
      category: 'MAIN',
      appliedDate: '11 Dec 2026',
      lots: 1,
      lotSize: 60,
      issuePrice: 245,
      investmentAmount: 14700,
      allotmentStatus: 'Allotted',
      sharesAllotted: 60,
      listingPrice: 289,
      insured: true,
      insuranceStatus: 'Active',
      premiumPaid: 110,
      termsAcceptedAt: '11 Dec 2026, 02:41 PM',
      claimRef: null,
      claimStatus: 'Not Eligible',
      claimSubmittedDate: null,
      claimReason: 'Listing-day closing price (₹289) closed +18.0% above issue price (₹245). You kept 100% of listing gains — no loss claim is triggered.'
    },
    {
      id: 'HLD-2026-103',
      ipoId: 'sme-neptune-pack',
      ipoName: 'Neptune EcoPack Industries Ltd.',
      short: 'NE',
      color: 'linear-gradient(135deg, #d97706, #059669)',
      category: 'SME',
      appliedDate: '09 Dec 2026',
      lots: 1,
      lotSize: 1000,
      issuePrice: 205,
      investmentAmount: 205000,
      allotmentStatus: 'Not Allotted',
      sharesAllotted: 0,
      listingPrice: 178,
      insured: true,
      insuranceStatus: 'Inactive',
      premiumPaid: 0,
      termsAcceptedAt: '09 Dec 2026, 10:08 AM',
      claimRef: null,
      claimStatus: 'Inactive',
      claimSubmittedDate: null,
      claimReason: 'Shares were not allotted by the registrar. Per AtharvIN policy logic, protection does not activate and no claim can be initiated.'
    },
    {
      id: 'HLD-2026-104',
      ipoId: 'main-solace-pharma',
      ipoName: 'Solace BioSciences Ltd.',
      short: 'SB',
      color: 'linear-gradient(135deg, #0d9488, #1d4ed8)',
      category: 'MAIN',
      appliedDate: '19 Nov 2026',
      lots: 1,
      lotSize: 27,
      issuePrice: 540,
      investmentAmount: 14580,
      allotmentStatus: 'Allotted',
      sharesAllotted: 27,
      listingPrice: 482,
      insured: true,
      insuranceStatus: 'Active',
      premiumPaid: 109,
      termsAcceptedAt: '19 Nov 2026, 03:18 PM',
      claimRef: 'CLM-LG-2026-3904',
      claimStatus: 'Settled',
      claimSubmittedDate: '27 Nov 2026',
      claimReason: 'Demo claim reviewed and marked Settled for illustrative listing loss between ₹540 issue price and ₹482 listing close.'
    },
    {
      id: 'HLD-2026-105',
      ipoId: 'main-kaveri-med',
      ipoName: 'Kaveri MedTech Diagnostics Ltd.',
      short: 'KM',
      color: 'linear-gradient(135deg, #0f766e, #0284c7)',
      category: 'MAIN',
      appliedDate: '24 Dec 2026',
      lots: 1,
      lotSize: 25,
      issuePrice: 590,
      investmentAmount: 14750,
      allotmentStatus: 'Applied',
      sharesAllotted: 0,
      listingPrice: null,
      insured: true,
      insuranceStatus: 'Pending Allotment',
      premiumPaid: 111,
      termsAcceptedAt: '24 Dec 2026, 09:42 AM',
      claimRef: null,
      claimStatus: null,
      claimSubmittedDate: null,
      claimReason: 'Application submitted. Awaiting simulated allotment verification.'
    }
  ],

  consents: [
    { id: 'CNS-901', date: '24 Dec 2026, 09:42 AM', ipo: 'Kaveri MedTech Diagnostics Ltd.', doc: 'AtharvIN Terms & Conditions v1.0 (Demo)', status: 'Accepted' },
    { id: 'CNS-884', date: '11 Dec 2026, 02:41 PM', ipo: 'Indus PureFoods Retail Ltd.', doc: 'AtharvIN Terms & Conditions v1.0 (Demo)', status: 'Accepted' },
    { id: 'CNS-871', date: '09 Dec 2026, 10:08 AM', ipo: 'Neptune EcoPack Industries Ltd.', doc: 'AtharvIN Terms & Conditions v1.0 (Demo)', status: 'Accepted' },
    { id: 'CNS-860', date: '05 Dec 2026, 11:14 AM', ipo: 'Devgiri InfraBuild Tech Ltd.', doc: 'AtharvIN Terms & Conditions v1.0 (Demo)', status: 'Accepted' }
  ],

  notifications: [
    { id: 'n1', title: 'Eligible Claim Ready', desc: 'Devgiri InfraBuild Tech closed 15.2% below issue price. Review eligibility in Claims.', time: '2h ago', unread: true, nav: 'claim-detail/HLD-2026-101' },
    { id: 'n2', title: 'Allotment Ready to Simulate', desc: 'Kaveri MedTech Diagnostics is awaiting allotment verification.', time: '5h ago', unread: true, nav: 'holding-detail/HLD-2026-105' },
    { id: 'n3', title: 'Protection Inactive — Refunded', desc: 'Neptune EcoPack SME shares were not allotted; coverage did not activate.', time: '3d ago', unread: false, nav: 'holding-detail/HLD-2026-103' },
    { id: 'n4', title: 'Demo Claim Settled', desc: 'Simulated claim CLM-LG-2026-3904 for Solace BioSciences marked Settled.', time: '4w ago', unread: false, nav: 'claim-detail/HLD-2026-104' }
  ],

  loginActivity: [
    { device: 'Chrome · Windows 11', location: 'Gandhinagar / GIFT City, GJ', time: 'Today, 09:28 PM IST', status: 'Active Session' },
    { device: 'Edge · Windows 11', location: 'Ahmedabad, GJ', time: '23 Dec 2026, 04:12 PM IST', status: 'Signed Out' },
    { device: 'Safari · iOS Demo', location: 'Mumbai, MH', time: '18 Dec 2026, 10:05 AM IST', status: 'Signed Out' }
  ],

  completedSteps: [1]
};

/* 15-Step Interactive Presentation Journey */
window.DEMO_JOURNEY_STEPS = [
  { step: 1, title: 'Open AtharvIN Home', desc: 'Review KPIs, 5Y IPO stats & Claim Transparency.', nav: 'home' },
  { step: 2, title: 'Navigate to IPO Apply', desc: 'Explore Mainboard & SME IPO categories.', nav: 'ipo-main' },
  { step: 3, title: 'Select Main or SME IPO', desc: 'Compare ~₹15K Main vs ~₹2L+ SME offerings.', nav: 'ipo-sme' },
  { step: 4, title: 'Open a Sample IPO', desc: 'Inspect overview, dates, price band & risks.', nav: 'ipo-detail/main-surya-grid' },
  { step: 5, title: 'Enter Application Details', desc: 'Investor name, masked PAN, Demat & lots.', nav: 'ipo-detail/main-surya-grid' },
  { step: 6, title: 'Enable AtharvIN Insurance', desc: 'Toggle protection on to reveal terms & premium.', nav: 'ipo-detail/main-surya-grid' },
  { step: 7, title: 'Accept Terms & Conditions', desc: 'Explicitly agree to AtharvIN policy terms.', nav: 'ipo-detail/main-surya-grid' },
  { step: 8, title: 'Submit Demo Application', desc: 'Submit simulated application with AtharvIN.', nav: 'ipo-detail/main-surya-grid' },
  { step: 9, title: 'Simulate Allotment Verification', desc: 'Choose Allotted or Not Allotted outcome.', nav: 'holding-detail/HLD-2026-105' },
  { step: 10, title: 'Verify Holdings Update', desc: 'See live status badges & investment summary.', nav: 'holdings' },
  { step: 11, title: 'Simulate Listing-Day Price', desc: 'Slide listing close below or above issue price.', nav: 'holding-detail/HLD-2026-101' },
  { step: 12, title: 'Evaluate Claim Eligibility', desc: 'Auto-calculates reimbursement for drops >2%.', nav: 'claims' },
  { step: 13, title: 'Open Eligible Claim', desc: 'Inspect base vs closing price breakdown.', nav: 'claim-detail/HLD-2026-101' },
  { step: 14, title: 'Initiate Simulated Claim', desc: 'Submit claim and generate reference number.', nav: 'claim-detail/HLD-2026-101' },
  { step: 15, title: 'Track Claim Outcome', desc: 'Advance review timeline to final settlement.', nav: 'claim-detail/HLD-2026-101' }
];
