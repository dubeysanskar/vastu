"use client";
import { useEffect, useRef, useState } from "react";
import { dayPath } from "../data";

/** Sticky scroll section: the sun travels an arc as you scroll through the day. */
export default function DayPath() {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / (total || 1))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const idx = Math.min(dayPath.length - 1, Math.floor(p * dayPath.length));
  // sun along a semicircle: left (East) -> top -> right (West)
  const a = Math.PI * (1 - p);
  const sx = 50 + 42 * Math.cos(a);
  const sy = 92 - 78 * Math.sin(a);
  // sky goes dawn -> noon -> dusk -> night
  const hue = p < 0.5 ? 30 + p * 40 : 50 - (p - 0.5) * 60;
  const light = p < 0.8 ? 92 - Math.abs(p - 0.45) * 20 : 82 - (p - 0.8) * 250;

  return (
    <section ref={ref} className={`daypath ${p > 0.82 ? "is-night" : ""}`} style={{ "--sky": `hsl(${hue} 60% ${light}%)`, "--night": p > 0.82 ? 1 : 0 }}>
      <div className="daypath-sticky">
        <div className="container daypath-grid">
          <div>
            <p className="eyebrow">A DAY IN A VASTU HOME</p>
            <h2>Follow the sun, <em className="accent">room by room</em></h2>
            <div className="daypath-steps">
              {dayPath.map((d, i) => (
                <div key={d.time} className={`daypath-step ${i === idx ? "is-active" : ""}`}>
                  <span className="mono-label">{d.time} · {d.dir}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="sky">
            <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden>
              <path d="M8 92 A42 78 0 0 1 92 92" className="sky-arc" />
              <path d="M8 92 A42 78 0 0 1 92 92" className="sky-arc-done" style={{ strokeDashoffset: 1 - p }} pathLength="1" />
              <line x1="0" y1="92" x2="100" y2="92" className="sky-ground" />
              <text x="8" y="98" className="sky-dir">E</text>
              <text x="50" y="98" className="sky-dir" textAnchor="middle">S</text>
              <text x="92" y="98" className="sky-dir" textAnchor="end">W</text>
              <g className="sun" style={{ transform: `translate(${sx}px, ${sy}px)` }}>
                <circle r="9" className="sun-glow" />
                <circle r="4.5" className="sun-core" />
              </g>
            </svg>
            <div className="sky-time">{dayPath[idx].time}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
