import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const AUTOPLAY_MS = 4000;

export default function Testimonials() {
  const items = site.testimonials;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [cycle, setCycle] = useState(0);
  const rootRef = useRef(null);
  const timerRef = useRef(null);
  const pointerX = useRef(null);
  const reduced = useRef(false);

  const show = useCallback(
    (next) => {
      setIndex(((next % items.length) + items.length) % items.length);
      setCycle((c) => c + 1);
    },
    [items.length],
  );

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setPlaying(false);
  }, []);

  const start = useCallback(() => {
    if (reduced.current) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setPlaying(true);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
      setCycle((c) => c + 1);
    }, AUTOPLAY_MS);
  }, [items.length]);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const el = rootRef.current;
    let io;
    if ("IntersectionObserver" in window && el) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => (e.isIntersecting ? start() : stop())),
        { threshold: 0.25 },
      );
      io.observe(el);
    } else {
      start();
    }
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [start, stop]);

  if (!site.showTestimonials || items.length === 0) return null;

  const manual = (next) => {
    show(next);
    start();
  };

  return (
    <section className="section testimonials" id="testimonials">
      <div className="sec-head">
        <div>
          <p className="label">
            <span aria-hidden="true">↗</span> Client Testimonials
          </p>
          <h2 className="display h2">
            <span className="bright">Proof,</span>
            <br />
            Not Promises.
          </h2>
        </div>
        <p className="sec-intro">
          <strong>Every transformation has a story.</strong> Discover the
          experiences and progress of our clients.
        </p>
      </div>

      <div
        ref={rootRef}
        className={`carousel${playing ? " is-autoplaying" : ""}`}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials — use arrow keys or swipe"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            manual(index - 1);
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            manual(index + 1);
          }
        }}
        onPointerDown={(e) => {
          pointerX.current = e.clientX;
          stop();
        }}
        onPointerUp={(e) => {
          if (pointerX.current !== null) {
            const dx = e.clientX - pointerX.current;
            if (Math.abs(dx) > 48) show(index + (dx < 0 ? 1 : -1));
          }
          pointerX.current = null;
          start();
        }}
        onPointerCancel={() => {
          pointerX.current = null;
          start();
        }}
      >
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((t, i) => (
            <figure
              key={t.category}
              className={`slide${t.filled ? " filled" : ""}${i === index ? " is-active" : ""}`}
              style={{ "--c": t.filled ? "#f5f9f8" : "#2fbf8f" }}
              aria-hidden={i !== index}
            >
              <div className="slide-top">
                <span className="slide-num">/ 0{i + 1}</span>
                <span className="placeholder-tag">Placeholder</span>
              </div>
              <div className="slide-left">
                <span className="quote-mark display" aria-hidden="true">
                  &ldquo;
                </span>
                <h3 className="display slide-cat">{t.category}</h3>
              </div>
              <blockquote className="slide-quote">{t.quote}</blockquote>
              <figcaption className="slide-caption">
                <span className="avatar display" aria-hidden="true">
                  ?
                </span>
                <span>
                  <span className="slide-name display">{t.name}</span>
                  <span className="slide-result">{t.result}</span>
                </span>
              </figcaption>
              <span
                key={i === index ? cycle : "idle"}
                className="slide-bar"
                aria-hidden="true"
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="ctrl-btn"
          aria-label="Previous testimonial"
          onClick={() => manual(index - 1)}
        >
          ←
        </button>
        <span className="counter display" aria-live="polite">
          0{index + 1} <span className="counter-total">/ 0{items.length}</span>
        </span>
        <div className="dots">
          {items.map((t, i) => (
            <button
              key={t.category}
              type="button"
              className="dot"
              aria-current={i === index}
              aria-label={`Show testimonial ${i + 1}: ${t.category}`}
              onClick={() => manual(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="ctrl-btn next"
          aria-label="Next testimonial"
          onClick={() => manual(index + 1)}
        >
          →
        </button>
      </div>
    </section>
  );
}
