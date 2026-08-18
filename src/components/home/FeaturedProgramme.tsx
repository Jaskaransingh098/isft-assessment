"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";
import { PROGRAMMES } from "@/data/programmes";

export default function FeaturedProgramme() {
  const [selectedId, setSelectedId] = useState(PROGRAMMES[0].id);
  const activeProgramme = PROGRAMMES.find((p) => p.id === selectedId) || PROGRAMMES[0];

  return (
    <section id="programmes" className="scroll-mt-20 px-2 sm:px-4 lg:px-6 py-12 md:py-20">
      <Container className="flex flex-col gap-10">
        {/* Section Heading with Bento styling */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold">
                Curriculum Architecture
              </span>
              <h2 className="font-display text-[34px] md:text-[44px] font-medium text-navy mt-2 leading-[1.12]">
                Three Specialized Programmes.
              </h2>
            </div>
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-slate">
              Structured for working professionals and ambitious analysts seeking high-conviction market literacy, derivatives expertise, or algorithmic trading capability.
            </p>
          </div>
        </Reveal>

        {/* Top Bento Programme Selector Tabs */}
        <Reveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PROGRAMMES.map((prog, idx) => {
              const isSelected = prog.id === selectedId;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setSelectedId(prog.id)}
                  className={`card-hover-effect flex flex-col justify-between text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-navy bg-navy text-cream shadow-md"
                      : "border-navy/10 bg-cream-dim/40 hover:bg-cream-dim/80 text-navy"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`font-mono text-[10.5px] uppercase tracking-wider font-semibold ${
                        isSelected ? "text-teal" : "text-slate"
                      }`}
                    >
                      Track 0{idx + 1}
                    </span>
                    <span className={`text-[12px] font-mono rounded-full px-2 py-0.5 ${
                      isSelected ? "bg-cream/15 text-cream" : "bg-navy/5 text-slate"
                    }`}>
                      {prog.duration}
                    </span>
                  </div>

                  <div className="my-4">
                    <div
                      className={`font-display text-[18px] font-bold leading-snug ${
                        isSelected ? "text-cream" : "text-navy"
                      }`}
                    >
                      {prog.shortTitle}
                    </div>
                    <p className={`text-[12.5px] line-clamp-2 mt-1 ${
                      isSelected ? "text-slate-light" : "text-slate"
                    }`}>
                      {prog.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-current/10 w-full text-[12px]">
                    <span className={isSelected ? "text-teal" : "text-teal-dark font-medium"}>
                      {prog.badge}
                    </span>
                    <span className="font-bold">↗</span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Large Bento Showcase Card for Selected Programme (Inspired by Reference Image 2) */}
        <Reveal delay={120}>
          <div className="card-hover-effect rounded-[32px] border border-[#CCE3DE] bg-gradient-to-br from-[#EEF7F5] via-[#F4FAF8] to-[#E9F5F1] p-8 md:p-12 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column (7 cols): Overview, Focus Pills & Action Buttons */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-navy px-3.5 py-1 font-mono text-[11px] text-cream font-semibold">
                    {activeProgramme.badge}
                  </span>
                  <span className="rounded-full border border-navy/15 bg-cream/80 px-3 py-1 font-mono text-[11px] text-navy">
                    {activeProgramme.duration}
                  </span>
                  <span className="rounded-full border border-navy/15 bg-cream/80 px-3 py-1 font-mono text-[11px] text-navy">
                    {activeProgramme.modulesCount}
                  </span>
                </div>

                <h3 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.15] text-navy">
                  {activeProgramme.title}
                </h3>

                <p className="text-[15.5px] leading-[1.8] text-slate max-w-[54ch]">
                  {activeProgramme.longDescription}
                </p>

                {/* Focus Areas Bento Pills */}
                <div className="flex flex-col gap-2.5 pt-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate font-semibold">
                    Core Competencies Developed:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeProgramme.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-cream/80 px-3.5 py-2.5 text-[13px] text-navy font-medium">
                        <span className="h-2 w-2 rounded-full bg-teal shrink-0" />
                        <span className="line-clamp-1">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
                  <Link
                    href={`/programmes/${activeProgramme.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-[13.5px] font-medium text-cream shadow-sm hover:bg-teal-dark transition-all cursor-pointer"
                  >
                    <span>View Full Syllabus & Cohort</span>
                    <span>↗</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-navy/20 bg-cream/80 px-6 py-3.5 text-[13.5px] font-medium text-navy hover:border-navy hover:bg-cream transition-all"
                  >
                    Request Brochure PDF
                  </Link>
                </div>
              </div>

              {/* Right Column (5 cols): Curriculum Units Bento List */}
              <div className="lg:col-span-5 rounded-2xl border border-navy/10 bg-cream/90 p-6 md:p-8 shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-navy/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-slate font-semibold">
                    6 Core Modules
                  </span>
                  <span className="font-mono text-[11px] text-teal-dark font-bold">
                    Interactive Labs
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {activeProgramme.modules.map((mod) => (
                    <div
                      key={mod.num}
                      className="flex flex-col rounded-xl border border-navy/8 bg-cream-dim/40 p-3.5 transition-colors hover:bg-cream-dim/80"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-navy text-[11px] font-mono font-bold text-teal">
                          {mod.num}
                        </span>
                        <span className="font-display text-[14.5px] font-bold text-navy">
                          {mod.title}
                        </span>
                      </div>
                      <p className="mt-1 pl-8 text-[12px] leading-relaxed text-slate line-clamp-2">
                        {mod.description}
                      </p>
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
