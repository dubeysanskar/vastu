"use client";
import { useState } from "react";
import { faqs } from "../data";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faqs">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq ${open === i ? "is-open" : ""}`}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="faq-n">0{i + 1}</span>
            <span>{f.q}</span>
            <span className="faq-icon" aria-hidden />
          </button>
          <div className="faq-a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
