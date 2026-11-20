/** Drawn rooftop scene used when no hero photo is available. */
export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="หลังคาบ้านติดตั้งแผงโซล่าเซลล์">
      <rect width="400" height="300" fill="#0b2545" />
      <polygon points="0,220 200,110 400,220 400,300 0,300" fill="#123a66" />
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={70 + col * 55}
            y={140 + row * 22}
            width={48}
            height={18}
            fill="#1b4d80"
            stroke="#f2a71b"
            strokeWidth="1"
            opacity={0.9}
          />
        ))
      )}
      <circle cx="330" cy="70" r="34" fill="#f2a71b" />
    </svg>
  );
}
