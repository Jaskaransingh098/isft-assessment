import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const dimensions = [
  { num: "01", label: "Market Structure & Microstructure", desc: "How orders match, who provides liquidity, and price formation." },
  { num: "02", label: "Macroeconomic Drivers & Central Banks", desc: "Rates, inflation transmission, and cross-border currency flows." },
  { num: "03", label: "Instruments & Non-Linear Payoffs", desc: "Equities, sovereign debt, options surface, and variance swaps." },
  { num: "04", label: "Institutional Risk Architecture", desc: "VaR, stress tests, position sizing, and drawdown constraints." },
  { num: "05", label: "Execution & Decision Discipline", desc: "Probabilistic trade management and systematic guardrails." },
];

export default function Introduction() {
  return (
    <section className="px-2 sm:px-4 lg:px-6 py-12 md:py-20">
      <Container>
        <Reveal>
          <div className="card-hover-effect rounded-[32px] border border-navy/10 bg-cream p-8 md:p-14 shadow-xs">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 items-center">
              {/* Left Column */}
              <div className="flex flex-col gap-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan font-semibold w-fit">
                  Core Philosophy
                </span>
                <h2 className="text-balance font-display text-[32px] sm:text-[42px] font-medium leading-[1.12] text-navy">
                  Markets reward understanding before execution.
                </h2>
                <p className="text-[15px] leading-[1.8] text-slate">
                  Financial markets are rarely won through isolated indicators or retail shortcuts. They reward the professional who understands market mechanics, macroeconomic forces, non-linear risk, and portfolio sizing.
                </p>
                <div className="rounded-2xl border border-teal/20 bg-teal/5 p-4 text-[13px] text-navy flex items-center gap-3">
                  <span className="text-[18px]">💡</span>
                  <span>Structure first, technique second — building enduring market judgement.</span>
                </div>
              </div>

              {/* Right Column: 5 Dimensions Bento List */}
              <div className="flex flex-col gap-2.5">
                {dimensions.map((item) => (
                  <div
                    key={item.num}
                    className="flex items-center justify-between rounded-xl border border-navy/8 bg-cream-dim/50 p-4 transition-all hover:bg-cream-dim/90 hover:border-navy/15"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-[11px] font-mono font-bold text-teal">
                        {item.num}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-display text-[15px] font-semibold text-navy">
                          {item.label}
                        </span>
                        <span className="text-[12px] text-slate line-clamp-1">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                    <span className="text-slate-light font-mono text-[11px]">0{item.num}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
