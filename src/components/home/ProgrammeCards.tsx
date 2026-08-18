import Link from "next/link";
import Image from "next/image";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import { PROGRAMMES } from "@/data/programmes";

export default function ProgrammeCards() {
  return (
    <section className="px-2 sm:px-4 lg:px-5 py-10 md:py-16">
      <Container className="flex flex-col gap-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold">
                Our Programmes
              </span>
              <h2 className="font-display text-[30px] md:text-[40px] font-medium text-navy mt-2 leading-[1.12]">
                Three tracks. One mission.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[14px] leading-relaxed text-slate">
              Each programme is structured for professionals seeking
              institutional-grade market expertise.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PROGRAMMES.map((prog, idx) => (
            <Reveal key={prog.slug} delay={60 + idx * 50} className="flex">
              <Link
                href={`/programmes/${prog.slug}`}
                className="card-hover-effect group flex w-full flex-col justify-between overflow-hidden rounded-[28px] border border-navy/12 bg-cream shadow-sm transition-all hover:border-navy hover:shadow-xl cursor-pointer"
              >
                {/* Color accent stripe */}
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: prog.accentColor }}
                />

                {/* Card image for first programme */}
                {idx === 0 && (
                  <div className="relative h-32 w-full border-b border-navy/10 overflow-hidden">
                    <Image
                      src="/trading_multi_screen.jpg"
                      alt="Trading Lab"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}

                <div
                  className={`flex flex-col gap-4 p-7 ${idx === 0 ? "pt-5" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl text-cream font-mono font-bold text-[14px] shadow-xs group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: prog.accentColor }}
                    >
                      0{idx + 1}
                    </div>
                    <span className="rounded-full bg-navy/5 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-slate font-semibold">
                      {prog.duration}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 mt-1">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold">
                      {prog.badge}
                    </span>
                    <h3 className="font-display text-[21px] font-bold text-navy leading-snug group-hover:text-teal-dark transition-colors">
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-slate line-clamp-3">
                    {prog.description}
                  </p>

                  {/* Meta pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded-full border border-navy/8 bg-cream-dim/60 px-2.5 py-0.5 font-mono text-[10px] text-slate">
                      {prog.modulesCount}
                    </span>
                    <span className="rounded-full border border-navy/8 bg-cream-dim/60 px-2.5 py-0.5 font-mono text-[10px] text-slate">
                      {prog.level}
                    </span>
                    <span className="rounded-full border border-navy/8 bg-cream-dim/60 px-2.5 py-0.5 font-mono text-[10px] text-slate">
                      {prog.format}
                    </span>
                  </div>
                </div>

                <div className="mx-7 mb-6 flex items-center justify-between border-t border-navy/8 pt-4">
                  <span className="text-[13px] font-medium text-navy group-hover:text-teal-dark">
                    Explore Syllabus & Labs
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy/5 text-navy group-hover:bg-navy group-hover:text-cream transition-all">
                    ↗
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
