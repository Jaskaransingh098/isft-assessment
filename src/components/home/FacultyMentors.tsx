import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const FACULTY_MEMBERS = [
  {
    name: "Marcus Vance",
    role: "Lead Instructor • Macro Rates & Market Structure",
    former: "Former VP Macro Trading, Goldman Sachs London",
    experience: "14+ Years Desk Experience",
    bio: "Managed G10 rates and sovereign bond execution books through multiple central bank monetary cycles and market dislocations.",
    specialties: ["G10 Rates & Yield Curves", "Central Bank Transmission", "Cross-Asset Liquidity"],
    credentials: "MSc Mathematical Finance (Oxford)",
  },
  {
    name: "Dr. Elena Rostova",
    role: "Lead Instructor • Quantitative & Systematic Trading",
    former: "Former Senior Quantitative Researcher, Citadel Securities",
    experience: "11+ Years Systematic Alpha",
    bio: "Architect of statistical arbitrage models and automated microstructure execution algorithms across European and US equities.",
    specialties: ["Stat-Arb & Cointegration", "L2/L3 Order Book Microstructure", "Combinatorial Backtesting"],
    credentials: "PhD Econometrics & Machine Learning (Imperial College)",
  },
  {
    name: "Julian Chen",
    role: "Lead Instructor • Applied Volatility & Derivatives",
    former: "Former Head of Exotic Options Trading, Barclays Capital",
    experience: "16+ Years Options Desks",
    bio: "Pioneered proprietary volatility surface calibration and dynamic delta-gamma risk overlays across multi-asset derivative portfolios.",
    specialties: ["Non-Linear Greeks (Vanna/Volga)", "Variance Swaps & Dispersion", "Structured Hedging Overlays"],
    credentials: "MSc Financial Engineering (Columbia University)",
  },
  {
    name: "Aaditya Singhania",
    role: "Director of Practitioner Mentorship & Placement",
    former: "Former Portfolio Risk Director, Point72",
    experience: "12+ Years Risk Architecture",
    bio: "Supervised firm-wide Value-at-Risk limits, stress-testing frameworks, and junior trader desk allocations across discretionary pods.",
    specialties: ["Hierarchical Risk Parity", "Extreme Tail Hedging", "Trader Performance Diagnostics"],
    credentials: "CFA Charterholder, BTech Computer Science",
  },
];

export default function FacultyMentors() {
  return (
    <section id="faculty" className="scroll-mt-20 px-2 sm:px-4 lg:px-6 py-12 md:py-20">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-navy/10 pb-8">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                Practitioner Faculty
              </span>
              <h2 className="font-display text-[32px] sm:text-[42px] font-medium leading-[1.12] text-navy">
                Learn from desks, not lecture halls.
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-slate">
              Every Taperead instructor is an active or former institutional market maker, quantitative researcher, or portfolio risk director with verifiable Tier-1 desk tenure.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {FACULTY_MEMBERS.map((mentor, idx) => (
            <Reveal key={mentor.name} delay={idx * 60} className="flex">
              <div className="card-hover-effect group flex w-full flex-col justify-between rounded-2xl border border-navy/12 bg-cream p-7 md:p-8 shadow-xs hover:border-navy/30 hover:shadow-md transition-all">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col">
                      <h3 className="font-display text-[22px] font-bold text-navy group-hover:text-teal-dark transition-colors">
                        {mentor.name}
                      </h3>
                      <span className="font-mono text-[12px] text-teal-dark font-semibold mt-0.5">
                        {mentor.role}
                      </span>
                      <span className="text-[12.5px] text-slate font-medium mt-1">
                        {mentor.former}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full border border-navy/10 bg-cream-dim/60 px-3 py-1 font-mono text-[10.5px] text-slate font-medium">
                      {mentor.experience}
                    </span>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-slate border-t border-navy/8 pt-3">
                    {mentor.bio}
                  </p>

                  <div className="flex flex-col gap-2 pt-1">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate font-semibold">
                      Core Desk Focus:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {mentor.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-navy/8 bg-cream-dim/40 px-2.5 py-1 text-[11.5px] text-navy font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-navy/8 pt-4 text-[12px]">
                  <span className="font-mono text-slate-light">{mentor.credentials}</span>
                  <span className="font-mono text-teal-dark font-medium group-hover:underline">
                    1-on-1 Office Hours Available
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
