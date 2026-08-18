import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { type Programme, PROGRAMMES } from "@/data/programmes";

type WhoThisIsForProps = {
  programme?: Programme;
};

export default function WhoThisIsFor({ programme = PROGRAMMES[0] }: WhoThisIsForProps) {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 items-stretch">
          <Reveal className="flex">
            <div className="card-hover-effect flex w-full flex-col justify-between rounded-[32px] border border-navy/10 bg-cream p-8 md:p-12 shadow-xs">
              <div className="flex flex-col gap-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                  Candidate Profile
                </span>
                <h2 className="font-display text-[30px] sm:text-[38px] font-medium text-navy leading-[1.15]">
                  Who this programme is for.
                </h2>
                <ul className="flex flex-col gap-3">
                  {programme.whoIsThisFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 rounded-xl border border-navy/8 bg-cream-dim/40 p-4 text-[14px] text-navy font-medium"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="flex">
            <div className="card-hover-effect flex w-full flex-col justify-between rounded-[32px] border border-navy/15 bg-navy p-8 md:p-12 text-cream shadow-xl">
              <div className="flex flex-col gap-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan font-semibold w-fit">
                  Prerequisites & Expectations
                </span>
                <h3 className="font-display text-[26px] sm:text-[32px] font-medium text-cream leading-snug">
                  Built for Serious Market Work.
                </h3>
                <p className="text-[15.5px] leading-[1.8] text-slate-light">
                  {programme.notDesignedFor}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-cream/15 bg-navy-soft/80 p-4 font-mono text-[12px] text-teal">
                Admissions require profile submission & background assessment.
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
