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
Testimonials carousel · FAQ accordion · Contact (sends the enquiry to WhatsApp) · floating WhatsApp button.

## Editing content

All text, images, services, projects, quiz questions, palettes and FAQs live in **`app/data.js`**.
Styles are in `app/globals.css`; components in `app/components/`.

Images are free Unsplash photos — replace them with the studio's own project photos in `app/data.js`.
