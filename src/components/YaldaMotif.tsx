interface YaldaMotifProps {
  compact?: boolean;
}

const SEED_ROWS: Array<{ y: number; xs: number[] }> = [
  { y: 120, xs: [-18, 0, 18] },
  { y: 135, xs: [-30, -12, 6, 24] },
  { y: 150, xs: [-36, -18, 0, 18, 36] },
  { y: 165, xs: [-42, -24, -6, 12, 30, 42] },
  { y: 180, xs: [-36, -18, 0, 18, 36] },
  { y: 195, xs: [-30, -12, 6, 24] },
  { y: 210, xs: [-18, 0, 18] },
];

export function YaldaMotif({ compact = false }: YaldaMotifProps) {
  return (
    <div className="w-full overflow-hidden bg-[#29473E] select-none" aria-hidden="true">
      <svg
        viewBox={compact ? '220 55 460 215' : '0 0 900 310'}
        className={`w-full block ${compact ? 'h-36 md:h-44' : 'h-48 sm:h-64 md:h-72 lg:h-80'}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={compact ? 'yaldaLatticeCompact' : 'yaldaLatticeFull'}
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path
              d="M 0 0 L 56 0 M 0 0 L 0 56"
              fill="none"
              stroke="#B08D57"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Deep pine diamond lattice background */}
        <rect
          x="0"
          y="0"
          width="900"
          height="310"
          fill={`url(#${compact ? 'yaldaLatticeCompact' : 'yaldaLatticeFull'})`}
        />

        {/* Horizontal antique gold ground lines */}
        <line x1="0" y1="286" x2="900" y2="286" stroke="#B08D57" strokeWidth="1.2" strokeOpacity="0.7" />
        <line x1="0" y1="296" x2="900" y2="296" stroke="#B08D57" strokeWidth="0.9" strokeOpacity="0.55" />

        {/* Left: Persian Pointed Arch (Iwan) */}
        <g stroke="#B89B64" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 65 296 L 65 182 Q 65 112 135 66 Q 205 112 205 182 L 205 296" />
          <path d="M 80 296 L 80 185 Q 80 124 135 84 Q 190 124 190 185 L 190 296" strokeOpacity="0.82" />
        </g>

        {/* Left Olive/Laurel Sprig */}
        <g fill="#B89B64" stroke="#B89B64" strokeOpacity="0.85" fillOpacity="0.78">
          <path d="M 295 248 Q 258 214 232 162" fill="none" strokeWidth="1.4" />
          <ellipse cx="266" cy="212" rx="14" ry="5" transform="rotate(-38 266 212)" />
          <ellipse cx="250" cy="192" rx="13" ry="4.5" transform="rotate(-48 250 192)" />
          <ellipse cx="235" cy="171" rx="11" ry="4" transform="rotate(-55 235 171)" />
          <line x1="295" y1="248" x2="238" y2="238" strokeWidth="1.1" strokeOpacity="0.6" />
        </g>

        {/* Center Concentric Gold Rings */}
        <circle cx="450" cy="162" r="108" fill="none" stroke="#B89B64" strokeWidth="1.2" strokeOpacity="0.75" />
        <circle cx="450" cy="162" r="96" fill="none" stroke="#B89B64" strokeWidth="0.9" strokeOpacity="0.5" />

        {/* Center Yalda Pomegranate */}
        <g transform="translate(450, 0)">
          {/* Crown */}
          <path
            d="M -22 86 L -18 64 L -5 78 L 8 63 L 18 79 L 25 65 L 22 86 Z"
            fill="#94262A"
            stroke="#D6B174"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Body */}
          <circle cx="0" cy="166" r="82" fill="#94262A" stroke="#D6B174" strokeWidth="1.6" />
          {/* Inner cream/gold rind arc */}
          <circle cx="0" cy="166" r="65" fill="none" stroke="#E0BE86" strokeWidth="1.8" strokeOpacity="0.9" />
          {/* Pomegranate seeds grid */}
          {SEED_ROWS.map((row) =>
            row.xs.map((x, idx) => (
              <ellipse
                key={`${row.y}-${idx}`}
                cx={x}
                cy={row.y}
                rx="5.5"
                ry="7"
                fill={(idx + row.y) % 2 === 0 ? '#D4A15F' : '#C98A52'}
                fillOpacity="0.92"
              />
            ))
          )}
        </g>

        {/* Right Olive/Laurel Sprig */}
        <g fill="#B89B64" stroke="#B89B64" strokeOpacity="0.85" fillOpacity="0.78">
          <path d="M 605 248 Q 642 214 668 162" fill="none" strokeWidth="1.4" />
          <ellipse cx="634" cy="212" rx="14" ry="5" transform="rotate(38 634 212)" />
          <ellipse cx="650" cy="192" rx="13" ry="4.5" transform="rotate(48 650 192)" />
          <ellipse cx="665" cy="171" rx="11" ry="4" transform="rotate(55 665 171)" />
          <line x1="605" y1="248" x2="662" y2="238" strokeWidth="1.1" strokeOpacity="0.6" />
        </g>

        {/* Right: Chinese Pagoda Pavilion */}
        <g stroke="#B89B64" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {/* Upper roof */}
          <path d="M 712 126 L 732 104 L 818 104 L 838 126 Z" />
          {/* Lower roof eaves */}
          <path d="M 692 152 Q 718 138 730 126 L 820 126 Q 832 138 858 152 Z" />
          {/* Columns */}
          <line x1="712" y1="152" x2="712" y2="296" />
          <line x1="738" y1="152" x2="738" y2="296" />
          <line x1="775" y1="152" x2="775" y2="296" />
          <line x1="812" y1="152" x2="812" y2="296" />
          <line x1="838" y1="152" x2="838" y2="296" />
          {/* Balustrade bar */}
          <line x1="696" y1="256" x2="854" y2="256" strokeOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}
