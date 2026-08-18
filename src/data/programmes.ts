export interface ProgrammeModule {
  num: string;
  title: string;
  description: string;
  topics?: string[];
}

export interface Programme {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;
  duration: string;
  format: string;
  level: string;
  modulesCount: string;
  meta: string[];
  overviewHeading: string;
  overviewBody: string;
  capabilities: string[];
  whoIsThisFor: string[];
  notDesignedFor: string;
  modules: ProgrammeModule[];
  stats: {
    label: string;
    value: string;
  }[];
  accentColor: string;
  accentBadge: string;
}

export const PROGRAMMES: Programme[] = [
  {
    id: "professional-certificate",
    slug: "professional-certificate",
    title: "Professional Certificate in Financial Markets",
    shortTitle: "Financial Markets Certificate",
    badge: "Flagship Foundation",
    tagline: "Build the judgement to navigate and interpret global financial markets.",
    description:
      "A comprehensive programme covering market structure, macroeconomics, equities, fixed income, derivatives, and institutional risk management.",
    longDescription:
      "A structured 12-week programme for professionals who want to understand financial markets through a practical, analytical, and industry-oriented curriculum designed by seasoned market practitioners.",
    duration: "12 Weeks",
    format: "Live Practicums & Case Studies",
    level: "Foundational to Intermediate",
    modulesCount: "6 Core Modules",
    meta: ["12 Weeks", "Live Learning", "Practitioner-led", "6 Core Modules"],
    overviewHeading: "Built to give you the complete market picture.",
    overviewBody:
      "The programme starts with market structure and macroeconomics — the forces that shape every asset class — before progressing into instruments, risk, and the decision-making frameworks professionals use to evaluate opportunities. Each module builds directly on the one before it, so by the end you are reasoning about markets as a connected system rather than a set of isolated topics.",
    capabilities: [
      "Market Structure & Microstructure",
      "Macroeconomic & Rates Interpretation",
      "Equity Valuation & Debt Capital Markets",
      "Derivative Pricing & Hedging Logic",
      "Portfolio Risk Management Systems",
      "Professional Market Psychology",
    ],
    whoIsThisFor: [
      "Working professionals exploring a high-conviction career transition into finance",
      "Early-career analysts and associates seeking structured markets knowledge",
      "Software engineers and data scientists entering fintech or financial institutions",
      "Corporate treasurers and consultants needing deep institutional market fluency",
    ],
    notDesignedFor:
      "Taperead is not positioned as a get-rich-quick trading course, and it will not promise guaranteed returns or overnight signals. It is built for professionals who want a genuine, rigorous understanding of how institutional financial markets operate.",
    modules: [
      {
        num: "01",
        title: "Understanding Financial Markets",
        description:
          "How markets are structured, who the participants are (dealers, buy-side, prime brokers, market makers), and how price is formed across major asset classes.",
        topics: ["Order books & auctions", "Liquidity dynamics", "Settlement & clearing infrastructure", "Participant incentives"],
      },
      {
        num: "02",
        title: "Macroeconomics & Global Markets",
        description:
          "The macroeconomic forces — central bank rates, inflation transmission, yield curves, and global growth cycles — that move capital across global markets.",
        topics: ["Monetary policy transmission", "Yield curve dynamics", "FX reserves & cross-border flows", "Economic indicator analysis"],
      },
      {
        num: "03",
        title: "Equities & Fixed Income",
        description:
          "How equity and bond markets are valued, traded, and interpreted by institutional asset managers and research desks.",
        topics: ["Discounted cash flow & multiples", "Credit spreads & duration risk", "Sovereign vs corporate debt", "Primary vs secondary issuance"],
      },
      {
        num: "04",
        title: "Derivatives & Market Instruments",
        description:
          "Core derivative instruments — futures, options, swaps, and forwards — what they are used for, and how they connect to underlying cash markets.",
        topics: ["Futures pricing & basis", "Options payoff structures", "Interest rate swaps", "Implied vs realized volatility basics"],
      },
      {
        num: "05",
        title: "Risk Management",
        description:
          "Frameworks for identifying, sizing, hedging, and managing risk across positions, asset classes, and macro regimes.",
        topics: ["Value at Risk (VaR) & Expected Shortfall", "Position sizing models", "Stress testing & tail scenarios", "Counterparty & liquidity risk"],
      },
      {
        num: "06",
        title: "Trading Psychology & Decision Making",
        description:
          "The behavioural biases, execution discipline, and decision-making patterns that separate disciplined institutional participants.",
        topics: ["Prospect theory & cognitive bias", "Execution review processes", "Trade journaling & probabilistic thinking", "Managing drawdown psychology"],
      },
    ],
    stats: [
      { label: "Completion Rate", value: "94%" },
      { label: "Live Practicums", value: "24 Hours" },
      { label: "Desk Mentorship", value: "1-on-1" },
    ],
    accentColor: "#0D9488",
    accentBadge: "text-teal bg-teal/10 border-teal/20",
  },
  {
    id: "derivatives-and-volatility",
    slug: "derivatives-and-volatility",
    title: "Applied Derivatives & Volatility Masterclass",
    shortTitle: "Derivatives & Volatility",
    badge: "Advanced Options & Greeks",
    tagline: "Master non-linear payoffs, volatility surface dynamics, and institutional hedging.",
    description:
      "An advanced deep-dive into options pricing theory, second and third-order Greeks, implied volatility surfaces, skew trading, and structured product mechanics.",
    longDescription:
      "An intensive 8-week masterclass for traders, portfolio managers, and risk analysts looking to develop sophisticated intuition for volatility as an asset class, dynamic delta-gamma hedging, and non-linear risk.",
    duration: "8 Weeks",
    format: "Simulated Labs & Greeks Engine",
    level: "Intermediate to Advanced",
    modulesCount: "6 Advanced Modules",
    meta: ["8 Weeks", "Options & Greeks", "Volatility Surface", "6 Advanced Modules"],
    overviewHeading: "Deconstruct non-linear risk and volatility dynamics.",
    overviewBody:
      "Move beyond standard Black-Scholes assumptions to understand how options desks actually price, hedge, and manage volatility. You will learn to dissect volatility smile/skew dynamics, manage high-order Greek exposures (Vanna, Volga, Charm), structure asymmetric risk-reward payoffs, and execute institutional tail-hedging strategies.",
    capabilities: [
      "Deep Volatility Surface Modeling",
      "Dynamic Delta-Neutral & Gamma Hedging",
      "Second & Third Order Greeks (Vanna, Volga, Charm)",
      "Variance Swaps & Volatility Arbitrage",
      "Structured Yield & Asymmetric Payoff Design",
      "Electronic Options Market Making Intuition",
    ],
    whoIsThisFor: [
      "Traders and asset managers looking to deploy options and volatility overlay strategies",
      "Risk managers seeking deeper mathematical and empirical understanding of non-linear exposures",
      "Quantitative analysts moving into options market making and OTC derivatives desks",
      "Finance professionals wanting to master institutional structured notes and hedging",
    ],
    notDesignedFor:
      "This programme is not for retail speculators looking for simple options tips or directional lottery tickets. It is a rigorous, quantitative and market-structure-focused study of non-linear risk, volatility trading, and institutional execution.",
    modules: [
      {
        num: "01",
        title: "Foundations of Options & Non-Linear Pricing",
        description:
          "Black-Scholes-Merton assumptions vs market reality, stochastic volatility intuition, put-call parity, and forward pricing mechanics.",
        topics: ["No-arbitrage pricing boundaries", "Implied distribution & fat tails", "Forward volatility & carry", "Dividend and borrow curve impact"],
      },
      {
        num: "02",
        title: "The Greeks Engine: First to Third Order",
        description:
          "Delta, Gamma, Vega, Theta, Rho, plus high-order sensitivity metrics (Vanna, Volga, Charm, Color, Speed) and their real-world portfolio impact.",
        topics: ["Gamma vs Theta trade-off", "Vanna-Volga pricing approximation", "Charm and weekend decay dynamics", "Greek aggregation across books"],
      },
      {
        num: "03",
        title: "The Volatility Surface & Skew Dynamics",
        description:
          "Understanding why implied volatility smiles and skews exist, term structure analysis, sticky-strike vs sticky-delta, and local volatility models.",
        topics: ["SABR model dynamics", "Skew slope and convexity", "Term structure contango vs backwardation", "Regime shifts around earnings & macro events"],
      },
      {
        num: "04",
        title: "Volatility as an Asset Class & Arbitrage",
        description:
          "Trading the spread between implied and realized volatility, variance swaps, volatility dispersion trading, and correlation products.",
        topics: ["Replicating variance portfolios", "Vol-of-vol trading", "Dispersion between index and single-stock options", "Convexity monetization"],
      },
      {
        num: "05",
        title: "Institutional Hedging & Structured Payoffs",
        description:
          "Designing collar overlays, barrier options, autocallable notes, and dynamic tail-risk protection for multi-asset portfolios.",
        topics: ["Zero-cost collars with skew monetization", "Asymmetric tail hedging", "Autocallable structure breakdown", "Knock-in/knock-out barriers"],
      },
      {
        num: "06",
        title: "Electronic Execution & Market Making",
        description:
          "How electronic options market makers quote spreads, manage inventory, delta-hedge automatically, and navigate toxic flow.",
        topics: ["Automated quote generation", "Inventory risk bounds", "Adverse selection in options routing", "RFQ & block liquidity management"],
      },
    ],
    stats: [
      { label: "Lab Simulations", value: "18 Models" },
      { label: "Greeks Engines", value: "Python / Excel" },
      { label: "Cohort Cap", value: "25 Seats" },
    ],
    accentColor: "#0284C7",
    accentBadge: "text-cyan bg-cyan/10 border-cyan/20",
  },
  {
    id: "quantitative-trading",
    slug: "quantitative-trading",
    title: "Quantitative Trading & Systematic Strategies",
    shortTitle: "Quantitative Trading",
    badge: "Systematic & Algorithmic",
    tagline: "Build research pipelines, statistical arbitrage engines, and robust execution models.",
    description:
      "A code-forward programme on statistical arbitrage, factor engineering, order book microstructure, backtesting rigour, and risk parity portfolio allocation.",
    longDescription:
      "A 10-week intensive curriculum for quantitative developers, data scientists, and algorithmic traders focused on the end-to-end lifecycle of systematic alpha generation and institutional risk architecture.",
    duration: "10 Weeks",
    format: "Python Research & Backtest Lab",
    level: "Intermediate to Advanced",
    modulesCount: "6 Technical Modules",
    meta: ["10 Weeks", "Systematic Alpha", "Python Lab", "6 Technical Modules"],
    overviewHeading: "Turn raw market data into institutional systematic strategies.",
    overviewBody:
      "Learn the exact methodologies quantitative hedge funds and proprietary trading desks use to identify statistical inefficiencies, clean high-frequency tick and order book data, prevent backtest overfitting, and size positions using mathematical risk models. From signal ideation to live risk controls, you will build an end-to-end algorithmic research framework.",
    capabilities: [
      "Level-2 & Level-3 Order Book Microstructure",
      "Cross-Sectional & Time-Series Factor Engineering",
      "Cointegration & Statistical Arbitrage Systems",
      "Deflated Sharpe Ratio & Overfitting Prevention",
      "Hierarchical Risk Parity & Covariance Shrinkage",
      "Algorithmic Execution (TWAP, VWAP, Almgren-Chriss)",
    ],
    whoIsThisFor: [
      "Quantitative developers, data scientists, and engineers building automated trading systems",
      "Traditional discretionary traders transitioning to systematic and rules-based processes",
      "Financial engineers seeking production-level alpha generation and portfolio optimization skills",
      "Graduates in STEM fields aiming for quant research roles at top trading firms",
    ],
    notDesignedFor:
      "This programme is not an introduction to basic Python syntax or a magical automated bot tutorial. It is designed for learners with programming foundation who wish to master statistical rigor, econometric modeling, and high-integrity quantitative finance.",
    modules: [
      {
        num: "01",
        title: "Market Microstructure & Order Book Dynamics",
        description:
          "Limit order books (LOB), message flow, order book imbalance (OBI), trade classification algorithms, and market impact fundamentals.",
        topics: ["L2/L3 data reconstruction", "Order book imbalance signals", "Spread decomposition & toxic flow", "Auction mechanics & closing cross"],
      },
      {
        num: "02",
        title: "Alpha Research & Factor Engineering",
        description:
          "Systematic feature extraction from price, volume, cross-asset momentum, mean-reversion, and macroeconomic alternative datasets.",
        topics: ["Information Coefficient (IC) & decay", "Cross-sectional ranking models", "Factor orthogonality & neutralization", "Turnover vs alpha trade-offs"],
      },
      {
        num: "03",
        title: "Statistical Arbitrage & Pairs Trading",
        description:
          "Cointegration testing (Engle-Granger, Johansen), Kalman filter dynamic hedge ratios, spread mean-reversion, and multi-asset basket stat-arb.",
        topics: ["Stationarity & unit root tests", "Kalman filtering for rolling betas", "Half-life of mean-reversion estimation", "Z-score execution boundaries"],
      },
      {
        num: "04",
        title: "High-Integrity Backtesting & Overfitting Defense",
        description:
          "Preventing look-ahead bias, survivorship bias, data snooping, and employing Combinatorial Purged Cross-Validation (CPCV) and Deflated Sharpe Ratios.",
        topics: ["Purged & embargoed K-fold CV", "Multiple hypothesis testing corrections", "Transaction cost & slippage modeling", "Capacity & market impact curves"],
      },
      {
        num: "05",
        title: "Portfolio Optimization & Risk Parity",
        description:
          "Modern portfolio theory limitations, Ledoit-Wolf covariance shrinkage, Hierarchical Risk Parity (HRP), and drawdown constraint allocation.",
        topics: ["Covariance matrix conditioning", "Risk budgeting & equal risk contribution", "HRP tree clustering algorithms", "Maximum drawdown controls"],
      },
      {
        num: "06",
        title: "Algorithmic Execution & Production Architecture",
        description:
          "Optimal execution schedules (TWAP, VWAP, POV, Almgren-Chriss optimal liquidation), order routing, and live risk guardrails.",
        topics: ["Almgren-Chriss optimal execution", "Passive vs aggressive routing decisions", "Kill-switch & circuit breaker design", "Production latency architecture"],
      },
    ],
    stats: [
      { label: "Code Repositories", value: "8 Provided" },
      { label: "Backtested Strategies", value: "6 Built" },
      { label: "Tech Stack", value: "Python / Polars" },
    ],
    accentColor: "#2563EB",
    accentBadge: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  },
];

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}
