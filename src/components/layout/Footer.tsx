import Link from "next/link";
import Container from "./Container";
import { PROGRAMMES } from "@/data/programmes";

export default function Footer() {
  return (
    <footer className="px-2 sm:px-4 lg:px-6 pb-8 pt-4">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-navy/15 bg-navy p-8 sm:p-12 md:p-16 text-cream shadow-xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_0.8fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-cream font-bold">
                TR
              </div>
              <span className="font-display text-[21px] font-bold tracking-tight">TAPEREAD ACADEMY</span>
            </div>
            <p className="max-w-[36ch] text-[14px] leading-relaxed text-slate-light">
              Institutional-grade financial markets education for professionals building a serious,
              structured understanding of market mechanics, volatility, and quantitative strategies.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              <span className="font-mono text-[11px] text-slate-light">Cohorts enrolling for Autumn 2026</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-light font-semibold">
              Flagship Programmes
            </span>
            <ul className="flex flex-col gap-3">
              {PROGRAMMES.map((prog) => (
                <li key={prog.slug}>
                  <Link
                    href={`/programmes/${prog.slug}`}
                    className="group flex flex-col transition-colors duration-200 hover:text-teal"
                  >
                    <span className="text-[14px] text-cream/90 group-hover:text-teal font-medium">
                      {prog.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-light">
                      {prog.duration} • {prog.badge}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-light font-semibold">
              Academy & Contact
            </span>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/#why-taperead" className="text-[14px] text-cream/85 transition-colors duration-200 hover:text-teal">
                  Why Taperead
                </Link>
              </li>
              <li>
                <Link href="/#learning-experience" className="text-[14px] text-cream/85 transition-colors duration-200 hover:text-teal">
                  Learning Experience
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[14px] text-cream/85 transition-colors duration-200 hover:text-teal">
                  Admissions & Advisory Desk
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-8 md:flex-row md:items-center md:justify-between text-[12px] text-slate-light">
          <p>© {new Date().getFullYear()} Taperead Academy. All rights reserved.</p>
          <p className="max-w-[50ch] text-[11.5px] leading-relaxed text-slate-light/70">
            Taperead Academy provides professional practitioner-led financial market education and simulations.
          </p>
        </div>
      </div>
    </footer>
  );
}
