import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "on-dark" | "on-dark-solid";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
};

type ButtonAsLink = CommonProps & {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap text-[13px] font-medium tracking-[0.01em] transition-all duration-300 ease-out px-6 py-3.5 rounded-md disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-cream hover:bg-teal-dark shadow-sm hover:shadow-md",
  secondary: "border border-navy/20 bg-cream text-navy hover:border-navy hover:bg-navy hover:text-cream shadow-xs",
  ghost: "text-navy underline-offset-4 hover:underline px-0 py-0",
  "on-dark": "border border-cream/25 text-cream hover:border-teal hover:bg-cream/10",
  "on-dark-solid": "bg-teal text-cream hover:bg-teal-dark shadow-md",
};

function Arrow() {
  return (
    <svg
      width="14"
      height="10"
      viewBox="0 0 14 10"
      fill="none"
      className="transition-transform duration-300 ease-out group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M8.5 0.5L13 5M13 5L8.5 9.5M13 5H0"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "", arrow = true } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
        {arrow && variant !== "ghost" && <Arrow />}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {children}
      {arrow && variant !== "ghost" && <Arrow />}
    </button>
  );
}
