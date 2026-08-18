import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { type Programme, PROGRAMMES } from "@/data/programmes";

type CurriculumProps = {
  programme?: Programme;
};

export default function Curriculum({ programme = PROGRAMMES[0] }: CurriculumProps) {
  return (
    <section id="curriculum" className="scroll-mt-20 px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
              Detailed Syllabus
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] font-medium text-navy leading-[1.15]">
              {programme.modulesCount}, one connected framework.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {programme.modules.map((mod, i) => (
            <Reveal key={mod.num} delay={i * 40} className="flex">
              <div className="card-hover-effect flex w-full flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6 md:p-8 shadow-2xs">
                <div>
                  <div className="flex items-center justify-between border-b border-navy/8 pb-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-[11px] font-mono font-bold text-teal">
                      {mod.num}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate font-medium">
                      Module {mod.num}
                    </span>
                  </div>

                  <h3 className="font-display text-[20px] font-bold text-navy mt-4 leading-snug">
                    {mod.title}
                  </h3>

                  <p className="mt-2 text-[14px] leading-relaxed text-slate">
                    {mod.description}
                  </p>
                </div>

                {mod.topics && mod.topics.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-navy/8">
                    {mod.topics.map((tp) => (
                      <span
                        key={tp}
                        className="rounded-lg bg-cream-dim/70 px-2.5 py-1 font-mono text-[11px] text-navy/80 font-medium"
                      >
                        {tp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
