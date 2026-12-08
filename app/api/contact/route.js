import nodemailer from "nodemailer";
import { services, site } from "../../data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMITS = { name: 80, email: 120, phone: 20, message: 2000 };
const SERVICES = new Set(services.map((s) => s.title));
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^[+\d][\d\s-]{6,18}$/;

// Basic per-IP rate limit (best effort — resets when the serverless instance recycles).
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

let transporter;
function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 587);
  transporter ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  return transporter;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body.company) return Response.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many enquiries — please try again in a few minutes or call us." }, { status: 429 });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const phone = clean(body.phone, LIMITS.phone);
  const service = SERVICES.has(body.service) ? body.service : "";
  const message = String(body.message ?? "").trim().slice(0, LIMITS.message);

  if (name.length < 2) return Response.json({ error: "Please tell us your name." }, { status: 422 });
  if (!email && !phone) return Response.json({ error: "Please add a phone number or email so we can reach you." }, { status: 422 });
  if (email && !EMAIL_RE.test(email)) return Response.json({ error: "That email address doesn't look right." }, { status: 422 });
  if (phone && !PHONE_RE.test(phone)) return Response.json({ error: "That phone number doesn't look right." }, { status: 422 });

  const tx = getTransporter();
  if (!tx) {
    console.error("[contact] SMTP is not configured — set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    return Response.json({ error: "Email isn't set up yet — please use WhatsApp or call us." }, { status: 503 });
  }

  const to = process.env.MAIL_TO || site.email;
  const from = process.env.MAIL_FROM || `"${site.name} Website" <${process.env.SMTP_USER}>`;

  const rows = [
    ["Name", name],
    ["Phone", phone || "—"],
    ["Email", email || "—"],
    ["Service", service || "—"],
  ];
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e8dcc8;border-radius:10px;overflow:hidden">
    <div style="background:#2c1a0e;color:#faf6ee;padding:20px 24px">
      <div style="font-size:12px;letter-spacing:2px;color:#c9991a">NEW WEBSITE ENQUIRY</div>
      <div style="font-size:20px;margin-top:4px">${esc(name)}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="padding:10px 24px;color:#8a6a4f;width:110px;border-bottom:1px solid #f0e9da">${k}</td><td style="padding:10px 24px;border-bottom:1px solid #f0e9da">${esc(v)}</td></tr>`).join("")}
    </table>
    <div style="padding:18px 24px;font-size:14px;line-height:1.6;white-space:pre-wrap">${message ? esc(message) : "<em style='color:#8a6a4f'>No message</em>"}</div>
  </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${message}`;

  try {
    await tx.sendMail({
      from,
      to,
      replyTo: email ? { name, address: email } : undefined,
      subject: `New enquiry from ${name}${service ? ` — ${service}` : ""}`,
      text,
      html,
    });

    if (email && process.env.AUTO_REPLY !== "false") {
      // Only letters in the greeting, so the auto-reply can't be abused to carry links/spam to third parties.
      const greet = name.replace(/[^\p{L}\s.'-]/gu, "").trim().split(/\s+/)[0]?.slice(0, 30) || "there";
      await tx
        .sendMail({
          from,
          to: email,
          subject: `We've received your enquiry — ${site.name}`,
          text: `Namaste ${greet},\n\nThank you for reaching out to ${site.name}. We've received your enquiry and will get back to you within one working day (${site.hours}).\n\nFor anything urgent, call or WhatsApp us on ${site.phone}.\n\nWarm regards,\n${site.name}\n${site.motto}`,
        })
        .catch((e) => console.error("[contact] auto-reply failed:", e.message));
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed:", e.message);
    return Response.json({ error: "We couldn't send your message right now — please try WhatsApp or call us." }, { status: 502 });
  }
}
