"use client";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "../data";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
      <a href="#top" className="brand" aria-label={site.name}>
        <Logo size={42} />
        <span>
          <span className="brand-name">Sharmis Vaastu <em>Griha</em></span>
          <span className="brand-tag">{site.tagline}</span>
        </span>
      </a>
      <nav className={`nav ${open ? "is-open" : ""}`}>
        {nav.map((n, i) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ "--i": i }}>
            <span>{n.label}</span>
          </a>
        ))}
        <a href="#contact" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
          Book Consultation
        </a>
      </nav>
      <button className={`menu-btn ${open ? "is-open" : ""}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span /><span />
      </button>
    </header>
  );
}
