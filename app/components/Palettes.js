"use client";
import { useState } from "react";
import { palettes, elementColors } from "../data";

const icons = { Earth: "⊕", Water: "〰", Fire: "△", Air: "◎", Space: "○" };

export default function Palettes() {
  const [i, setI] = useState(0);
  const p = palettes[i];
  const [copied, setCopied] = useState("");

  const copy = async (c) => {
    try { await navigator.clipboard.writeText(c); setCopied(c); setTimeout(() => setCopied(""), 1200); } catch {}
  };

  return (
    <div className="palettes">
      <div className="palette-tabs" role="tablist">
        {palettes.map((x, n) => (
          <button
            key={x.element}
            role="tab"
            aria-selected={n === i}
            className={n === i ? "is-active" : ""}
            style={{ "--el": elementColors[x.element] }}
            onClick={() => setI(n)}
          >
            <span className="palette-icon">{icons[x.element]}</span>
            {x.element}
          </button>
        ))}
      </div>
      <div className="palette-body" key={p.element}>
        <div className="swatches">
          {p.colors.map((c, n) => (
            <button key={c} className="swatch" style={{ background: c, "--n": n }} onClick={() => copy(c)} aria-label={`Copy ${c}`}>
              <span>{copied === c ? "Copied!" : c}</span>
            </button>
          ))}
        </div>
        <div className="palette-info">
          <span className="mono-label">{p.mood}</span>
          <h3>The {p.element} palette</h3>
          <p>Best expressed in the <strong>{p.zone}</strong> of your home, through:</p>
          <ul>{p.materials.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
