import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { type Programme, PROGRAMMES } from "@/data/programmes";

type WhatYouWillDevelopProps = {
  programme?: Programme;
};

export default function WhatYouWillDevelop({ programme = PROGRAMMES[0] }: WhatYouWillDevelopProps) {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="card-hover-effect rounded-[32px] border border-navy/10 bg-cream p-8 md:p-14 shadow-xs">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 items-center">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                  Learning Outcomes
                </span>
                <h2 className="font-display text-[32px] sm:text-[40px] font-medium text-navy leading-[1.15]">
                  What you will develop.
                </h2>
                <p className="text-[15px] leading-relaxed text-slate">
                  Practical, analytical capabilities designed around real market decision-making and institutional desk expectations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {programme.capabilities.map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-3.5 rounded-2xl border border-navy/8 bg-cream-dim/50 p-4 transition-all hover:bg-cream-dim/90"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-[11px] font-mono font-bold text-teal">
                      0{i + 1}
                    </span>
                    <span className="text-[14px] font-semibold text-navy">{item}</span>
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
