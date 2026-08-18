import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

export default function ProgrammeFinalCta() {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="card-hover-effect relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-[#CCE3DE] bg-gradient-to-br from-[#E8F5F2] via-[#EEF8F6] to-[#E2F0EC] p-8 sm:p-12 md:p-16 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="flex flex-col gap-4 max-w-[54ch]">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-cream px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold w-fit">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                  Autumn 2026 Admissions
                </span>
                <h2 className="font-display text-[32px] sm:text-[40px] font-medium leading-[1.15] text-navy">
                  Take the next step with a stronger understanding of markets.
                </h2>
                <p className="text-[15px] leading-relaxed text-slate">
                  Speak with an admissions advisor to verify syllabus fit, schedule, and corporate sponsorship.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-[14px] font-medium text-cream shadow-sm hover:bg-teal-dark transition-all cursor-pointer"
                >
                  <span>Request Programme Details</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
