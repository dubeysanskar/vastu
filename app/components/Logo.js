/**
 * Sharmis Vaastu Griha mark — a home (griha) whose roof is the compass's
 * north point (disha), holding a diya flame, inside a compass ring.
 */
export default function Logo({ size = 36, animated = true }) {
  return (
    <svg className={`logo ${animated ? "is-animated" : ""}`} viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      <g className="logo-ring">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1" opacity=".35" />
        {[45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1="24" y1="2.5" x2="24" y2={a % 90 ? "5" : "6"} stroke="currentColor" strokeWidth="1.2"
            strokeLinecap="round" transform={`rotate(${a} 24 24)`} opacity=".7" />
        ))}
      </g>
      {/* roof rising into the north point */}
      <path d="M11 25 L24 4 L37 25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {/* walls */}
      <path d="M15 21.5 V37 H33 V21.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {/* diya */}
      <path className="logo-flame" d="M24 21 C27.2 24.6 27.6 28 24 31 C20.4 28 20.8 24.6 24 21 Z" fill="var(--gold, #c9991a)" />
      <path d="M19.5 32 Q24 35.5 28.5 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
