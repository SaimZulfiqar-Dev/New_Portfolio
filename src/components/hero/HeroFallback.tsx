/**
 * Static SVG stand-in for the 3D scene. Used as the placeholder while the
 * WebGL chunk loads (zero layout shift) and as the fallback when WebGL isn't
 * available. Mirrors the 3D composition: AI core, orbit rings, web panel.
 */
export default function HeroFallback({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Abstract illustration of a faceted core with orbit rings and a browser window"
      className={className}
    >
      <ellipse cx="200" cy="200" rx="165" ry="62" fill="none" stroke="#141414" strokeOpacity="0.55" strokeWidth="1" transform="rotate(-18 200 200)" />
      <ellipse cx="200" cy="200" rx="140" ry="140" fill="none" stroke="#141414" strokeOpacity="0.12" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="120" ry="44" fill="none" stroke="#1d4ed8" strokeOpacity="0.7" strokeWidth="1.5" transform="rotate(32 200 200)" />

      {/* faceted core */}
      <g transform="translate(200 200)">
        <polygon points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39" fill="#1d4ed8" />
        <polygon points="0,-78 68,-39 0,0" fill="#3b6cf0" />
        <polygon points="0,-78 -68,-39 0,0" fill="#2a5be0" />
        <polygon points="-68,-39 -68,39 0,0" fill="#1a43b8" />
        <polygon points="68,-39 68,39 0,0" fill="#1f4fd0" />
        <polygon points="0,78 68,39 0,0" fill="#183ca3" />
        <polygon points="0,78 -68,39 0,0" fill="#1a43b8" />
        <polygon points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39" fill="none" stroke="#faf8f4" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      {/* network nodes */}
      {[
        [70, 120, 6],
        [330, 150, 5],
        [95, 300, 4],
        [315, 290, 7],
        [200, 40, 4],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <line x1="200" y1="200" x2={cx} y2={cy} stroke="#1d4ed8" strokeOpacity="0.25" />
          <circle cx={cx} cy={cy} r={r} fill={i % 2 ? "#141414" : "#1d4ed8"} />
        </g>
      ))}

      {/* browser panel */}
      <g transform="translate(262 60) rotate(8)">
        <rect width="104" height="70" rx="6" fill="#ffffff" stroke="#141414" strokeOpacity="0.55" />
        <rect x="10" y="10" width="84" height="7" rx="3" fill="#1d4ed8" />
        <rect x="10" y="26" width="56" height="5" rx="2.5" fill="#d9d5cb" />
        <rect x="10" y="37" width="42" height="5" rx="2.5" fill="#d9d5cb" />
        <rect x="10" y="49" width="30" height="12" rx="3" fill="#e8eeff" />
      </g>
    </svg>
  );
}
