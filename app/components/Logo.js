/**
 * Sharmis Vaastu Griha mark — an arched doorway (griha) holding a lotus,
 * crowned by a four-point compass star (vaastu / direction).
 */
export default function Logo({ size = 40, animated = true, tone = "light" }) {
  const lotus = tone === "dark" ? "#2c1a0e" : "#faf6ee";
  return (
    <svg className={`logo ${animated ? "is-animated" : ""}`} viewBox="10 8 44 53" width={Math.round(size * 44 / 53)} height={size} aria-hidden>
      <path d="M12 60 V30 a20 20 0 0 1 40 0 V60 Z" fill="var(--terracotta, #c4622d)" />
      <path d="M17 60 V31 a15 15 0 0 1 30 0 V60" fill="none" stroke={lotus} strokeWidth="1" opacity=".35" />
      <g className="logo-lotus" fill={lotus}>
        <path d="M32 31 C36.5 37 36.5 45 32 52 C27.5 45 27.5 37 32 31 Z" />
        <path d="M31 52 C24.5 50.5 20 45.5 19.5 38.5 C25 40.5 29 44.5 31 52 Z" opacity=".85" />
        <path d="M33 52 C39.5 50.5 44 45.5 44.5 38.5 C39 40.5 35 44.5 33 52 Z" opacity=".85" />
        <rect x="21" y="53.5" width="22" height="2" rx="1" />
      </g>
      <path className="logo-star" d="M32 14 L33.8 20.2 L40 22 L33.8 23.8 L32 30 L30.2 23.8 L24 22 L30.2 20.2 Z" fill="var(--gold, #c9991a)" />
    </svg>
  );
}
