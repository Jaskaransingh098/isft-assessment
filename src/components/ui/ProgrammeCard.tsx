import Button from "./Button";

type ProgrammeCardProps = {
  label: string;
  title: string;
  meta: string[];
  description: string;
  modules: string[];
  ctaHref: string;
  ctaLabel: string;
};

export default function ProgrammeCard({
  label,
  title,
  meta,
  description,
  modules,
  ctaHref,
  ctaLabel,
}: ProgrammeCardProps) {
  return (
    <div className="card-hover-effect grid grid-cols-1 rounded-xl border border-navy/12 bg-cream md:grid-cols-5 overflow-hidden">
      <div className="flex flex-col justify-between gap-10 border-b border-navy/12 p-8 md:col-span-3 md:border-b-0 md:border-r md:p-12">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-dark font-semibold">{label}</span>
          <h3 className="font-display text-[28px] font-medium leading-[1.2] text-navy md:text-[34px]">
            {title}
          </h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {meta.map((item) => (
              <span key={item} className="text-[13px] text-slate">
                {item}
              </span>
            ))}
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.7] text-slate">{description}</p>
        </div>
        <div>
          <Button href={ctaHref} variant="secondary">
            {ctaLabel}
          </Button>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-0 p-8 md:col-span-2 md:p-12 bg-cream-dim/40">
        <span className="mb-5 text-[12px] uppercase tracking-[0.14em] text-slate font-mono">Curriculum</span>
        <ol className="flex flex-col">
          {modules.map((item) => {
            const [num, ...rest] = item.split(" ");
            return (
              <li
                key={item}
                className="flex items-baseline gap-4 border-t border-navy/10 py-3 first:border-t-0"
              >
                <span className="font-mono text-[12px] text-teal font-semibold">{num}</span>
                <span className="text-[14px] text-navy font-medium">{rest.join(" ")}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
