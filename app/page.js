import Image from "next/image";
import Header from "./components/Header";
import Motion from "./components/Motion";
import MandalaArt from "./components/MandalaArt";
import RotatingWord from "./components/RotatingWord";
import Counter from "./components/Counter";
import Spotlight from "./components/Spotlight";
import VastuCompass from "./components/VastuCompass";
import Palettes from "./components/Palettes";
import Portfolio from "./components/Portfolio";
import Quiz from "./components/Quiz";
import Myths from "./components/Myths";
import DayPath from "./components/DayPath";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import Logo from "./components/Logo";
import { site, img, stats, marquee, pillars, services, steps, nav } from "./data";

const Eyebrow = ({ children }) => <p className="eyebrow" data-reveal>{children}</p>;

function Words({ text, base = 0 }) {
  return text.split(" ").map((w, i) => (
    <span key={i}><span className="word"><span style={{ animationDelay: `${base + i * 90}ms` }}>{w}</span></span>{" "}</span>
  ));
}

export default function Home() {
  return (
    <>
      <Motion />
      <Header />
      <main id="top">
        {/* ───── HERO ───── */}
        <section className="hero">
          <MandalaArt className="hero-mandala" />
          <div className="hero-copy">
            <p className="eyebrow hero-in" style={{ animationDelay: "100ms" }}>Vastu Consultant &amp; Interior Designer · Kolkata</p>
            <h1>
              <Words text="Good design has a sense of" base={250} />
              <span className="word"><span style={{ animationDelay: "850ms" }}><RotatingWord words={["direction.", "balance.", "purpose.", "peace."]} /></span></span>
            </h1>
            <p className="lead hero-in" style={{ animationDelay: "1100ms" }}>
              We blend 5,000 years of Vastu Shastra with modern interior design — so your home doesn&apos;t just
              <em> look</em> right, it <em>feels</em> right. Site visits across Kolkata, online consultations everywhere.
            </p>
            <div className="hero-ctas hero-in" style={{ animationDelay: "1250ms" }}>
              <a href="#quiz" className="btn btn-primary btn-shine">Find your true north →</a>
              <a href="#portfolio" className="btn btn-outline">Walk through our work</a>
            </div>
            <dl className="stats hero-in" style={{ animationDelay: "1400ms" }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <dt><Counter value={s.value} suffix={s.suffix} /></dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-media">
            <div className="hero-img hero-img-main">
              <Image src={img.living} alt="Warm, Vastu-aligned living room" fill priority sizes="(max-width: 1000px) 80vw, 34vw" />
            </div>
            <div className="hero-img hero-img-small" data-parallax="0.12">
              <Image src={img.diya} alt="Brass oil lamp with flowers" fill sizes="200px" />
            </div>
            <div className="badge" aria-hidden>
              <svg viewBox="0 0 120 120">
                <defs><path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
                <text><textPath href="#circ">EST. 2008 · VASTU + INTERIORS · KOLKATA · </textPath></text>
              </svg>
              <span>15+<small>yrs</small></span>
            </div>
            <div className="featured-card" data-parallax="-0.06">
              <span className="mono-label">Featured project</span>
              <strong>The Mehta Residence</strong>
              <span>Vastu-compliant renovation · 4,200 sq ft</span>
            </div>
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
        </section>

        {/* ───── MARQUEE ───── */}
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}<b>✦</b></span>)}
          </div>
        </div>

        {/* ───── ABOUT ───── */}
        <section id="about" className="section">
          <div className="container about-grid">
            <div className="about-visual" data-reveal>
              <div className="about-img"><Image src={img.cozy} alt="Cosy living room with warm decor" fill sizes="(max-width: 1000px) 90vw, 40vw" /></div>
              <div className="about-quote" data-parallax="-0.08">
                <span>&ldquo;</span>A home is not four walls. It is five elements in conversation.
              </div>
            </div>
            <div>
              <Eyebrow>ABOUT THE STUDIO</Eyebrow>
              <h2 data-reveal>Ancient science. <em className="accent">Modern sanctuaries.</em></h2>
              <p className="body" data-reveal>
                Since 2008, Sharmis Vaastu Griha has helped families and businesses across Kolkata and West Bengal
                live and work in spaces that are as balanced as they are beautiful. We don&apos;t treat Vastu as a
                checklist stapled onto a design — it is the design.
              </p>
              <div className="pillars">
                {pillars.map((p, i) => (
                  <div key={p.title} className="pillar" data-reveal style={{ "--d": `${i * 120}ms` }}>
                    <span className="pillar-n">0{i + 1}</span>
                    <div><h3>{p.title}</h3><p>{p.text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───── SERVICES ───── */}
        <section id="services" className="section dark grain">
          <MandalaArt className="bg-mandala" />
          <div className="container">
            <div className="section-head split">
              <div>
                <Eyebrow>OUR SERVICES</Eyebrow>
                <h2 data-reveal>Six ways we turn <em className="gold">space into sanctuary</em></h2>
              </div>
              <p className="muted-light" data-reveal>
                From the first compass reading to the final cushion, one team handles the energy <em>and</em> the
                aesthetics — so nothing gets lost in translation.
              </p>
            </div>
            <div className="services-grid">
              {services.map((s, i) => (
                <Spotlight as="article" key={s.title} className="service" data-reveal style={{ "--d": `${(i % 3) * 110}ms` }}>
                  <div className="service-top">
                    <span className="mono-label">{String(i + 1).padStart(2, "0")}</span>
                    <span className="service-icon">{s.icon}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a href="#contact" className="service-link">Enquire <span>→</span></a>
                </Spotlight>
              ))}
            </div>
          </div>
        </section>

        {/* ───── VASTU COMPASS ───── */}
        <section id="vastu" className="section sand">
          <div className="container">
            <div className="section-head split">
              <div>
                <Eyebrow>VASTU SHASTRA</Eyebrow>
                <h2 data-reveal>Every direction has <em className="accent">a story to tell</em></h2>
              </div>
              <p className="body" data-reveal>
                Vastu Shastra — literally &ldquo;the science of architecture&rdquo; — reads a building as a living
                organism. Each of the eight directions carries an element, an energy and a purpose. Explore them below.
              </p>
            </div>
            <div data-reveal><VastuCompass /></div>
          </div>
        </section>

        {/* ───── PALETTES (new) ───── */}
        <section className="section">
          <div className="container">
            <div className="section-head center-head">
              <Eyebrow>THE PANCHA BHUTAS</Eyebrow>
              <h2 data-reveal>Five elements. <em className="accent">Infinite palettes.</em></h2>
              <p className="body" data-reveal>Pick an element to see the colours and materials we use to bring it home. Tap a swatch to copy it.</p>
            </div>
            <div data-reveal><Palettes /></div>
          </div>
        </section>

        {/* ───── DAY PATH (new) ───── */}
        <DayPath />

        {/* ───── PORTFOLIO ───── */}
        <section id="portfolio" className="section">
          <div className="container">
            <div className="section-head split">
              <div>
                <Eyebrow>SELECTED WORK</Eyebrow>
                <h2 data-reveal>Rooms with <em className="accent">a point of view</em></h2>
              </div>
              <p className="body" data-reveal>Every project starts with a compass and ends with a feeling. Tap any space to step inside.</p>
            </div>
            <div data-reveal><Portfolio /></div>
          </div>
        </section>

        {/* ───── QUIZ (new) ───── */}
        <section id="quiz" className="section dark grain">
          <div className="container quiz-grid">
            <div>
              <Eyebrow>60-SECOND VASTU CHECK</Eyebrow>
              <h2 data-reveal>How aligned is <em className="gold">your home?</em></h2>
              <p className="muted-light" data-reveal>
                Four quick questions, one honest harmony score. It&apos;s not a full audit — but it&apos;s a very good
                place to start.
              </p>
            </div>
            <div data-reveal><Quiz /></div>
          </div>
        </section>

        {/* ───── PROCESS ───── */}
        <section className="section terracotta">
          <MandalaArt className="bg-mandala light" />
          <div className="container">
            <div className="section-head">
              <Eyebrow>HOW WE WORK</Eyebrow>
              <h2 data-reveal>From first audit <em>to final aura</em></h2>
            </div>
            <ol className="steps" data-reveal>
              {steps.map((s, i) => (
                <li key={s.n} style={{ "--d": `${i * 160}ms` }}>
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───── MYTHS (new) ───── */}
        <section className="section sand">
          <div className="container">
            <div className="section-head center-head">
              <Eyebrow>MYTH VS FACT</Eyebrow>
              <h2 data-reveal>Vastu, <em className="accent">without the superstition</em></h2>
              <p className="body" data-reveal>Four things people believe about Vastu — and what&apos;s actually true. Tap a card to flip it.</p>
            </div>
            <Myths />
          </div>
        </section>

        {/* ───── TESTIMONIALS ───── */}
        <section className="section testimonials-section">
          <div className="container testi-grid">
            <div>
              <Eyebrow>CLIENT VOICES</Eyebrow>
              <h2 data-reveal>Kind words from <em className="accent">happy homes</em></h2>
              <div className="testi-img" data-reveal><Image src={img.sun} alt="Plant in a sunlit window" fill sizes="(max-width: 1000px) 90vw, 30vw" /></div>
            </div>
            <div data-reveal><Testimonials /></div>
          </div>
        </section>

        {/* ───── FAQ ───── */}
        <section id="faq" className="section sand">
          <div className="container faq-grid">
            <div>
              <Eyebrow>COMMON QUESTIONS</Eyebrow>
              <h2 data-reveal>Questions, <em className="accent">answered with care</em></h2>
              <p className="body small" data-reveal>
                Helpful answers for homeowners planning a Vastu consultation or interior design project in Kolkata.
                Still curious? <a className="link" href={`tel:${site.phone.replace(/\s/g, "")}`}>Just call us.</a>
              </p>
            </div>
            <div data-reveal><Faq /></div>
          </div>
        </section>

        {/* ───── CONTACT ───── */}
        <section id="contact" className="section dark grain">
          <MandalaArt className="bg-mandala right" />
          <div className="container contact-grid">
            <div>
              <Eyebrow>BOOK A CONSULTATION</Eyebrow>
              <h2 data-reveal>Let&apos;s find your home&apos;s <em className="gold">true north.</em></h2>
              <p className="muted-light" data-reveal>
                Every great home begins with a conversation. Share your vision with us — we&apos;ll guide you toward a
                space that doesn&apos;t just look beautiful, but feels profoundly right.
              </p>
              <dl className="contact-list" data-reveal>
                <div><dt>Area</dt><dd>{site.area}</dd></div>
                <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>Hours</dt><dd>{site.hours}</dd></div>
              </dl>
            </div>
            <div data-reveal><ContactForm /></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-big" data-reveal>Design with intention. <em>Live with ease.</em></p>
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo size={42} />
              <div>
                <strong>{site.name}</strong>
                <span>Vastu Shastra + Interior Design · Kolkata</span>
              </div>
            </div>
            <nav>
              {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
              <a href="#contact">Contact</a>
            </nav>
            <div className="footer-social">
              <a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">Houzz</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Sharmis Vaastu Griha Design Studio</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <a className="wa-fab" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" /></svg>
        <span>Chat with us</span>
      </a>
    </>
  );
}
