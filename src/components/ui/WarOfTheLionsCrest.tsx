import { useId } from 'react';

export interface WarOfTheLionsCrestProps {
  className?: string;
}

/**
 * Bespoke inline SVG crest: War of the Lions Dual-Crest Shield (Hokuten Crimson & Nanten Azure) + Zodiac Auracite Core.
 * Uses React useId() for unique <defs> IDs across simultaneous renders.
 */
export function WarOfTheLionsCrest({ className = 'h-12 w-12' }: WarOfTheLionsCrestProps) {
  const uid = useId();
  const goldId = `${uid}-gold`;
  const bgId = `${uid}-bg`;

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#c8a253" />
          <stop offset="100%" stopColor="#7c5617" />
        </linearGradient>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#881337" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#1a131c" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Outer Ecclesiastical Seal */}
      <circle cx="40" cy="40" r="36" stroke={`url(#${goldId})`} strokeWidth="1.6" strokeOpacity="0.85" />
      {/* Heraldic Shield */}
      <path
        d="M17 15 H63 V44 C63 59 40 70 40 70 C40 70 17 59 17 44 Z"
        fill={`url(#${bgId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="2.2"
      />
      {/* Quartering Cross */}
      <path d="M40 16 V68 M18 39 H62" stroke={`url(#${goldId})`} strokeWidth="1.4" strokeOpacity="0.72" />
      {/* Hokuten (White/Crimson) & Nanten (Black/Azure) Crowned Stars */}
      <polygon points="28,22 30.5,27.5 36,28 31.8,31.6 33,37 28,34 23,37 24.2,31.6 20,28 25.5,27.5" fill="#fb7185" />
      <polygon points="52,22 54.5,27.5 60,28 55.8,31.6 57,37 52,34 47,37 48.2,31.6 44,28 49.5,27.5" fill="#60a5fa" />
      {/* Central Zodiac Auracite Diamond */}
      <polygon points="40,39 48,50 40,61 32,50" fill="#e8c36e" stroke="#100c12" strokeWidth="1.4" />
      <polygon points="40,44 44,50 40,56 36,50" fill="#fffbeb" fillOpacity="0.85" />
    </svg>
  );
}
