import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import { site, whatsappLink } from "@/data/site";
import ContactBar from "@/components/ContactBar";

function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span className="marker" aria-hidden="true" /> {children}
    </p>
  );
}

function Marquee() {
  const row = [...site.marquee, ...site.marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span key={half} className="marquee-half">
            {row.map((word, i) => (
              <span key={i} className="marquee-item">
                {word} <span className="marquee-x">✕</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [goal, setGoal] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const els = rootRef.current.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <Head>
        <title>
          {site.brand} — {site.name}, Dubai
        </title>
        <meta
          name="description"
          content="Personal coaching in Dubai by Ankit Adhana. Strength, fat loss, posture, mobility, rehabilitation-based training."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/images/logo.png" />
      </Head>

      <header className="masthead">
        <span className="brand">
          <img
            className="brand-logo"
            src="/images/logo.png"
            alt="Adhana Wellness logo"
          />
          <span>
            ADHANA<span className="accent">WELLNESS</span>
          </span>
        </span>
        <span className="masthead-loc">{site.location}</span>
        <a
          className="masthead-wa"
          href={whatsappLink(goal)}
          target="_blank"
          rel="noreferrer"
        >
          Start training <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        {/* 01 — Hero */}
        <section className="hero">
          <div className="hero-copy">
            <Eyebrow>Train with purpose — {site.name}</Eyebrow>
            <h1 className="display hero-type">
              <span className="accent reveal">{site.headline[0]}</span>
              <span className="reveal" style={{ transitionDelay: "90ms" }}>
                {site.headline[1]}
                <span className="accent">.</span>
              </span>
            </h1>
            <p className="hero-sub reveal">{site.subline}</p>
            <a
              className="cta reveal"
              href={whatsappLink(goal)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="cta-bar" aria-hidden="true" /> Message on
              WhatsApp
            </a>
          </div>
          <figure className="hero-photo reveal">
            <img src="/images/hero.jpg" alt="Ankit Adhana training in Dubai" />
          </figure>
        </section>

        <Marquee />

        {/* 02 — Stats + method, hairline cells */}
        <section className="stats">
          <div className="stats-head reveal">
            <Eyebrow>About</Eyebrow>
            <h2 className="display section-type">
              <span className="accent">Train harder,</span> move better
            </h2>
            <p>
              Biomechanics-first coaching built around your body, goals and
              lifestyle. Proper movement, structured progression, results that
              last.
            </p>
          </div>
          <div className="stats-grid">
            {site.stats.map(([value, label], i) => (
              <div
                key={label}
                className={
                  i === 1 ? "stat-cell filled reveal" : "stat-cell reveal"
                }
              >
                <span className="stat-label">{label}</span>
                <span className="display stat-value">{value}</span>
              </div>
            ))}
            {site.method.map(([title, line], i) => (
              <div key={title} className="stat-cell method-cell reveal">
                <span className="stat-label">Method — 0{i + 1}</span>
                <h3 className="display">{title}</h3>
                <p>{line}</p>
              </div>
            ))}
            <div className="stat-cell proof-cell reveal">
              <span className="stat-label">Certified</span>
              <p className="proof-line">{site.proof.join(" · ")}</p>
            </div>
          </div>
        </section>

        {/* 03 — Services as photo tiles */}
        <section className="services">
          <div className="services-head reveal">
            <div>
              <Eyebrow>Core services</Eyebrow>
              <h2 className="display section-type">
                <span className="accent">Everything you need</span>
                <br />
                to get stronger
              </h2>
            </div>
            <a
              className="cta"
              href={whatsappLink(goal)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="cta-bar" aria-hidden="true" /> Ask Ankit
            </a>
          </div>
          <div className="tile-grid">
            {site.expertise.map(([label, src], i) => (
              <figure
                key={label}
                className="tile reveal"
                style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              >
                <figcaption>
                  <span>{label}</span>
                  <span className="tile-dots" aria-hidden="true">
                    {"■".repeat((i % 3) + 1)}
                  </span>
                </figcaption>
                <div className="tile-img">
                  <img src={src} alt={label} loading="lazy" />
                </div>
              </figure>
            ))}
          </div>
        </section>

        {/* 04 — Logo-green section: credentials */}
        <section className="coach">
          <div className="coach-copy reveal">
            <Eyebrow>Meet your coach</Eyebrow>
            <h2 className="display section-type dark">
              Train like
              <br />
              it matters<span className="accent-on-green">.</span>
            </h2>
            <p>
              Five years coaching in Dubai. Posture, mobility and load — in that
              order — so the strength you build is strength you keep.
            </p>
            <dl className="spec-table">
              {site.credentials.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="coach-photo reveal">
            <img
              src="/images/portrait.jpg"
              alt="Ankit Adhana, founder of Adhana Wellness"
              loading="lazy"
            />
            <figcaption>
              {site.name} — Founder, {site.brand}
            </figcaption>
          </figure>
        </section>

        {/* 05 — Contact */}
        <section className="contact">
          <Eyebrow>Start — pick a goal</Eyebrow>
          <h2 className="display section-type reveal">
            <span className="accent">Let&apos;s build your</span>
            <br />
            stronger future
          </h2>
          <div className="goal-list reveal" role="group" aria-label="Your goal">
            {site.goals.map((g, i) => (
              <button
                key={g}
                type="button"
                className={goal === g ? "goal-row active" : "goal-row"}
                onClick={() => setGoal(goal === g ? null : g)}
                aria-pressed={goal === g}
              >
                <span className="num">0{i + 1}</span>
                <span className="display goal-label">{g}</span>
                <span className="goal-mark" aria-hidden="true">
                  {goal === g ? "■" : "□"}
                </span>
              </button>
            ))}
          </div>
          <a
            className="big-cta reveal"
            href={whatsappLink(goal)}
            target="_blank"
            rel="noreferrer"
          >
            {goal ? `Message Ankit — ${goal}` : "Message Ankit on WhatsApp"}
            <span aria-hidden="true"> ↗</span>
          </a>
          <div className="contact-meta reveal">
            <a href={whatsappLink(goal)} target="_blank" rel="noreferrer">
              {site.whatsappDisplay}
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>
            <span>{site.location}</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <span className="brand">
            <img
              className="brand-logo"
              src="/images/logo.png"
              alt="Adhana Wellness logo"
            />
            <span>
              ADHANA<span className="accent">WELLNESS</span>
            </span>
          </span>
          <a href={whatsappLink(goal)} target="_blank" rel="noreferrer">
            {site.whatsappDisplay}
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>
        <div className="wordmark" aria-hidden="true">
          ADHANA
        </div>
        <Marquee />
        <div className="footer-base">
          <span>
            © {site.brand} — {site.name}
          </span>
          <span>{site.location}</span>
        </div>
      </footer>

      <ContactBar goal={goal} />
    </div>
  );
}

//developed by 4d616e616e
