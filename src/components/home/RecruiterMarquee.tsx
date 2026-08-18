const firms = [
  "GOLDMAN SACHS",
  "CITADEL",
  "MORGAN STANLEY",
  "JANE STREET",
  "J.P. MORGAN",
  "BLACKROCK",
  "BARCLAYS",
  "TOWER RESEARCH",
  "D.E. SHAW",
  "POINT72",
  "TWO SIGMA",
  "NOMURA",
];

export default function RecruiterMarquee() {
  return (
    <div className="px-2 sm:px-4 lg:px-6 py-2">
      <div className="mx-auto max-w-7xl relative overflow-hidden rounded-2xl border border-navy/10 bg-cream-dim/50 py-4 shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="shrink-0 pl-6 pr-4 font-mono text-[10.5px] uppercase tracking-widest text-slate-light border-r border-navy/10 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
            <span className="hidden sm:inline">ALUMNI & RECRUITERS AT</span>
            <span className="sm:hidden">ALUMNI AT</span>
          </div>

          <div className="relative flex overflow-x-hidden w-full">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-10 text-[13px] font-mono font-semibold tracking-wider text-navy/75">
              {firms.concat(firms).map((firm, i) => (
                <span
                  key={`${firm}-${i}`}
                  className="inline-flex items-center gap-3 transition-colors hover:text-teal cursor-default"
                >
                  <span>{firm}</span>
                  <span className="text-navy/20">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
