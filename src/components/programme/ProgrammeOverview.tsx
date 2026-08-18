import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { type Programme, PROGRAMMES } from "@/data/programmes";

type ProgrammeOverviewProps = {
  programme?: Programme;
};

export default function ProgrammeOverview({ programme = PROGRAMMES[0] }: ProgrammeOverviewProps) {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-20">
      <Container>
        <Reveal>
          <div className="card-hover-effect rounded-[32px] border border-navy/10 bg-cream p-8 md:p-14 shadow-xs">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-center">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                  Executive Overview
                </span>
                <h2 className="text-balance max-w-[20ch] font-display text-[32px] sm:text-[40px] font-medium leading-[1.18] text-navy">
                  {programme.overviewHeading}
                </h2>
              </div>

              <div className="flex flex-col gap-8">
                <p className="text-[15.5px] leading-[1.85] text-slate">
                  {programme.overviewBody}
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-navy/10 pt-6">
                  {programme.stats.map((st) => (
                    <div key={st.label} className="rounded-xl border border-navy/8 bg-cream-dim/40 p-4">
                      <div className="font-display text-[22px] font-bold text-navy">{st.value}</div>
                      <div className="font-mono text-[10.5px] text-slate uppercase mt-0.5 tracking-wider">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
