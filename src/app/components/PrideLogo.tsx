import React from "react";

interface PrideLogoProps {
  className?: string;
}

export function PrideLogo({ className = "h-10 w-10" }: PrideLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="The Pride Times logo"
    >
      <defs>
        <linearGradient id="pt-flame-red" x1="18" y1="8" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3B30" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id="pt-flame-amber" x1="30" y1="10" x2="54" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9500" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
        <linearGradient id="pt-flame-green" x1="48" y1="24" x2="40" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <linearGradient id="pt-flame-blue" x1="40" y1="48" x2="14" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="pt-flame-purple" x1="14" y1="44" x2="22" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Top Flame Crest (Red -> Crimson) */}
      <path
        d="M32 6C26 14 23 22 28 29C31 24 35 21 41 21C38 14 35 9 32 6Z"
        fill="url(#pt-flame-red)"
      />

      {/* Upper Right Arc (Amber -> Gold) */}
      <path
        d="M35 12C43 14 51 21 53 31C48 26 41 24 34 26C36 21 36 16 35 12Z"
        fill="url(#pt-flame-amber)"
      />

      {/* Lower Right Arc (Emerald -> Teal) */}
      <path
        d="M53 31C53 42 45 52 34 55C39 49 41 42 39 34C44 34 49 33 53 31Z"
        fill="url(#pt-flame-green)"
      />

      {/* Bottom Left Arc (Sky -> Royal Blue) */}
      <path
        d="M34 55C23 56 13 49 11 38C17 43 24 45 32 43C31 48 32 52 34 55Z"
        fill="url(#pt-flame-blue)"
      />

      {/* Upper Left Arc (Indigo -> Violet) */}
      <path
        d="M11 38C10 27 17 16 28 13C23 19 21 27 24 35C19 35 14 36 11 38Z"
        fill="url(#pt-flame-purple)"
      />
    </svg>
  );
}
