type MarketMotifProps = {
  className?: string;
  variant?: "hero" | "compact" | "panel";
};

/**
 * A restrained, recurring abstract visualisation used across the site as a
 * visual signature: a layered market-structure line, a fine grid, and a
 * handful of plotted points.
 */
export default function MarketMotif({ className = "", variant = "hero" }: MarketMotifProps) {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 240 120"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="0" y1="30" x2="240" y2="30" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="0" y1="60" x2="240" y2="60" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="0" y1="90" x2="240" y2="90" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" />
        <path
          d="M0 92 C 24 88, 40 74, 58 76 C 78 78, 90 50, 112 46 C 134 42, 148 60, 170 48 C 192 36, 210 20, 240 14"
          stroke="#0D9488"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M0 70 C 30 66, 50 82, 76 70 C 100 60, 120 66, 150 54 C 178 44, 200 46, 240 34"
          stroke="#0284C7"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
        <circle cx="112" cy="46" r="2.5" fill="#0D9488" />
        <circle cx="240" cy="14" r="2.5" fill="#0D9488" />
      </svg>
    );
  }

  if (variant === "panel") {
    return (
      <svg
        viewBox="0 0 520 340"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={40 + i * 50}
            x2="520"
            y2={40 + i * 50}
            stroke="#F5F3EE"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 74}
            y1="0"
            x2={i * 74}
            y2="340"
            stroke="#F5F3EE"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        ))}
        <path
          d="M0 260 C 40 250, 70 210, 100 214 C 132 218, 150 160, 190 150 C 230 140, 250 190, 296 170 C 336 152, 360 100, 410 86 C 450 74, 480 60, 520 40"
          stroke="#0D9488"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M0 200 C 60 210, 100 170, 150 176 C 200 182, 230 140, 280 132 C 330 124, 360 150, 410 120 C 450 96, 480 90, 520 70"
          stroke="#0284C7"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="1 5"
          strokeLinecap="round"
        />
        <circle cx="190" cy="150" r="3" fill="#0D9488" />
        <circle cx="410" cy="86" r="3" fill="#0D9488" />
        <circle cx="520" cy="40" r="3" fill="#0284C7" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 640"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* fine grid */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="0"
          y1={60 + i * 62}
          x2="600"
          y2={60 + i * 62}
          stroke="#0B1220"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={i * 100}
          y1="0"
          x2={i * 100}
          y2="640"
          stroke="#0B1220"
          strokeOpacity="0.04"
          strokeWidth="1"
        />
      ))}

      {/* secondary dashed reference line */}
      <path
        d="M0 460 C 60 480, 110 400, 160 410 C 216 421, 250 340, 310 330 C 366 320, 390 380, 450 350 C 500 325, 530 260, 600 230"
        stroke="#0284C7"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeDasharray="1.5 6"
        strokeLinecap="round"
      />

      {/* primary structure line */}
      <path
        d="M0 520 C 60 500, 100 430, 150 440 C 206 451, 240 360, 300 345 C 356 331, 380 400, 440 365 C 500 330, 520 230, 600 150"
        stroke="#0D9488"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* fill under primary line for quiet depth */}
      <path
        d="M0 520 C 60 500, 100 430, 150 440 C 206 451, 240 360, 300 345 C 356 331, 380 400, 440 365 C 500 330, 520 230, 600 150 L 600 640 L 0 640 Z"
        fill="url(#motifGradient)"
        fillOpacity="0.5"
      />

      <defs>
        <linearGradient id="motifGradient" x1="300" y1="150" x2="300" y2="640" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0D9488" stopOpacity="0.14" />
          <stop offset="1" stopColor="#0D9488" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="345" r="3.5" fill="#0D9488" />
      <circle cx="440" cy="365" r="3.5" fill="#0D9488" />
      <circle cx="600" cy="150" r="4" fill="#0284C7" />

      <line x1="600" y1="0" x2="600" y2="640" stroke="#0B1220" strokeOpacity="0.1" strokeWidth="1" />
    </svg>
  );
}
