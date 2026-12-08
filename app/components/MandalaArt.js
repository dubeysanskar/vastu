/** Decorative line-art mandala, slowly rotating. */
export default function MandalaArt({ className = "" }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const spokes = Array.from({ length: 32 }, (_, i) => i * 11.25);
  return (
    <svg className={`mandala-art ${className}`} viewBox="0 0 400 400" aria-hidden>
      <g className="ma-outer">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="186" strokeDasharray="2 6" />
        {spokes.map((a) => (
          <line key={a} x1="200" y1="14" x2="200" y2="34" transform={`rotate(${a} 200 200)`} />
        ))}
      </g>
      <g className="ma-mid">
        {petals.map((a) => (
          <path key={a} d="M200 40 C225 90 225 120 200 150 C175 120 175 90 200 40 Z" transform={`rotate(${a} 200 200)`} />
        ))}
        <circle cx="200" cy="200" r="150" />
      </g>
      <g className="ma-inner">
        <rect x="130" y="130" width="140" height="140" />
        <rect x="130" y="130" width="140" height="140" transform="rotate(45 200 200)" />
        <circle cx="200" cy="200" r="70" />
        <circle cx="200" cy="200" r="40" />
        {petals.slice(0, 8).map((a) => (
          <circle key={a} cx="200" cy="130" r="8" transform={`rotate(${a * 2} 200 200)`} />
        ))}
      </g>
    </svg>
  );
}
