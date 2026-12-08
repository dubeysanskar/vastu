"use client";
import { useEffect, useState } from "react";
import { testimonials } from "../data";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const go = (d) => setI((n) => (n + d + testimonials.length) % testimonials.length);

  return (
    <div className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <span className="carousel-mark" aria-hidden>&ldquo;</span>
      <div className="carousel-stage">
        {testimonials.map((t, n) => (
          <figure key={t.name} className={`slide ${n === i ? "is-active" : ""}`} aria-hidden={n !== i}>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="avatar">{t.initials}</span>
              <span><strong>{t.name}</strong><span className="mono-label">{t.city}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel-controls">
        <button onClick={() => go(-1)} aria-label="Previous">←</button>
        <div className="dots">
          {testimonials.map((t, n) => (
            <button key={t.name} className={n === i ? "is-active" : ""} onClick={() => setI(n)} aria-label={`Show testimonial ${n + 1}`}>
              {n === i && !paused && <span className="dot-fill" />}
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next">→</button>
      </div>
    </div>
  );
}
