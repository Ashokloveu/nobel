import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  onClick,
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 cursor-pointer select-none group ${className}`}
      id="college-logo"
    >
      {/* College Crest Emblem */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className={size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12 sm:w-14 sm:h-14'}
        >
          <defs>
            <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id="crestNavy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Outer Octagonal Golden Star/Spokes */}
          <polygon
            points="50,2 62,14 79,7 83,24 98,28 92,44 100,58 87,68 88,86 71,88 64,100 50,93 36,100 29,88 12,86 13,68 0,58 8,44 2,28 17,24 21,7 38,14"
            fill="url(#crestGold)"
            stroke="#b45309"
            strokeWidth="1.2"
          />

          {/* Inner Navy Ring */}
          <circle cx="50" cy="50" r="38" fill="url(#crestNavy)" stroke="#fbbf24" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="33" fill="#0f2144" stroke="#fbbf24" strokeDasharray="2,2" strokeWidth="1" />

          {/* Decorative Inner Shield */}
          <path
            d="M 32,32 L 68,32 C 68,32 68,56 50,68 C 32,56 32,32 32,32 Z"
            fill="#ffffff"
            stroke="#fbbf24"
            strokeWidth="1.5"
          />

          {/* Open Book Graphic */}
          <path
            d="M 50,49 Q 42,42 37,45 L 37,56 Q 42,53 50,57 Q 58,53 63,56 L 63,45 Q 58,42 50,49 Z"
            fill="#1e3a8a"
          />
          {/* Book Spine */}
          <line x1="50" y1="49" x2="50" y2="57" stroke="#fbbf24" strokeWidth="1.5" />

          {/* Flame of Knowledge / Torch atop book */}
          <path
            d="M 50,35 C 47,38 46,41 50,44 C 54,41 53,38 50,35 Z"
            fill="#ea580c"
          />
          <path
            d="M 50,37 C 48.5,39 48,41 50,43 C 52,41 51.5,39 50,37 Z"
            fill="#fbbf24"
          />

          {/* Stars & Laurels */}
          <circle cx="43" cy="27" r="1.5" fill="#fbbf24" />
          <circle cx="50" cy="24" r="2" fill="#fbbf24" />
          <circle cx="57" cy="27" r="1.5" fill="#fbbf24" />
        </svg>
      </div>

      {/* College Typography */}
      <div className="flex flex-col">
        <span
          className={`font-extrabold tracking-tight font-display transition-colors ${
            size === 'sm'
              ? 'text-lg leading-tight'
              : size === 'lg'
              ? 'text-2xl sm:text-3xl leading-none'
              : 'text-xl sm:text-2xl leading-none'
          } ${isDark ? 'text-white' : 'text-[#0f2444] group-hover:text-blue-900'}`}
        >
          NOBEL
        </span>
        <span
          className={`font-bold tracking-wider uppercase font-display ${
            size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[11px] sm:text-xs'
          } ${isDark ? 'text-amber-400' : 'text-[#0f2444]'}`}
        >
          MULTIPLE COLLEGE
        </span>
        <span
          className={`font-medium tracking-wide ${
            size === 'sm' ? 'text-[8px]' : 'text-[10px] sm:text-[11px]'
          } ${isDark ? 'text-slate-300' : 'text-slate-500'}`}
        >
          Bardibas, Mahottari
        </span>
      </div>
    </div>
  );
};
