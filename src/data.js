// ─────────────────────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the portfolio;
// components only read from it.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Dev Golakiya',
  first: 'Dev',
  last: 'Golakiya',
  initials: 'DG',
  location: 'Amherst, Massachusetts',
  status:
    'open to quant research, quant trading, data science and software engineering roles',
  email: 'devgolakiya07@gmail.com',
  github: 'https://github.com/Dev2943',
  githubHandle: 'Dev2943',
  linkedin: 'https://www.linkedin.com/in/devgolakiya',
  linkedinHandle: 'devgolakiya',
  resume: '/Dev-Golakiya-Resume.pdf',
  updated: 'Dec 2026',
};

// Hero highlight chip (set to null to hide)
export const heroChip = {
  tag: 'Open source',
  text: 'Contributor to CVXPY (Stanford) — portfolio optimization & solver validation',
  short: 'CVXPY contributor',
  href: '#open-source',
};

// Market colors: trend = direction of the change (▲ up / ▼ down),
// good = whether that's a good outcome (green) or a loss/risk (red).
// Leave both out for neutral numbers.

// Readout panel under the hero (keep to three)
export const readouts = [
  { v: '14.8M', sup: '+', l: 'orders/sec through a C++20 matching engine', trend: 'up', good: true },
  { v: '24', sup: '%', l: 'lower Expected Shortfall via CDS hedging', trend: 'down', good: true },
  { v: '2', sup: '', l: 'open-source libraries: mlpack and CVXPY' },
];

// Scrolling organization strip
export const orgs = [
  { name: 'JSimple', letter: 'J' },
  { name: 'Google Summer of Code', letter: 'G', tag: 'GSoC 2025' },
  { name: 'mlpack', letter: 'm', tag: 'NumFOCUS' },
  { name: 'CVXPY', letter: 'C', tag: 'Stanford' },
  { name: 'Andor Luxury', letter: 'A' },
  { name: 'ISRO', letter: 'I' },
  { name: 'UMass Amherst', letter: 'U' },
  { name: 'Adani University', letter: 'A' },
];

export const about = {
  // **text** renders bold
  statement:
    'I like problems where the math has to survive contact with production: pricing models checked against **closed forms**, risk numbers **backtested** before anyone trusts them, and C++ hot paths **profiled until the tail latency stops moving**. I came to quant through data, building ETL for satellite observations at **ISRO** and customer models at **Andor Luxury**. Most recently I built retrieval systems at **JSimple** and numerically robust code for **mlpack** and **CVXPY**.',
  offClock: ['Chess', 'FPS games', 'FC Barcelona', 'Formula 1'],
};

// ── Projects ────────────────────────────────────────────────────────────────
// cat: one of the keys in projectFilters. featured: shown first, larger.
// github: null hides the Code link. demo: null hides the Live link.
export const projectFilters = [
  { key: 'all', label: 'All' },
  { key: 'trading', label: 'Trading systems' },
  { key: 'research', label: 'Research' },
  { key: 'derivatives', label: 'Derivatives' },
  { key: 'risk', label: 'Risk & credit' },
  { key: 'ml', label: 'ML & data' },
];

export const projects = [
  {
    id: 'matching-engine',
    featured: true,
    cat: 'trading',
    title: 'Low-Latency Matching Engine & Exchange Simulator',
    summary:
      'C++20 exchange with an order gateway, price-time-priority matching, self-match prevention and a sequenced market-data feed. The hot path is allocation-free: a three-level bitmap gives O(1) best bid/ask and orders are 32-byte cache-aligned records. Profiling cut worst-case latency 78× (113 µs → 1.4 µs).',
    kpis: [
      { v: '14.8M', l: 'orders/sec', trend: 'up', good: true },
      { v: '49.5 ns', l: 'median match' },
      { v: '762K', l: 'test assertions' },
    ],
    tags: ['C++20', 'Low latency', 'Market microstructure', 'ITCH feed', 'WebSocket'],
    github: 'https://github.com/Dev2943/matching-engine',
    demo: 'https://matching-engine-tau-neon.vercel.app/',
  },
  {
    id: 'predictive-trading-lab',
    featured: true,
    cat: 'trading',
    title: 'Predictive Trading Lab',
    summary:
      'Deterministic C++23 trading engine (57k lines, 34 libraries) served through a FastAPI gateway and a Next.js research workstation. Writes are applied as commands between events by one driver thread and reads come from immutable snapshots, so the engine stays reproducible under concurrent load: one config fingerprint matches across GCC, Clang and sanitized builds.',
    kpis: [
      { v: '990', l: 'tests' },
      { v: '57K', l: 'lines of C++23' },
      { v: '1', l: 'fingerprint across builds' },
    ],
    tags: ['C++23', 'pybind11', 'FastAPI', 'Next.js', 'Docker'],
    github: 'https://github.com/Dev2943/predictive-trading-lab',
    demo: 'https://predictive-trading-lab.vercel.app',
  },
  {
    id: 'credit-system',
    featured: true,
    cat: 'risk',
    title: 'Integrated Credit Portfolio Analytics & Trading System',
    summary:
      'Four-layer credit stack: Merton and Black-Cox structural default models, a Gaussian-copula engine for correlated defaults, an SLSQP optimizer that minimizes tail risk under a budget, and an LLM agent that writes grounded desk briefings. Validated against real CDS spreads for three public issuers.',
    kpis: [
      { v: '$7.5M → $43M', l: '99.9% loss, ρ 0 → 0.5', trend: 'up', good: false },
      { v: '−24%', l: 'Expected Shortfall', trend: 'down', good: true },
      { v: '44', l: 'tests' },
    ],
    tags: ['Python', 'SciPy', 'Gaussian copula', 'CDS pricing', 'SLSQP'],
    github: 'https://github.com/Dev2943/credit-system',
    demo: 'https://credit-system-theta.vercel.app/',
  },
  {
    id: 'stock-market-dashboard',
    cat: 'risk',
    title: 'Quantitative Market Analysis Platform',
    summary:
      'Nine-tab platform combining VaR/ES (historical, parametric, Monte Carlo), Black-Scholes pricing with five Greeks, and Fama-French four-factor regression with rolling backtests and 2008/COVID stress tests. Containerized with Docker.',
    kpi: { v: '9.3×', l: 'peak 2008 drawdown vs. VaR in stress replay', trend: 'up', good: false },
    tags: ['Python', 'Streamlit', 'Docker', 'Vercel'],
    github: 'https://github.com/Dev2943/stock-market-dashboard',
    demo: 'https://stock-market-dashboard-peach.vercel.app',
  },
  {
    id: 'funding-basis',
    cat: 'research',
    title: 'Crypto Funding-Rate Basis Research',
    summary:
      'Tests whether the long-spot / short-perpetual basis trade survives real costs, using OKX data across five assets, strict no-lookahead signals and four-leg fee and slippage accounting. It does not: net returns go negative at taker fees, and the edge only appears below ~0.05% round-trip execution cost.',
    kpi: { v: '~0.05%', l: 'break-even round-trip cost' },
    tags: ['Python', 'pandas', 'Backtesting', 'Transaction costs'],
    github: 'https://github.com/Dev2943/crypto-basis',
    demo: 'https://crypto-basis.vercel.app/',
  },
  {
    id: 'monoculture-risk',
    cat: 'research',
    title: 'Monoculture Risk: Fragility from AI Model Convergence',
    summary:
      'Agent-based market of momentum and mean-reversion traders with a tunable strategy-diversity parameter. Across 630 simulations, max drawdown deepens from −3% to −11% and action synchronization rises from 53% to 99% as diversity collapses. I tested for a sharp phase transition and reported the gradual acceleration I actually found.',
    kpi: { v: '630', l: 'simulations (21 levels × 30 seeds)' },
    tags: ['Python', 'Agent-based modeling', 'Systemic risk'],
    github: 'https://github.com/Dev2943/monoculture-risk',
    demo: 'https://monoculture-risk.vercel.app/',
  },
  {
    id: 'factor-model',
    cat: 'research',
    title: 'Multi-Factor Equity Model',
    summary:
      'Fama-French four-factor regressions with Newey-West errors and a 12-1 momentum backtest on 31 US large caps. Found the small-universe errors-in-variables problem (15× inflated premium) and fixed it with portfolio-sorted Fama-MacBeth.',
    kpi: { v: '0.73', l: "correlation with Ken French's MOM factor" },
    tags: ['Python', 'statsmodels', 'Fama-MacBeth'],
    github: 'https://github.com/Dev2943/factor-model',
    demo: 'https://factor-model.vercel.app/',
  },
  {
    id: 'costco-dcf-model',
    cat: 'research',
    title: 'Costco Three-Statement Model & DCF',
    summary:
      'Fully linked three-statement model from FY2024 SEC filings, projected five years, with a CAPM-WACC DCF. A reverse DCF shows the market implies 6.3% perpetual growth, which is effectively a price on the membership annuity.',
    kpi: { v: '6.3%', l: 'market-implied perpetual growth' },
    tags: ['Excel', 'DCF', 'Valuation'],
    github: 'https://github.com/Dev2943/costco-dcf-model',
    demo: 'https://costco-dcf-model.vercel.app/',
  },
  {
    id: 'tree-pricer',
    cat: 'derivatives',
    title: 'American Options Pricer',
    summary:
      'Prices American options with CRR binomial trees and Longstaff-Schwartz least-squares Monte Carlo, plus basket extensions. Both methods agree to the cent on the American put, and the early-exercise premium is quantified where Black-Scholes has no closed form.',
    kpi: { v: '$0.52', l: 'early-exercise premium, ATM put', trend: 'up', good: true },
    tags: ['Python', 'Binomial trees', 'LSM Monte Carlo'],
    github: 'https://github.com/Dev2943/tree-pricer',
    demo: 'https://tree-pricer.vercel.app',
  },
  {
    id: 'bsm-pricer',
    cat: 'derivatives',
    title: 'Black-Scholes Options Pricer',
    summary:
      'Closed-form European pricer with all five Greeks verified against finite differences to 1e-5, and a Newton-Raphson implied-vol solver with bisection fallback that recovers the SPY volatility smile.',
    kpi: { v: '79', l: 'passing tests' },
    tags: ['Python', 'SciPy', 'Greeks', 'Implied vol'],
    github: 'https://github.com/Dev2943/bsm-pricer',
    demo: 'https://bsm-pricer.vercel.app/',
  },
  {
    id: 'mc-pricer',
    cat: 'derivatives',
    title: 'Monte Carlo Options Pricer',
    summary:
      'Risk-neutral GBM pricing for European, Asian and barrier options. Control variates cut variance ~85%; stacking antithetic and control variates turned out worse than control alone.',
    kpi: { v: '~85%', l: 'variance reduction', trend: 'down', good: true },
    tags: ['Python', 'NumPy', 'Variance reduction'],
    github: 'https://github.com/Dev2943/mc-pricer',
    demo: 'https://mc-pricer.vercel.app/',
  },
  {
    id: 'var-calculator',
    cat: 'risk',
    title: 'VaR & Expected Shortfall Calculator',
    summary:
      'Three VaR/ES methods on a SPY/TLT/GLD portfolio with Kupiec and Christoffersen backtests over 4,884 days. Historical VaR passes Kupiec but fails independence: the volatility-clustering failure mode of 2008.',
    kpi: { v: '7–9×', l: 'stress loss vs. daily VaR', trend: 'up', good: false },
    tags: ['Python', 'Backtesting', 'Stress testing'],
    github: 'https://github.com/Dev2943/var-calculator',
    demo: 'https://var-calculator-puce.vercel.app/',
  },
  {
    id: 'card-analytics',
    cat: 'risk',
    title: 'Credit Card Portfolio Analytics',
    summary:
      'Consumer-credit pipeline on 30,000 cardholders: behavioral features, K-means segmentation, default models with a fair-lending disparate-impact check, and risk-adjusted KPIs (EL = PD × EAD × LGD).',
    kpi: { v: '0.78', l: 'ROC-AUC, gradient boosting' },
    tags: ['Python', 'scikit-learn', 'Credit risk'],
    github: 'https://github.com/Dev2943/card-analytics',
    demo: 'https://card-analytics.vercel.app',
  },
  {
    id: 'covid-healthcare-analytics',
    cat: 'ml',
    title: 'COVID-19 Healthcare Analytics',
    summary:
      'Dash dashboard across 248 countries with Prophet forecasting and a Monte Carlo "Case-at-Risk" tail metric for hospital surge planning.',
    kpi: { v: '1,000', l: 'simulated outbreak paths per forecast' },
    tags: ['Python', 'Prophet', 'Dash', 'Docker'],
    github: 'https://github.com/Dev2943/covid-healthcare-analytics',
    demo: 'https://covid-healthcare-analytics.vercel.app',
  },
  {
    id: 'restaurant-sentiment-analyzer',
    cat: 'ml',
    title: 'Restaurant Sentiment Analyzer',
    summary:
      'NLP pipeline combining VADER, TextBlob and an ensemble of Naive Bayes, logistic regression and SVM classifiers, with topic modeling across restaurants.',
    kpi: { v: '85%+', l: 'classification accuracy', trend: 'up', good: true },
    tags: ['Python', 'NLP', 'scikit-learn'],
    github: 'https://github.com/Dev2943/restaurant-sentiment-analyzer',
    demo: 'https://dev2943-restaurant-sentiment-analyzer.streamlit.app',
  },
];

// ── Experience ──────────────────────────────────────────────────────────────
// start/end as 'YYYY-MM'. type drives the filter chips.
export const experienceFilters = [
  { key: 'all', label: 'All' },
  { key: 'ds', label: 'Data science' },
  { key: 'oss', label: 'Open source' },
  { key: 'research', label: 'Research' },
];

export const experience = [
  {
    id: 'jsimple',
    org: 'JSimple',
    letter: 'J',
    role: 'Data Science Intern',
    place: 'Hartford, CT',
    start: '2026-06',
    end: '2026-08',
    type: 'ds',
    sig: '92% grounding accuracy',
    points: [
      'Built a RAG document Q&A system with **GPT-4o** and **FastAPI**, measuring grounding accuracy at **92%** across 100 labeled queries with precision-recall evaluation.',
      'Ran controlled experiments on retrieval thresholds, chunk overlap and prompt configurations using A/B comparison on held-out test sets.',
      'Designed a vector retrieval pipeline with LangChain and Hugging Face embeddings, indexing **500+ documents** into **3,000+ chunks** in ChromaDB.',
      'Integrated Velzora.ai with Zendesk and Salesforce pipelines, automating SLA metrics, ticket classification and CRM lead capture across 4 workflows.',
    ],
  },
  {
    id: 'gsoc',
    org: 'Google Summer of Code · mlpack',
    letter: 'G',
    role: 'Open Source Developer (NumFOCUS)',
    place: 'Remote',
    start: '2025-06',
    end: '2025-08',
    type: 'oss',
    sig: '730+ lines C++ · 860+ assertions',
    points: [
      "Implemented a numerically robust **RobustScaler** in **730+ lines of C++** for mlpack's machine-learning library.",
      'Matched scikit-learn outputs to within **1e-5** across all edge cases using median/IQR normalization.',
      'Wrote **860+ unit-test assertions** covering boundary conditions, sparse matrices and cross-validated scaler correctness.',
      "Authored mlpack's first feature-scaling guide, covering 7 normalization methods with runnable benchmarks.",
    ],
  },
  {
    id: 'andor',
    org: 'Andor Luxury',
    letter: 'A',
    role: 'Data Science Intern',
    place: 'New York, NY',
    start: '2025-06',
    end: '2025-08',
    type: 'ds',
    sig: '14% of customers → 46% of revenue',
    points: [
      'Developed statistical segmentation and CLV models on **1M+ transaction records** using distributional analysis and clustering.',
      'Identified a cohort of **14% of customers** generating **46% of revenue**, lifting targeted conversion **8–10%**.',
      'Trained a time-series demand forecast with seasonal decomposition and scenario analysis, improving accuracy **15–18%**.',
    ],
  },
  {
    id: 'isro',
    org: 'ISRO',
    letter: 'I',
    role: 'Research Intern',
    place: 'Ahmedabad, India',
    start: '2024-01',
    end: '2024-05',
    type: 'research',
    sig: '50,000+ satellite observations',
    points: [
      'Built automated ETL pipelines in Python (pandas, NumPy, scikit-learn) to ingest and clean **50,000+ EOS-series satellite observations**.',
      'Analyzed sea-surface temperature, salinity and chlorophyll across a year of data, producing heatmaps for marine research.',
    ],
  },
  {
    id: 'adani-research',
    org: 'Adani University',
    letter: 'A',
    role: 'Research Intern',
    place: 'Ahmedabad, India',
    start: '2023-04',
    end: '2023-12',
    type: 'research',
    sig: 'GNN + RL circuit optimization',
    points: [
      'Designed a **graph neural network and reinforcement learning** framework to optimize digital logic circuits for power, performance and area.',
      'Automated Verilog synthesis and PPA benchmarking in a reproducible Python pipeline.',
    ],
  },
];

// ── Open source ─────────────────────────────────────────────────────────────
export const openSource = [
  {
    id: 'cvxpy',
    org: 'Stanford',
    name: 'CVXPY',
    what: 'Convex optimization library (Python)',
    when: 'May – Aug 2026',
    points: [
      'Engineered post-solve validation: primal feasibility and constraint-residual checks across 3 solver configurations, with regression tests for numerical edge cases and tolerance thresholds.',
      'Developed 3 portfolio-optimization examples with budget constraints, exposure limits and risk controls, and documented solver tolerances for reproducibility.',
    ],
    href: 'https://github.com/cvxpy/cvxpy',
    label: 'cvxpy/cvxpy',
  },
  {
    id: 'mlpack',
    org: 'NumFOCUS · Google Summer of Code',
    name: 'mlpack',
    what: 'C++ machine-learning library',
    when: 'Jun – Aug 2025',
    points: [
      'Added a RobustScaler (730+ lines of C++) matching scikit-learn to 1e-5, with 860+ unit-test assertions.',
      "Wrote the library's first feature-scaling guide: 7 normalization methods with runnable benchmarks.",
    ],
    href: 'https://github.com/mlpack/mlpack',
    label: 'mlpack/mlpack',
  },
];

// ── Skills ──────────────────────────────────────────────────────────────────
export const skills = [
  {
    group: 'Quantitative methods',
    icon: 'sigma',
    items: [
      'Probability theory', 'Statistical inference', 'Time-series analysis', 'Monte Carlo simulation',
      'Convex optimization', 'Stochastic processes', 'Regression analysis', 'Hypothesis testing',
      'Bayesian methods', 'Maximum likelihood',
    ],
  },
  {
    group: 'Financial engineering',
    icon: 'chart',
    items: [
      'Black-Scholes & Greeks', 'Binomial / LSM pricing', 'Mean-variance optimization', 'SLSQP',
      'VaR / CVaR / ES', 'Merton & Black-Cox', 'Gaussian copulas', 'Fama-French factors', 'Backtesting',
      'Market microstructure',
    ],
  },
  {
    group: 'Programming & tools',
    icon: 'code',
    items: [
      'Python', 'C++ (STL, templates)', 'SQL', 'R', 'NumPy', 'SciPy', 'pandas', 'statsmodels',
      'scikit-learn', 'CVXPY', 'Git', 'Linux', 'Jupyter',
    ],
  },
  {
    group: 'Data & infrastructure',
    icon: 'stack',
    items: [
      'ETL pipelines', 'Market data (yfinance, OKX)', 'REST APIs', 'FastAPI', 'Apache Spark',
      'Docker', 'GCP (Cloud Run)', 'AWS', 'Streamlit', 'Plotly',
    ],
  },
];

// ── Education ───────────────────────────────────────────────────────────────
export const education = [
  {
    school: 'University of Massachusetts Amherst',
    letter: 'U',
    degree: 'M.S. Business Analytics · GPA 3.9 / 4.0',
    place: 'Amherst, MA',
    when: 'Jan 2025 – Dec 2026',
    course:
      'Statistical Methods, Machine Learning, Convex Optimization, Time-Series Analysis, Computational Methods, Stochastic Processes',
  },
  {
    school: 'Adani University',
    letter: 'A',
    degree: 'B.S. Computer & Information Science · GPA 3.8 / 4.0',
    place: 'Gujarat, India',
    when: 'Aug 2020 – Aug 2024',
    course:
      'Probability & Statistics, Linear Algebra, Differential Equations, Data Structures & Algorithms, Numerical Methods',
  },
];

// Navigation (id must match a section id)
export const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open source' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];
