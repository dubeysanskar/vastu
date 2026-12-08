/** Sharmi's Vaastu Griha mark — house with an eight-point Vaastu star (from the studio's logo). */
const STAR = "M550.0 345.0 L557.7 388.5 L581.1 375.9 L568.5 399.3 L612.0 407.0 L568.5 414.7 L581.1 438.1 L557.7 425.5 L550.0 469.0 L542.3 425.5 L518.9 438.1 L531.5 414.7 L488.0 407.0 L531.5 399.3 L518.9 375.9 L542.3 388.5 Z";

export default function Logo({ size = 40, animated = true }) {
  return (
    <svg className={`logo ${animated ? "is-animated" : ""}`} viewBox="362 176 376 340" width={Math.round((size * 376) / 340)} height={size} aria-hidden>
      <g fill="none" stroke="#bb8a3e" strokeWidth="18" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M384 330 L550 194 L716 330" />
        <path d="M416 324 V498 H684 V324" strokeLinejoin="round" />
      </g>
      <rect x="628" y="226" width="29" height="64" fill="#bb8a3e" />
      <g className="logo-star">
        <path d={STAR} fill="#9a5f12" />
        <circle cx="550" cy="407" r="12" fill="#faf6ee" />
      </g>
    </svg>
  );
}
