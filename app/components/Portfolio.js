"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { projects } from "../data";

const cats = ["All", ...new Set(projects.map((p) => p.category))];

export default function Portfolio() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const list = useMemo(() => (cat === "All" ? projects : projects.filter((p) => p.category === cat)), [cat]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="filters" role="tablist">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>
            {c}
            <sup>{c === "All" ? projects.length : projects.filter((p) => p.category === c).length}</sup>
          </button>
        ))}
      </div>
      <div className={`bento ${cat === "All" ? "is-all" : ""}`} key={cat} style={{ "--cols": Math.min(list.length, 3) }}>
        {list.map((p, i) => (
          <button key={p.title} className="tile" style={{ "--i": i }} onClick={() => setOpen(p)}>
            <Image src={p.img} alt={p.title} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span className="tile-info">
              <span className="mono-label">{p.category} · {p.tag}</span>
              <strong>{p.title}</strong>
              <span>{p.place}</span>
            </span>
            <span className="tile-plus" aria-hidden>+</span>
          </button>
        ))}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img">
              <Image src={open.img} alt={open.title} fill sizes="(max-width: 900px) 100vw, 60vw" />
            </div>
            <div className="lightbox-body">
              <span className="mono-label">{open.category} · {open.tag}</span>
              <h3>{open.title}</h3>
              <p className="lightbox-place">{open.place} · {open.area}</p>
              <p>{open.text}</p>
              <a href="#contact" className="btn btn-primary" onClick={() => setOpen(null)}>Design something like this</a>
            </div>
            <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          </div>
        </div>
      )}
    </>
  );
}
