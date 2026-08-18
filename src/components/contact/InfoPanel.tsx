import Reveal from "../motion/Reveal";

const benefits = [
  {
    num: "01",
    title: "1-on-1 Profile Review",
    description: "Discuss your experience and verify which academic track best matches your target desk or career ambition.",
  },
  {
    num: "02",
    title: "Full Syllabus & Lab Breakdown",
    description: "Receive detailed weekly module outlines, case study portfolios, and code repository access details.",
  },
  {
    num: "03",
    title: "Corporate Sponsorship Support",
    description: "Documentation and invoices formatted for enterprise learning budgets and firm sponsorship programmes.",
  },
];

export default function InfoPanel() {
  return (
    <div className="flex flex-col gap-10">
      <Reveal className="flex flex-col gap-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-teal-dark w-fit font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
          Admissions & Advisory Desk
        </div>

        <h1 className="text-balance font-display text-[34px] font-medium leading-[1.15] text-navy md:text-[44px]">
          Let&apos;s map out your market education.
        </h1>

        <p className="max-w-[48ch] text-[16px] leading-[1.8] text-slate">
          Tell us about your background and goals. Our desk advisors will review your profile to recommend the ideal programme track and share full cohort details.
        </p>
      </Reveal>

      {/* Advisory Value Props */}
      <Reveal delay={90}>
        <div className="flex flex-col border-y border-navy/12">
          {benefits.map((b) => (
            <div key={b.num} className="flex items-start gap-4 py-5 border-t border-navy/8 first:border-t-0">
              <span className="font-mono text-[12px] font-bold text-teal mt-0.5">{b.num}</span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[14.5px] font-semibold text-navy">{b.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-slate">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Direct Contact & Response Time Card */}
      <Reveal delay={160}>
        <div className="card-hover-effect rounded-xl border border-navy/12 bg-navy p-6 text-cream shadow-md flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-cream/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">Advisors Online</span>
            </div>
            <span className="font-mono text-[11px] text-slate-light">Avg. response &lt; 2 hrs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-light font-medium">Direct Email</span>
              <div className="text-cream font-medium mt-0.5">admissions@taperead.academy</div>
            </div>
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-light font-medium">Cohort Status</span>
              <div className="text-cyan font-medium mt-0.5">Autumn 2026 Open</div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
