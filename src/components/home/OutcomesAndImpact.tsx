import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const KEY_METRICS = [
  { value: "87%", label: "6-Month Target Role Placement", note: "Across alumni seeking active transition" },
  { value: "$145k", label: "Average Post-Completion Base", note: "Mid-to-senior quantitative and trading roles" },
  { value: "1,200+", label: "Global Alumni Network", note: "Stationed across London, NYC, Singapore, Chicago" },
  { value: "100%", label: "Verified Capstone Portfolio", note: "Audited by working desk practitioners" },
];

const ALUMNI_STORIES = [
  {
    name: "Vikram P.",
    prior: "Senior Software Engineer (Fintech Backend)",
    outcome: "Quantitative Trader • Systematic Prop Firm (Chicago)",
    programme: "Quantitative Trading & Systematic Strategies",
    quote:
      "I had strong Python and systems architecture skills, but zero market microstructure or econometric rigor. Taperead taught me how order books actually behave, how to avoid backtest overfitting, and how to speak the language of quant PMs in interviews.",
    timeframe: "Transitioned in 4.5 months",
  },
  {
    name: "Claire M.",
    prior: "Credit Risk Analyst (Regional Commercial Bank)",
    outcome: "Volatility Derivatives Structurer • Tier-1 Investment Bank (London)",
    programme: "Applied Derivatives & Volatility Masterclass",
    quote:
      "Before the masterclass, non-linear Greeks and volatility surfaces felt like abstract math formulas. Building real SABR models, dynamic hedging engines, and dispersion strategies gave me instant credibility in desk interviews.",
    timeframe: "Transitioned in 3 months",
  },
  {
    name: "Arjun K.",
    prior: "Management Consultant (Big 4 Advisory)",
    outcome: "Macro Rates & FX Research Analyst • Global Asset Manager (NYC)",
    programme: "Professional Certificate in Financial Markets",
    quote:
      "The connected curriculum is what sets Taperead apart. Learning how central bank balance sheets, yield curve slope, and cross-border currency flows interact gave me the high-conviction market perspective needed for institutional research.",
    timeframe: "Transitioned in 5 months",
  },
];

export default function OutcomesAndImpact() {
  return (
    <section id="outcomes" className="scroll-mt-20 px-2 sm:px-4 lg:px-6 py-12 md:py-20">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-navy/10 pb-8">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                Verified Outcomes
              </span>
              <h2 className="font-display text-[32px] sm:text-[42px] font-medium leading-[1.12] text-navy">
                Tangible career transformation.
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-slate">
              Taperead is measured by one standard: whether our graduates possess the market judgement, quantitative precision, and institutional fluency to succeed on active desks.
            </p>
          </div>
        </Reveal>

        {/* 4 Metric Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 50} className="flex">
              <div className="card-hover-effect flex w-full flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6 shadow-2xs">
                <div>
                  <span className="font-display text-[34px] sm:text-[38px] font-bold text-navy">
                    {metric.value}
                  </span>
                  <h3 className="font-mono text-[12px] uppercase tracking-wider text-teal-dark font-semibold mt-1">
                    {metric.label}
                  </h3>
                </div>
                <p className="text-[12px] text-slate mt-4 border-t border-navy/8 pt-3">
                  {metric.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3 Detailed Alumni Transition Case Studies */}
        <div className="flex flex-col gap-5 pt-2">
          <Reveal>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate font-semibold">
                Alumni Transition Case Studies
              </span>
              <Link
                href="/contact"
                className="font-mono text-[11px] text-teal-dark font-semibold hover:underline"
              >
                Request Alumni Case Study Dossier ↗
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ALUMNI_STORIES.map((story, idx) => (
              <Reveal key={story.name} delay={idx * 70} className="flex">
                <div className="card-hover-effect flex w-full flex-col justify-between rounded-2xl border border-navy/12 bg-cream p-7 shadow-xs">
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[18px] font-bold text-navy">
                        {story.name}
                      </span>
                      <span className="rounded-full bg-teal/10 px-2.5 py-0.5 font-mono text-[10px] text-teal-dark font-semibold">
                        {story.timeframe}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1 rounded-xl bg-cream-dim/50 p-3 text-[12px] border border-navy/6">
                      <div className="text-slate">
                        <span className="font-semibold text-navy">From:</span> {story.prior}
                      </div>
                      <div className="text-teal-dark font-medium">
                        <span className="font-semibold text-navy">To:</span> {story.outcome}
                      </div>
                    </div>

                    <p className="text-[13px] leading-relaxed text-slate italic pt-1">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-navy/8 pt-3 text-[11px] font-mono text-slate">
                    Track: <span className="font-semibold text-navy">{story.programme}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
