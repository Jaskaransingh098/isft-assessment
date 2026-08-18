import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { type Programme, PROGRAMMES } from "@/data/programmes";

type ProgrammeHeroProps = {
  programme?: Programme;
};

export default function ProgrammeHero({ programme = PROGRAMMES[0] }: ProgrammeHeroProps) {
  return (
    <section className="px-3 sm:px-6 lg:px-8 pt-4 pb-12">
      <Container>
        <Reveal>
          <div className="card-hover-effect relative overflow-hidden rounded-[32px] border border-navy/15 bg-navy p-8 sm:p-12 md:p-16 text-cream shadow-xl">
            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-teal/20 blur-[110px]" />
            <div className="pointer-events-none absolute -left-24 -bottom-24 h-[420px] w-[420px] rounded-full bg-cyan/20 blur-[110px]" />

            <div className="relative flex flex-col gap-8 max-w-[70ch]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-teal/20 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal font-semibold">
                  {programme.badge}
                </span>
                <span className="rounded-full border border-cream/20 bg-cream/5 px-3 py-1 font-mono text-[11px] text-cream">
                  {programme.duration} Track
                </span>
                <span className="rounded-full border border-cream/20 bg-cream/5 px-3 py-1 font-mono text-[11px] text-cream">
                  {programme.modulesCount}
                </span>
              </div>

              <h1 className="text-balance font-display text-[38px] sm:text-[50px] md:text-[58px] font-medium leading-[1.1] text-cream">
                {programme.title}
              </h1>

              <p className="text-[16.5px] leading-[1.8] text-slate-light">
                {programme.longDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {programme.meta.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-cream/15 bg-navy-soft/60 px-4 py-2 font-mono text-[12px] text-cream/90"
                  >
                    • {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-8 py-4 text-[14px] font-medium text-cream shadow-md hover:bg-teal-dark transition-all cursor-pointer"
                >
                  <span>Request Programme Syllabus</span>
                  <span>↗</span>
                </Link>
                <Link
                  href="#curriculum"
                  className="inline-flex items-center justify-center rounded-full border border-cream/25 bg-cream/5 px-7 py-4 text-[14px] font-medium text-cream hover:border-cream hover:bg-cream/10 transition-all cursor-pointer"
                >
                  Explore 6-Module Syllabus
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
