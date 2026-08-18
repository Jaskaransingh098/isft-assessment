import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const LAB_STACK = [
  {
    category: "Microstructure & Order Book",
    tools: ["Level-2 / L3 Tick Replay Engine", "Order Book Imbalance (OBI) Lab", "Almgren-Chriss Liquidation Sim"],
    description: "Realistic multi-venue matching engine simulating latency, slippage, and queue priority dynamics.",
  },
  {
    category: "Derivatives & Volatility Lab",
    tools: ["SABR Volatility Surface Solver", "Vanna-Volga Pricing Models", "Dynamic Delta-Gamma Risk Engine"],
    description: "Interactive real-time numerical solvers for pricing exotic Greeks, variance swaps, and barrier payoffs.",
  },
  {
    category: "Quantitative Alpha Architecture",
    tools: ["Polars / NumPy High-Throughput Pipelines", "VectorBT / CPCV Cross-Validation", "Hierarchical Risk Parity (HRP) Optimizer"],
    description: "High-integrity production backtesting frameworks eliminating look-ahead bias and data snooping.",
  },
];

const ECOSYSTEM_PARTNERS = [
  { name: "CHICAGO TRADING LABS", type: "Simulation Infrastructure" },
  { name: "QUANTCONNECT RESEARCH", type: "Algorithmic Platform" },
  { name: "MARKET REPLAY ENGINE", type: "Historical Tick Data" },
  { name: "GLOBAL ASSET NETWORK", type: "Placement Partner" },
  { name: "ALPHA DESK RECRUITING", type: "Talent Partner" },
  { name: "FINANCIAL DATA LABS", type: "Microstructure Feeds" },
];

export default function IndustryPartners() {
  return (
    <section id="infrastructure" className="scroll-mt-20 px-2 sm:px-4 lg:px-6 py-12 md:py-20 bg-cream-dim/30 border-y border-navy/10">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                Lab Infrastructure & Tooling
              </span>
              <h2 className="font-display text-[32px] sm:text-[42px] font-medium leading-[1.12] text-navy">
                Institutional stack. Zero toy examples.
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-slate">
              Students build, backtest, and stress-test on the same open-source and proprietary infrastructure deployed by quantitative hedge funds and electronic market makers.
            </p>
          </div>
        </Reveal>

        {/* 3 Tech Stack Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LAB_STACK.map((pillar, idx) => (
            <Reveal key={pillar.category} delay={idx * 70} className="flex">
              <div className="card-hover-effect flex w-full flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-7 shadow-2xs">
                <div className="flex flex-col gap-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-dark">
                    Pillar 0{idx + 1}
                  </span>
                  <h3 className="font-display text-[19px] font-bold text-navy">
                    {pillar.category}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2 border-t border-navy/8 pt-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate font-semibold">
                    Core Technologies & Modules:
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {pillar.tools.map((tool) => (
                      <div key={tool} className="flex items-center gap-2 text-[12.5px] text-navy font-medium">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal shrink-0" />
                        <span>{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Partner / Ecosystem Strip */}
        <Reveal delay={120}>
          <div className="rounded-2xl border border-navy/10 bg-cream p-6 md:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-navy/8 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate font-semibold">
                Industry Data & Institutional Hiring Ecosystem
              </span>
              <span className="font-mono text-[11px] text-teal-dark font-medium">
                Verified Placement Pipeline
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {ECOSYSTEM_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex flex-col items-center justify-center p-3.5 rounded-xl border border-navy/6 bg-cream-dim/40 text-center"
                >
                  <span className="font-mono text-[11.5px] font-bold text-navy tracking-tight">
                    {partner.name}
                  </span>
                  <span className="text-[10px] text-slate-light font-mono mt-1">
                    {partner.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
