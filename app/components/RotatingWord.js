"use client";
import { useEffect, useState } from "react";

export default function RotatingWord({ words, interval = 2600 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="rotator" aria-live="polite">
      <span className="rotator-sizer" aria-hidden>{words.reduce((a, b) => (a.length > b.length ? a : b))}</span>
      {words.map((w, n) => (
        <span key={w} className={`rotator-word ${n === i ? "is-active" : ""}`} aria-hidden={n !== i}>
          {w}
        </span>
      ))}
    </span>
  );
}
