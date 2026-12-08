export default function Logo({ size = 34 }) {
  return (
    <svg className="logo" viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <g className="logo-spin">
        <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth=".8" strokeDasharray="1.5 2.5" />
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth=".6" transform={`rotate(${a} 20 20)`} opacity=".5" />
        ))}
      </g>
      <circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M20 13 L23 20 L20 27 L17 20 Z" fill="currentColor" />
    </svg>
  );
}
