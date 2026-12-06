import React from "react";

interface AZLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function AZLogo({ variant = "dark", className = "h-12 w-auto" }: AZLogoProps) {
  const primaryFill = variant === "light" ? "#FFFFFF" : "#071A3D";
  const cutoutFill = variant === "light" ? "#071A3D" : "#FFFFFF";
  const accentFill = "#F7941D";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 245 104"
      fill="none"
      className={className}
      role="img"
      aria-label="AZ SOLUTIONS Logo"
    >
      {/* AZ Interlocked Monogram */}
      <g fill={primaryFill}>
        {/* A shape */}
        <path d="M46 10H76L102 72H78L73 58H47L42 72H18L46 10ZM53 43H67L60 23L53 43Z" />
        {/* Z shape */}
        <path d="M84 10H156V27L111 58H156V72H80V56L125 25H84V10Z" />
      </g>

      {/* Small bullet camera cutout inside A bottom-left */}
      <g fill={cutoutFill}>
        <rect x="25" y="61" width="11" height="5" rx="1" />
        <rect x="36" y="62" width="3" height="3" rx="0.5" />
      </g>

      {/* Dome camera suspended from Z top-right */}
      <g transform="translate(159, 24)">
        <rect x="0" y="0" width="22" height="5" rx="1.5" fill={primaryFill} />
        <path
          d="M3 5H19V8C19 13 15.5 17 11 17C6.5 17 3 13 3 8V5Z"
          fill={primaryFill}
        />
        <circle cx="11" cy="11" r="3.2" fill={accentFill} />
        <circle cx="11" cy="11" r="1.4" fill={primaryFill} />
      </g>

      {/* Fingerprint motif under Z */}
      <g
        transform="translate(122, 68)"
        stroke={primaryFill}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M4 13C4 7.5 8 4 12 4C16 4 20 7.5 20 13" />
        <path d="M7 14C7 9.5 9.2 7 12 7C14.8 7 17 9.5 17 14" />
        <path d="M10 15C10 11.8 10.8 10 12 10C13.2 10 14 11.8 14 15" />
      </g>

      {/* SOLUTIONS wordmark */}
      <text
        x="116"
        y="97"
        textAnchor="middle"
        fontFamily="var(--font-plus-jakarta), system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="21"
        letterSpacing="4.5"
        fill={primaryFill}
      >
        SOLUTIONS
      </text>
    </svg>
  );
}
