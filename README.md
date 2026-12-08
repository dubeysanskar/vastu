# Sharmi's Vaastu Griha — Website

Marketing site for **Sharmi's Vaastu Griha**, a Vastu consultant & interior design studio in Kolkata.
Built with **Next.js 16 (App Router)** and plain JavaScript + CSS — no UI libraries.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Sections

Hero (rotating headline, animated counters, photo collage) · keyword marquee · About · Services ·
**interactive Vastu compass** · **Five-element palette explorer** · **"A day in a Vastu home"** sticky sun-path ·
Portfolio (filters + lightbox) · **60-second Vastu quiz** · Process timeline · **Myth vs Fact flip cards** ·
Testimonials carousel · FAQ accordion · Contact form (emails via SMTP, with WhatsApp fallback) · floating WhatsApp button.

## Editing content

All text, images, services, projects, quiz questions, palettes and FAQs live in **`app/data.js`**.
Styles are in `app/globals.css`; components in `app/components/`.

Images are free Unsplash photos — replace them with the studio's own project photos in `app/data.js`.

## Contact form email (SMTP)

The form posts to `app/api/contact/route.js`, which sends the enquiry with Nodemailer.

1. Copy `.env.example` to `.env.local` and fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (and optionally `MAIL_TO`, `MAIL_FROM`, `AUTO_REPLY`).
2. On Vercel, add the same variables under **Project → Settings → Environment Variables**, then redeploy.

Gmail: enable 2-Step Verification and use an **App Password** as `SMTP_PASS`.
Includes validation, a honeypot field and a basic per-IP rate limit. Visitors also get an automatic confirmation email (disable with `AUTO_REPLY=false`).
