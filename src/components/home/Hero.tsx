"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";
import TypewriterText from "../motion/TypewriterText";

const HERO_STATS = [
  { value: "3", label: "Specialized Programmes" },
  { value: "94%", label: "Completion Rate" },
  { value: "30+", label: "Weeks of Curriculum" },
  { value: "1-on-1", label: "Desk Mentorship" },
];

const HEADLINE_WORDS = [
  "Are Made.",
  "Master Risk.",
  "Build Edge.",
  "Trade Live.",
  "Scale Desks.",
];

export default function Hero() {
  return (
    <section className="relative px-2 sm:px-4 lg:px-6 pt-3 pb-12 md:pb-20">
      <Container className="flex flex-col gap-6 sm:gap-8">
        {/* TOP HERO HEADER WITH DUAL PILL CTAs AT BOTTOM RIGHT */}
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-navy/10 pb-8">
            {/* Top: Badge */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/5 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                Taperead Academy • A Practitioner-Led Initiative
              </span>
            </div>

            {/* Full-width H1 Headline — guaranteed single line without wrap */}
            <h1 className="font-display text-[26px] sm:text-[38px] md:text-[48px] lg:text-[56px] font-medium leading-tight text-navy tracking-tight flex flex-wrap sm:flex-nowrap items-baseline gap-x-2">
              <span className="shrink-0">Where Finance Professionals</span>
              <span className="italic font-normal text-teal-dark inline-block whitespace-nowrap">
                <TypewriterText
                  words={HEADLINE_WORDS}
                  className="text-teal-dark font-normal italic whitespace-nowrap"
                  cursorClassName="bg-teal-dark"
                />
              </span>
            </h1>

            {/* Bottom Row: Brief description on left & Action buttons at right side */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
              <p className="text-[14px] sm:text-[15px] text-slate max-w-[46ch] leading-relaxed">
                Practitioner-led institutional education in market microstructure, macro rates, volatility, and quantitative finance.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:justify-end shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-3.5 text-[13.5px] font-medium text-cream shadow-md hover:bg-teal-dark transition-all cursor-pointer group"
                >
                  <span>Apply for Admission</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream/15 text-[11px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-navy/20 bg-cream px-6 py-3.5 text-[13.5px] font-medium text-navy hover:border-navy hover:bg-cream-dim/60 transition-all cursor-pointer"
                >
                  Schedule a Call
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* INSTITUTE IDENTITY BANNER */}
        <Reveal delay={80}>
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-navy/20 bg-[#080D18] text-cream shadow-2xl">
            <div className="relative w-full min-h-[380px] sm:min-h-[440px] flex items-center overflow-hidden">
              {/* Background image */}
              <Image
                src="/hero_trading_floor.jpg"
                alt="Institutional Trading Floor"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 95vw, 1200px"
                className="object-cover opacity-35"
                priority
              />

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D18] via-[#080D18]/50 to-[#080D18]/70 z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080D18]/80 via-transparent to-[#080D18]/60 z-10" />

              {/* Content overlay */}
              <div className="relative z-20 w-full px-6 sm:px-12 py-10 flex flex-col gap-6 sm:gap-8">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-teal beacon-pulse" />
                  <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-teal font-semibold">
                    Structured Education for Institutional Markets
                  </span>
                </div>

                <div className="flex flex-col gap-4 max-w-[54ch]">
                  <h2 className="font-display text-[26px] sm:text-[34px] md:text-[42px] font-medium leading-[1.14] text-cream">
                    Master the mechanics that move global financial markets.
                  </h2>
                  <p className="text-[14.5px] sm:text-[15.5px] leading-[1.8] text-slate-light max-w-[48ch]">
                    From market microstructure and macro rates to derivatives
                    pricing and quantitative strategies — learn the frameworks
                    institutional practitioners actually use to navigate and
                    interpret markets.
                  </p>
                </div>

                {/* Proof-point stats row */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                  {HERO_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3 rounded-2xl border border-cream/12 bg-cream/5 backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-3"
                    >
                      <span className="font-display text-[20px] sm:text-[24px] font-bold text-teal">
                        {stat.value}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-light leading-tight max-w-[10ch]">
                        {stat.label}
                      </span>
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
