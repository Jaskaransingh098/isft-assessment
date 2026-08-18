import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-5 ${className}`}>
      {children}
    </div>
  );
}
