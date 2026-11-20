const COLUMNS = 6;
const ROWS = 3;

/** Decorative stand-in drawn when no photo exists for an image slot. */
export default function SolarPatternFallback({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id="solar-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123a66" />
          <stop offset="1" stopColor="#0b2545" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#solar-sky)" />
      <circle cx="268" cy="40" r="20" fill="#f2a71b" opacity="0.9" />
      <g transform="translate(46 70) skewX(-18)">
        {Array.from({ length: ROWS }).map((_, row) =>
          Array.from({ length: COLUMNS }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={col * 40}
              y={row * 26}
              width={36}
              height={22}
              fill="#1b4d80"
              stroke="#f2a71b"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          ))
        )}
      </g>
    </svg>
  );
}
