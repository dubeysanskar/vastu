"use client";
import { useRef, useState } from "react";
import { services, site } from "../data";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const values = () => Object.fromEntries(new FormData(formRef.current));

  async function onSubmit(e) {
    e.preventDefault();
    const f = values();
    if (!f.phone && !f.email) {
      setStatus("error");
      setError("Please add a phone number or email so we can reach you.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      formRef.current.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  function sendWhatsApp() {
    const f = values();
    const text = [
      `Namaste! I'd like to book a consultation.`,
      f.name && `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      f.email && `Email: ${f.email}`,
      f.service && `Interested in: ${f.service}`,
      f.message && `About my space: ${f.message}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  if (status === "sent") {
    return (
      <div className="form form-done" role="status">
        <span className="done-mark">✓</span>
        <h3>Thank you — your enquiry is on its way.</h3>
        <p>We&apos;ll get back to you within one working day. For anything urgent, call or WhatsApp us on {site.phone}.</p>
        <button className="btn btn-ghost-light" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate={false}>
      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form-row">
        <label className="field">
          <input name="name" placeholder=" " required minLength={2} maxLength={80} autoComplete="name" />
          <span>Full name *</span>
        </label>
        <label className="field">
          <input name="phone" type="tel" placeholder=" " maxLength={20} autoComplete="tel" inputMode="tel" />
          <span>Phone</span>
        </label>
      </div>
      <label className="field">
        <input name="email" type="email" placeholder=" " maxLength={120} autoComplete="email" />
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
        <textarea name="message" rows={3} placeholder=" " maxLength={2000} />
        <span>Tell us about your space</span>
      </label>

      {status === "error" && <p className="form-error" role="alert">{error}</p>}

      <button className="btn btn-primary btn-block btn-shine" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <><span className="spinner" aria-hidden /> Sending…</> : "Send enquiry →"}
      </button>
      <button type="button" className="btn btn-wa btn-block" onClick={sendWhatsApp}>
        Or send on WhatsApp
      </button>
      <p className="form-note">We reply within one working day · {site.hours}</p>
    </form>
  );
}
