import { useCallback, useState } from "react";
import Head from "next/head";
import { site, whatsappLink } from "@/data/site";
import Testimonials from "@/components/Testimonials";
import ContactBar from "@/components/ContactBar";
import Icon from "@/components/Icons";
import TrainingPopup from "@/components/TrainingPopup";

function Label({ children, arrow }) {
  return (
    <p className="label">
      <span aria-hidden="true" style={arrow ? { color: arrow } : undefined}>
        ↗
      </span>{" "}
      {children}
    </p>
  );
}

function Marquee({ data, dark }) {
  const half = (stars) => (
    <span className="marquee-half">
      {data.words.map((word, i) => (
        <span key={word} className="marquee-word">
          {word}
          <span
            className="marquee-star"
            style={{ color: stars[i] }}
            aria-hidden="true"
          >
            ✦
          </span>
        </span>
      ))}
    </span>
  );
  return (
    <div className={`marquee${dark ? " dark" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {half(data.stars[0])}
        {half(data.stars[1])}
      </div>
    </div>
  );
}

export default function Home() {
  const [goal, setGoal] = useState(null); // [label, dataGoal]
  const [popup, setPopup] = useState(null); // Core Training index or null
  const navPopup = useCallback((next) => {
    const total = site.services.length;
    setPopup(((next % total) + total) % total);
  }, []);
  const [copied, setCopied] = useState(false);
  const wa = whatsappLink(goal ? goal[1] : null);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(site.whatsapp);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = site.whatsapp;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div id="top">
      <Head>
        <title>Ankit Adhana — Adhana Wellness, Dubai</title>
        <meta
          name="description"
          content="Ankit Adhana — personal trainer and founder of Adhana Wellness, Dubai. Strength & conditioning, fat loss, muscle building, mobility, posture correction and rehabilitation-based training."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/images/logo.png" />
      </Head>

      <header className="header">
        <a className="brand" href="#top">
          <img
            className="brand-logo"
            src="/images/logo.png"
            alt="Adhana Wellness logo"
          />
          <span className="brand-name display">
            Adhana <span className="bright">Wellness</span>
          </span>
          <small className="brand-small">Dubai, UAE</small>
        </a>
        <nav className="nav" aria-label="Sections">
          {site.nav.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={wa} target="_blank" rel="noreferrer">
          Start Training <Icon name="arrow" size={14} />
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-copy">
            <Label arrow="#2fbf8f">{site.hero.label}</Label>
            <h1 className="display hero-type">
              <span className="bright">Strong</span>
              <span>Is A</span>
              <span className="outline">Skill.</span>
            </h1>
            <p className="hero-sub">
              <strong>Ankit Adhana.</strong> {site.hero.sub}
            </p>
            <div className="hero-actions">
              <a
                className="btn btn-green btn-wa"
                href={wa}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="message" size={16} /> Chat on WhatsApp
              </a>
              <a
                className="btn btn-ghost btn-ig"
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="instagram" size={16} /> @adhana.wellness
              </a>
            </div>
            <div className="hero-meta">
              {site.hero.meta.map(([num, rest]) => (
                <span key={rest}>
                  <b>{num}</b> {rest}
                </span>
              ))}
            </div>
          </div>
          <figure className="hero-photo">
            <img
              className="colour"
              src="/images/hero.jpg"
              alt="Ankit Adhana, founder of Adhana Wellness, arms crossed in the gym"
            />
            <figcaption className="hero-caption">
              <span className="display hero-caption-name">
                Ankit
                <br />
                Adhana
              </span>
              <span className="hero-caption-role">
                <span className="bright">Founder &amp; CEO</span>
                <br />
                <span className="bright">Adhana Wellness</span>
              </span>
            </figcaption>
            <span className="hero-side" aria-hidden="true">
              Train Smarter — Move Better — Est. Dubai
            </span>
          </figure>
        </section>

        <Marquee data={site.marqueeOne} />

        {/* The Coach */}
        <section className="section" id="coach">
          <div className="sec-head">
            <div>
              <Label arrow="#ffb020">The Coach</Label>
              <h2 className="display h2">
                <span style={{ color: "#b6e332" }}>Train Harder,</span>
                <br />
                Become Stronger
              </h2>
            </div>
            <p className="sec-intro">
              Real transformation comes from{" "}
              <strong>
                consistency, proper guidance and the right training system
              </strong>{" "}
              — not a generic plan copied off the internet.
            </p>
          </div>
          <div className="stats-grid">
            {site.stats.map((s) => (
              <div
                key={s.label}
                className="stat-cell"
                style={{ "--c": s.color }}
              >
                <span className="stat-top">
                  <span className="icon-badge">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="stat-label">{s.label}</span>
                </span>
                <span className="display stat-num">
                  {s.value}
                  {s.suffix && <span className="bright">{s.suffix}</span>}
                </span>
                <p className="stat-foot">{s.foot}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Training */}
        <section className="section training" id="training">
          <div className="sec-head">
            <div>
              <Label arrow="#2fd4c4">Core Training</Label>
              <h2 className="display h2">
                <span style={{ color: "#2fd4c4" }}>Everything You Need</span>
                <br />
                To Get Stronger
              </h2>
            </div>
            <p className="sec-intro">
              Starting out, returning after a break, or pushing for the next
              level — <strong>your programme starts where you are now.</strong>
            </p>
          </div>
          <div className="services-grid">
            {site.services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                className="service-card"
                style={{ "--c": s.color }}
                onClick={() => setPopup(i)}
                aria-haspopup="dialog"
                aria-label={`${s.title} — how Ankit will train you`}
              >
                <img
                  className="colour"
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                />
                <span className="service-top">
                  <span className="service-chip">{s.top}</span>
                  <span className="icon-badge service-icon">
                    <Icon name={s.icon} size={19} />
                  </span>
                </span>
                <span className="service-bottom">
                  <span className="service-num">/ 0{i + 1}</span>
                  <span className="display service-title">{s.title}</span>
                  <span className="service-copy">{s.copy}</span>
                  <span className="service-hint">
                    How I&apos;ll train you <Icon name="arrow" size={13} />
                  </span>
                </span>
                <span className="service-bar" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>

        <Marquee data={site.marqueeTwo} dark />

        {/* The Approach */}
        <section className="section" id="approach">
          <div className="sec-head">
            <div>
              <Label arrow="#a78bfa">The Approach</Label>
              <h2 className="display h2">
                Personalised.
                <br />
                <span style={{ color: "#a78bfa" }}>Biomechanics-Based.</span>
              </h2>
            </div>
            <p className="sec-intro">
              No generic workout plans.{" "}
              <strong>
                Proper movement, injury prevention and structured progression
              </strong>{" "}
              — so results actually last.
            </p>
          </div>
          <div className="approach-grid">
            <figure className="approach-photo">
              <img
                className="colour"
                src="/images/train.jpg"
                alt="Ankit Adhana training"
                loading="lazy"
              />
              <span className="photo-tag">Built for results</span>
            </figure>
            <div>
              <div className="principles">
                {site.principles.map(([title, copy, icon, color], i) => (
                  <div
                    key={title}
                    className="principle"
                    style={{ "--c": color }}
                  >
                    <span className="principle-side">
                      <span className="icon-badge">
                        <Icon name={icon} size={19} />
                      </span>
                      <span className="display principle-num">0{i + 1}</span>
                    </span>
                    <div>
                      <h3 className="display principle-title">{title}</h3>
                      <p className="principle-copy">{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="display goal-line">
                Train Smarter. Move Better.
                <br />
                <span className="outline outline-violet">Last Longer.</span>
              </p>
            </div>
          </div>
        </section>

        {/* Credentials & Results */}
        <section className="section credentials" id="credentials">
          <div className="sec-head">
            <div>
              <Label arrow="#f5f9f8">Credentials &amp; Results</Label>
              <h2 className="display h2">
                Train Like
                <br />
                It Matters.
              </h2>
            </div>
            <p className="sec-intro light">
              Safe, effective, science-based training — backed by{" "}
              <strong>professional education and certification.</strong>
            </p>
          </div>
          <div className="cred-grid">
            <div>
              <h3 className="display cred-title">Certifications</h3>
              <ul className="cred-list">
                {site.certifications.map(([name, small], i) => (
                  <li key={name}>
                    <span className="cred-num">0{i + 1}</span>
                    <span>
                      {name}
                      {small && <small> {small}</small>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="display cred-title">What You Get</h3>
              <ul className="cred-list">
                {site.results.map((r) => (
                  <li key={r}>
                    <span>{r}</span>
                    <span className="tick" aria-hidden="true">
                      <Icon name="check" size={13} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {/* <figure className="cred-photo">
              <img className="colour" src="/images/portrait.jpg" alt="Ankit Adhana, coach" />
              <span className="photo-tag dark">
                Ankit Adhana <span className="bright">/ Coach</span>
              </span>
            </figure> */}
          </div>
        </section>

        <Testimonials />

        {/* Start Now */}
        <section className="section contact" id="contact">
          <div className="sec-head">
            <div>
              <Label arrow="#b6e332">Start Now</Label>
              <h2 className="display h2">
                <span style={{ color: "#ff7a59" }}>Pick Your Goal.</span>
                <br />
                Say Hello.
              </h2>
            </div>
            <p className="sec-intro">
              Tap a goal and the WhatsApp message writes itself.{" "}
              <strong>Ankit takes it from there.</strong>
            </p>
          </div>

          <div className="goal-list" role="group" aria-label="Your goal">
            {site.goals.map(([label, dataGoal, icon, color], i) => {
              const selected = goal && goal[0] === label;
              return (
                <button
                  key={label}
                  type="button"
                  className="goal-row"
                  style={{ "--c": color }}
                  aria-pressed={!!selected}
                  onClick={() => setGoal(selected ? null : [label, dataGoal])}
                >
                  <span className="goal-num">/ 0{i + 1}</span>
                  <span className="goal-main">
                    <span className="icon-badge goal-icon">
                      <Icon name={icon} size={20} />
                    </span>
                    <span className="display goal-name">{label}</span>
                  </span>
                  <span className="goal-arrow" aria-hidden="true">
                    <Icon name="arrow" size={20} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="contact-actions">
            <a
              className="btn btn-green btn-wa"
              href={wa}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="message" size={16} />{" "}
              {goal ? `Message Ankit — ${goal[1]}` : "Message on WhatsApp"}
            </a>
            <a
              className="btn btn-ghost btn-ig"
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="instagram" size={16} /> DM on Instagram
            </a>
          </div>

          <div className="contact-meta">
            <span>
              <span className="meta-icon" style={{ color: "#b6e332" }}>
                <Icon name="message" size={14} />
              </span>{" "}
              WhatsApp{" "}
              <button type="button" className="copy-num" onClick={copyNumber}>
                {site.whatsappDisplay}
              </button>
              {copied && <span className="copied"> Copied</span>}
            </span>
            <span>
              <span className="meta-icon" style={{ color: "#ff5c8a" }}>
                <Icon name="instagram" size={14} />
              </span>{" "}
              Instagram{" "}
              <a href={site.instagram} target="_blank" rel="noreferrer">
                {site.instagramHandle}
              </a>
            </span>
            <span>
              <span className="meta-icon" style={{ color: "#ffb020" }}>
                <Icon name="pin" size={14} />
              </span>{" "}
              {site.location}
            </span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div>
            <span className="footer-brand">
              <img
                className="footer-logo"
                src="/images/logo.png"
                alt="Adhana Wellness logo"
              />
              <span className="display footer-brand-name">
                Adhana <span className="bright">Wellness</span>
              </span>
            </span>
            <p className="footer-note">
              Personal training by Ankit Adhana — founder of Adhana Wellness.
              Begin your journey.
            </p>
          </div>
          <div>
            <p className="footer-label">Menu</p>
            <nav className="footer-links" aria-label="Footer">
              <a href="#coach">Coach</a>
              <a href="#training">Training</a>
              <a href="#approach">Approach</a>
              <a href="#credentials">Credentials</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact" className="hot">
                Start Now
              </a>
            </nav>
          </div>
          <div>
            <p className="footer-label">Connect</p>
            <div className="footer-links">
              <a href={wa} target="_blank" rel="noreferrer">
                <span style={{ color: "#b6e332", display: "inline-flex" }}>
                  <Icon name="message" size={16} />
                </span>{" "}
                WhatsApp
              </a>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                <span style={{ color: "#ff5c8a", display: "inline-flex" }}>
                  <Icon name="instagram" size={16} />
                </span>{" "}
                Instagram
              </a>
            </div>
            <p className="footer-note">
              {site.whatsappDisplay}
              <br />
              {site.instagramHandle}
            </p>
          </div>
        </div>
        <div className="display wordmark" aria-hidden="true">
          Adhana <span className="bright">Wellness</span>.
        </div>
        <div className="footer-bottom">
          <span>© 2026 Adhana Wellness</span>
          <span>Ankit Adhana — Founder &amp; CEO</span>
          <span>Dubai, UAE</span>
        </div>
      </footer>

      <ContactBar goal={goal ? goal[1] : null} />
      <TrainingPopup
        index={popup}
        onClose={() => setPopup(null)}
        onNav={navPopup}
      />
    </div>
  );
}
