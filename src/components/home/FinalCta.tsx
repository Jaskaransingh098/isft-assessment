import Link from "next/link";
import Container from "../layout/Container";
import Reveal from "../motion/Reveal";

export default function FinalCta() {
  return (
    <section className="px-3 sm:px-6 lg:px-8 py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="card-hover-effect relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-[#CCE3DE] bg-gradient-to-br from-[#E8F5F2] via-[#EEF8F6] to-[#E2F0EC] p-8 sm:p-12 md:p-16 shadow-sm">
            {/* Ambient Background Aura */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-[340px] w-[340px] rounded-full bg-teal/15 blur-[90px]" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-[340px] w-[340px] rounded-full bg-cyan/15 blur-[90px]" />

            <div className="relative flex flex-col items-center text-center gap-7 max-w-[68ch] mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-cream px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-teal-dark font-semibold shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                Autumn 2026 Admissions Open
              </div>

              <h2 className="font-display text-[36px] sm:text-[48px] md:text-[54px] font-medium leading-[1.1] text-navy tracking-tight">
                Ready to Navigate <span className="italic font-normal text-teal-dark">Global Financial Markets</span>?
              </h2>

              <p className="text-[16px] leading-[1.75] text-slate">
                Select your academic track or schedule a 1-on-1 consultation with an admissions advisor to discuss curriculum alignment and corporate sponsorship.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2 w-full sm:w-auto">
                <Link
                  href="#programmes"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-[14px] font-medium text-cream shadow-sm hover:bg-teal-dark transition-all cursor-pointer"
                >
                  <span>Explore 3 Programmes</span>
                  <span>↗</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-navy/20 bg-cream/80 px-8 py-4 text-[14px] font-medium text-navy hover:border-navy hover:bg-cream transition-all cursor-pointer"
                >
                  <span>Book Consultation Call</span>
                  <span className="text-teal font-bold">▶</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
