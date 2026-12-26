export function ResearchBannerMotif() {
  return (
    <div
      className="w-full overflow-hidden bg-[#29473E] select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 900 220"
        className="w-full block h-40 sm:h-48 md:h-52"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="researchLattice"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path
              d="M 0 0 L 48 0 M 0 0 L 0 48"
              fill="none"
              stroke="#B08D57"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="900" height="220" fill="url(#researchLattice)" />

        {/* Horizontal antique gold ground hairlines matching ICTT theme */}
        <line x1="0" y1="196" x2="900" y2="196" stroke="#B08D57" strokeWidth="1.2" strokeOpacity="0.65" />
        <line x1="0" y1="204" x2="900" y2="204" stroke="#B08D57" strokeWidth="0.9" strokeOpacity="0.45" />

        {/* Left: Quantum Orbitals (Physics) */}
        <g transform="translate(175, 108)" fill="none" stroke="#C9AA6E" strokeWidth="1.4" strokeOpacity="0.9">
          <circle cx="0" cy="0" r="56" strokeOpacity="0.32" />
          <ellipse cx="0" cy="0" rx="52" ry="20" transform="rotate(-28)" />
          <ellipse cx="0" cy="0" rx="52" ry="20" transform="rotate(28)" />
          <ellipse cx="0" cy="0" rx="52" ry="20" transform="rotate(90)" strokeOpacity="0.65" />
          <circle cx="0" cy="0" r="7" fill="#94262A" stroke="#E0BE86" strokeWidth="1.4" />
          <circle cx="44" cy="-22" r="3.5" fill="#D4B57B" stroke="none" />
          <circle cx="-38" cy="24" r="3.5" fill="#D4B57B" stroke="none" />
        </g>

        {/* Center: Coordinate Plane & Harmonic Waves (Mathematics) */}
        <g transform="translate(450, 108)" fill="none" stroke="#D4B57B" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="64" strokeOpacity="0.48" />
          <circle cx="0" cy="0" r="56" strokeOpacity="0.24" strokeDasharray="3 4" />
          {/* Cartesian Axes with Arrowheads */}
          <line x1="-58" y1="0" x2="58" y2="0" strokeOpacity="0.52" strokeWidth="1.1" />
          <path d="M 54 -3.5 L 59 0 L 54 3.5" strokeOpacity="0.6" strokeWidth="1.1" />
          <line x1="0" y1="54" x2="0" y2="-54" strokeOpacity="0.52" strokeWidth="1.1" />
          <path d="M -3.5 -50 L 0 -55 L 3.5 -50" strokeOpacity="0.6" strokeWidth="1.1" />
          {/* Subtle Axis Tick Marks */}
          <line x1="-24" y1="-3" x2="-24" y2="3" strokeOpacity="0.42" strokeWidth="1" />
          <line x1="24" y1="-3" x2="24" y2="3" strokeOpacity="0.42" strokeWidth="1" />
          <line x1="-3" y1="-28.5" x2="3" y2="-28.5" strokeOpacity="0.42" strokeWidth="1" />
          <line x1="-3" y1="28.5" x2="3" y2="28.5" strokeOpacity="0.42" strokeWidth="1" />
          {/* Dashed Projection Lines to Extrema */}
          <line x1="-24" y1="0" x2="-24" y2="-28.5" strokeOpacity="0.35" strokeWidth="0.95" strokeDasharray="2.5 3" />
          <line x1="24" y1="0" x2="24" y2="28.5" strokeOpacity="0.35" strokeWidth="0.95" strokeDasharray="2.5 3" />
          {/* Complementary Phase-Shifted Wave */}
          <path
            d="M -48 0 C -36 38, -12 38, 0 0 C 12 -38, 36 -38, 48 0"
            stroke="#C9AA6E"
            strokeOpacity="0.48"
            strokeWidth="1.15"
            strokeDasharray="3.5 3.5"
          />
          {/* Primary Sine Wave */}
          <path
            d="M -48 0 C -36 -38, -12 -38, 0 0 C 12 38, 36 38, 48 0"
            stroke="#E0BE86"
            strokeOpacity="0.95"
            strokeWidth="1.7"
          />
          {/* Intercept & Extrema Nodes */}
          <circle cx="-48" cy="0" r="2.8" fill="#D4B57B" stroke="none" />
          <circle cx="48" cy="0" r="2.8" fill="#D4B57B" stroke="none" />
          <circle cx="-24" cy="-28.5" r="3.5" fill="#D4B57B" stroke="none" />
          <circle cx="24" cy="28.5" r="3.5" fill="#D4B57B" stroke="none" />
          {/* Crimson Origin Center Matching Left & Right Emblems */}
          <circle cx="0" cy="0" r="7.5" fill="#94262A" stroke="#E0BE86" strokeWidth="1.4" />
        </g>

        {/* Right: Neural Graph Nodes (Cognitive Sciences) */}
        <g transform="translate(725, 108)" fill="none" stroke="#C9AA6E" strokeWidth="1.3" strokeOpacity="0.88">
          <circle cx="0" cy="0" r="56" strokeOpacity="0.32" />
          {/* Edges */}
          <path d="M -38 -20 L -6 -34 L 30 -18 L 36 16 L 2 34 L -34 18 Z" strokeOpacity="0.65" />
          <path d="M -38 -20 L 0 0 L 30 -18 M -6 -34 L 0 0 L 36 16 M -34 18 L 0 0 L 2 34" strokeOpacity="0.55" />
          <line x1="-38" y1="-20" x2="36" y2="16" strokeOpacity="0.3" />
          <line x1="-6" y1="-34" x2="2" y2="34" strokeOpacity="0.3" />
          {/* Nodes */}
          <circle cx="0" cy="0" r="7" fill="#94262A" stroke="#E0BE86" strokeWidth="1.4" />
          <circle cx="-38" cy="-20" r="4" fill="#D4B57B" stroke="none" />
          <circle cx="-6" cy="-34" r="4" fill="#D4B57B" stroke="none" />
          <circle cx="30" cy="-18" r="4" fill="#D4B57B" stroke="none" />
          <circle cx="36" cy="16" r="4" fill="#D4B57B" stroke="none" />
          <circle cx="2" cy="34" r="4" fill="#D4B57B" stroke="none" />
          <circle cx="-34" cy="18" r="4" fill="#D4B57B" stroke="none" />
        </g>

        {/* Subtle connecting arcs between the 3 tracks */}
        <path
          d="M 240 108 Q 305 68 370 108"
          fill="none"
          stroke="#D4B57B"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 5"
        />
        <path
          d="M 530 108 Q 595 148 660 108"
          fill="none"
          stroke="#D4B57B"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="4 5"
        />
      </svg>
    </div>
  );
}
