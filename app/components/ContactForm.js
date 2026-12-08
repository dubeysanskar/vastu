"use client";
import { useState } from "react";
import { services, site } from "../data";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = [
      `Namaste! I'd like to book a consultation.`,
      `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.email && `Email: ${f.email}`,
      f.service && `Interested in: ${f.service}`,
      f.message && `About my space: ${f.message}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label className="field">
          <input name="name" placeholder=" " required />
          <span>Full name</span>
        </label>
        <label className="field">
          <input name="phone" type="tel" placeholder=" " />
          <span>Phone</span>
        </label>
      </div>
      <label className="field">
        <input name="email" type="email" placeholder=" " />
        <span>Email address</span>
      </label>
      <fieldset className="pills">
        <legend>I&apos;m interested in</legend>
        {services.map((s) => (
          <label key={s.title}>
            <input type="radio" name="service" value={s.title} />
            <span>{s.title}</span>
          </label>
        ))}
      </fieldset>
      <label className="field">
        <textarea name="message" rows={3} placeholder=" " />
        <span>Tell us about your space</span>
      </label>
      <button className="btn btn-primary btn-block btn-shine" type="submit">
        {sent ? "Opened WhatsApp — see you there ✓" : "Send on WhatsApp →"}
      </button>
      <p className="form-note">
        Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </form>
  );
}
