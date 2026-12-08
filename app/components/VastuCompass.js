"use client";
import { useState } from "react";
import { directions, elementColors } from "../data";

const C = 180, R_OUT = 150, R_IN = 62;
const angleOf = (i) => i * 45; // N = 0°, clockwise
const pt = (r, deg) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)];
};
const wedge = (i) => {
  const a = angleOf(i);
  const [x1, y1] = pt(R_OUT, a - 22.5), [x2, y2] = pt(R_OUT, a + 22.5);
  const [x3, y3] = pt(R_IN, a + 22.5), [x4, y4] = pt(R_IN, a - 22.5);
  return `M${x1} ${y1} A${R_OUT} ${R_OUT} 0 0 1 ${x2} ${y2} L${x3} ${y3} A${R_IN} ${R_IN} 0 0 0 ${x4} ${y4} Z`;
};

export default function VastuCompass() {
  const [active, setActive] = useState(1);
  const d = directions[active];
  const rgb = elementColors[d.element];

  return (
    <div className="compass" style={{ "--el": rgb }}>
      <div className="compass-wheel">
        <svg viewBox="0 0 360 360" role="group" aria-label="Vastu directions">
          <circle cx={C} cy={C} r={R_OUT + 14} className="compass-ring" />
          {directions.map((dir, i) => {
            const col = elementColors[dir.element];
            const [lx, ly] = pt(R_OUT + 26, angleOf(i));
            return (
              <g key={dir.key}>
                <path
                  d={wedge(i)}
                  className={`compass-wedge ${i === active ? "is-active" : ""}`}
                  style={{ fill: `rgba(${col}, ${i === active ? 0.85 : 0.18})` }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${dir.name}: ${dir.meaning}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                />
                <text x={lx} y={ly} className={`compass-label ${i === active ? "is-active" : ""}`} dominantBaseline="middle" textAnchor="middle">
                  {dir.key}
                </text>
              </g>
            );
          })}
          <g className="compass-needle" style={{ transform: `rotate(${angleOf(active)}deg)` }}>
            <path d={`M${C} ${C - R_OUT - 3} L${C + 7} ${C - R_OUT - 15} L${C - 7} ${C - R_OUT - 15} Z`} />
          </g>
          <circle cx={C} cy={C} r={R_IN - 10} className="compass-core" />
          <text x={C} y={C - 6} className="compass-hindi" textAnchor="middle">वास्तु</text>
          <text x={C} y={C + 14} className="compass-sub" textAnchor="middle">{d.sanskrit.toUpperCase()}</text>
        </svg>
        <p className="compass-hint">Hover or tap a direction</p>
      </div>

      <div className="compass-panel" key={d.key}>
        <span className="mono-label">{d.name} · {d.sanskrit}</span>
        <h3>{d.meaning}</h3>
        <span className="chip"><i /> {d.element}</span>
        <p>{d.tip}</p>
        <span className="mono-label small">Best suited for</span>
        <ul>
          {d.rooms.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
    </div>
  );
}
