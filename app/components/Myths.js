"use client";
import { useState } from "react";
import { myths } from "../data";

export default function Myths() {
  const [flipped, setFlipped] = useState({});
  const toggle = (i) => setFlipped((f) => ({ ...f, [i]: !f[i] }));
  return (
    <div className="myths">
      {myths.map((m, i) => (
        <div key={m.myth} data-reveal style={{ "--d": `${i * 90}ms` }}>
          <div
            className={`flip ${flipped[i] ? "is-flipped" : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={!!flipped[i]}
            onClick={() => toggle(i)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(i))}
          >
            <div className="flip-inner">
              <div className="flip-face flip-front">
                <span className="flip-tag">Myth</span>
                <strong>&ldquo;{m.myth}&rdquo;</strong>
                <span className="flip-cta">Tap to bust it ↻</span>
              </div>
              <div className="flip-face flip-back">
                <span className="flip-tag">Fact</span>
                <strong>{m.fact}</strong>
                <span className="flip-cta">Busted ✓</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
