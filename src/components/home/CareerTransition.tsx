import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

const journey = [
  { step: "01", title: "Existing Professional Experience", desc: "Consulting, engineering, or early-career finance foundation." },
  { step: "02", title: "Structured Market Literacy", desc: "Mastering macro rates, equity valuation, and order microstructure." },
  { step: "03", title: "Simulated Practical Application", desc: "100+ hours of live trading floor simulations & risk sizing." },
  { step: "04", title: "Desk & Career Placement", desc: "1-on-1 resume alignment, mentor advocacy, and interviews." },
];

export default function CareerTransition() {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="card-hover-effect relative overflow-hidden rounded-[32px] border border-navy/15 bg-navy p-8 md:p-14 text-cream shadow-xl">
            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full bg-teal/15 blur-[100px]" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-[360px] w-[360px] rounded-full bg-cyan/15 blur-[100px]" />

            <div className="relative flex flex-col gap-10">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal font-semibold">
                    Career Mobility Roadmap
                  </span>
                  <h2 className="font-display text-[32px] sm:text-[42px] font-medium text-cream mt-2 leading-[1.12]">
                    Your Transition Into Financial Markets.
                  </h2>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-[13.5px] font-medium text-cream shadow-md hover:bg-teal-dark transition-all shrink-0 cursor-pointer"
                >
                  <span>Evaluate Your Profile</span>
                  <span>↗</span>
                </Link>
              </div>

              {/* 4 Step Roadmap Bento Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {journey.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-col justify-between rounded-2xl border border-cream/10 bg-navy-soft/60 p-6 backdrop-blur-sm transition-all hover:bg-navy-soft hover:border-teal/30"
                  >
                    <div>
                      <span className="font-mono text-[12px] font-bold text-teal">
                        STEP {item.step}
                      </span>
                      <h3 className="font-display text-[16.5px] font-semibold text-cream mt-2 leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-[12.5px] leading-relaxed text-slate-light">
                      {item.desc}
                    </p>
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
