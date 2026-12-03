import React from 'react';

interface GenovarisLogoProps {
  variant?: 'card' | 'inline' | 'nav' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function GenovarisIconMark({
  size = 36,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  const idPrefix = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-hidden="true"
      shapeRendering="geometricPrecision"
    >
      <defs>
        <linearGradient id={`${idPrefix}-navy-grad`} x1="12" y1="14" x2="88" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#082847" />
          <stop offset="55%" stopColor="#0C3559" />
          <stop offset="100%" stopColor="#12518A" />
        </linearGradient>

        <linearGradient id={`${idPrefix}-leaf-grad`} x1="55" y1="78" x2="88" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B662D" />
          <stop offset="55%" stopColor="#247A37" />
          <stop offset="100%" stopColor="#359A4B" />
        </linearGradient>

        <linearGradient id={`${idPrefix}-dna-green`} x1="10" y1="20" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B662D" />
          <stop offset="100%" stopColor="#359A4B" />
        </linearGradient>
      </defs>

      <g>
        <g>
          <line x1="16" y1="28" x2="28" y2="24" stroke="#0C3559" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.85" />
          <line x1="14" y1="40" x2="26" y2="38" stroke="#0C3559" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.85" />
          <line x1="15" y1="52" x2="25" y2="52" stroke="#247A37" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.9" />

          <circle cx="16" cy="28" r="3.2" fill={`url(#${idPrefix}-navy-grad)`} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="28" cy="24" r="3.6" fill={`url(#${idPrefix}-dna-green)`} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="14" cy="40" r="3.4" fill={`url(#${idPrefix}-dna-green)`} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="26" cy="38" r="3.2" fill={`url(#${idPrefix}-navy-grad)`} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="15" cy="52" r="3.5" fill={`url(#${idPrefix}-navy-grad)`} stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="25" cy="52" r="3.2" fill={`url(#${idPrefix}-dna-green)`} stroke="#FFFFFF" strokeWidth="1" />
        </g>

        <path
          d="M 74 26 
             C 66 17, 56 12, 45 12 
             C 24.5 12, 10 27.5, 10 49 
             C 10 71 25.5 87 47 87 
             C 67 87, 82 74, 85 54 
             L 85 48 
             L 50 48"
          fill="none"
          stroke={`url(#${idPrefix}-navy-grad)`}
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <line
          x1="52"
          y1="48"
          x2="85"
          y2="48"
          stroke={`url(#${idPrefix}-navy-grad)`}
          strokeWidth="11"
          strokeLinecap="round"
        />

        <path
          d="M 64 21 C 57 17.5, 49 16, 43 16 C 28 16, 17 28, 16 44"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />

        <g>
          <path
            d="M 54 78 
               C 54 78, 59 66, 73 60 
               C 83 55, 89 57, 90 57 
               C 90 57, 88 68, 80 77 
               C 72 86, 62 86, 54 78 Z"
            fill={`url(#${idPrefix}-leaf-grad)`}
          />
          <path
            d="M 55 78 C 62 76, 72 70, 89 58"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          <path
            d="M 66 74 C 70 70, 76 68, 81 66"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </g>

        <circle cx="85" cy="48" r="2.2" fill="#FFFFFF" stroke="#0C3559" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function GenovarisLogo({
  variant = 'card',
  size = 'md',
  className = '',
}: GenovarisLogoProps) {
  if (variant === 'icon') {
    const pxSize = size === 'sm' ? 28 : size === 'lg' ? 48 : 36;
    return <GenovarisIconMark size={pxSize} className={className} />;
  }

  if (variant === 'nav' || variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 group ${className}`}>
        <span className="w-9 h-9 rounded-full bg-[#F3F8F5] dark:bg-[#F2F5F4] border border-[#D4E4DC] dark:border-[#343D41] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
          <GenovarisIconMark size={26} />
        </span>
        <span className="inline-flex items-baseline gap-1.5 font-display">
          <span className="text-[18px] font-bold tracking-tight">
            <span className="text-[#0C3559] dark:text-[#F2F5F4]">Geno</span>
            <span className="text-[#247A37] dark:text-[#45B665]">varis</span>
          </span>
          <span className="text-[12px] font-medium font-sans text-[#526A62] dark:text-[#9AA5A4] hidden sm:inline">
            Lifesciences
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1B2022] rounded-[28px] border border-[#D4E4DC] dark:border-[#2B3235] font-sans ${className}`}>
      <div className="w-28 h-28 mb-4 flex items-center justify-center rounded-full bg-[#F3F8F5] dark:bg-[#F2F5F4] border border-[#D4E4DC] dark:border-[#343D41] p-4">
        <GenovarisIconMark size={88} />
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold font-display tracking-tight">
          <span className="text-[#0C3559] dark:text-[#F2F5F4]">Geno</span>
          <span className="text-[#247A37] dark:text-[#45B665]">varis</span>
        </div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[#526A62] dark:text-[#9AA5A4] uppercase mt-1">
          Lifesciences
        </p>
        <p className="text-xs font-medium text-[#526A62] dark:text-[#9AA5A4] mt-2">
          Innovating Life. Enhancing Tomorrow.
        </p>
      </div>
    </div>
  );
}
