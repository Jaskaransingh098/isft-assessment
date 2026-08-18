import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  size = "md",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const titleSize = size === "lg" ? "text-[34px] leading-[1.14] md:text-[46px] md:leading-[1.1] lg:text-[54px]" : "text-[30px] leading-[1.18] md:text-[38px] md:leading-[1.14]";

  return (
    <div className={`flex flex-col gap-5 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
            isDark ? "text-teal-dark font-semibold" : "text-teal font-semibold"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance font-display font-medium ${titleSize} ${
          isDark ? "text-navy" : "text-cream"
        } max-w-[22ch]`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-[52ch] text-[15px] leading-[1.7] md:text-[16px] ${
            isDark ? "text-slate" : "text-slate-light"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
