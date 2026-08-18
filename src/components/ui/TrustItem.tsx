type TrustItemProps = {
  index: string;
  title: string;
  description: string;
  tone?: "light" | "dark";
};

export default function TrustItem({ index, title, description, tone = "light" }: TrustItemProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={`card-hover-effect flex flex-col gap-3 border-t py-6 md:border-t-0 md:border-l md:py-0 md:pl-6 ${
        isDark ? "border-cream/15" : "border-navy/12"
      }`}
    >
      <span className={`font-mono text-[11px] font-semibold ${isDark ? "text-teal" : "text-teal-dark"}`}>{index}</span>
      <h3 className={`text-[13px] font-semibold tracking-[0.06em] ${isDark ? "text-cream" : "text-navy"}`}>
        {title}
      </h3>
      <p className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-light" : "text-slate"}`}>
        {description}
      </p>
    </div>
  );
}
