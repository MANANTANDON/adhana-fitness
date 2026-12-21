import { useEffect, useRef } from "react";
import { site, whatsappDisciplineLink } from "@/data/site";
import Icon from "@/components/Icons";

// Core Training popup: no image, single column, discipline-coloured.
// Close via X, backdrop or Esc; prev/next browse disciplines;
// WhatsApp + Instagram CTAs pinned to the bottom.
export default function TrainingPopup({ index, onClose, onNav }) {
  const closeRef = useRef(null);
  const service = index === null ? null : site.services[index];

  useEffect(() => {
    if (!service) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(index - 1);
      if (e.key === "ArrowRight") onNav(index + 1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [service, index, onClose, onNav]);

  if (!service) return null;
  const total = site.services.length;
  const prev = site.services[(index - 1 + total) % total];
  const next = site.services[(index + 1) % total];

  return (
    <div
      className="popup-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-label={`${service.title} — how Ankit will train you`}
        style={{ "--c": service.color }}
      >
        <div className="popup-scroll">
          <div className="popup-head">
            <span className="popup-chip">
              <Icon name={service.icon} size={16} /> {service.top}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="popup-close"
              aria-label="Close popup"
              onClick={onClose}
            >
              <Icon name="x" size={18} />
            </button>
          </div>
          <p className="popup-num">/ 0{index + 1} — How I&apos;ll train you</p>
          <h3 className="display popup-title">{service.title}</h3>
          <p className="popup-intro">{service.popup.intro}</p>
          <ol className="popup-steps">
            {service.popup.steps.map(([title, copy], i) => (
              <li key={title}>
                <span className="display popup-step-num">0{i + 1}</span>
                <span className="popup-step-body">
                  <strong>{title}</strong>
                  <span>{copy}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="popup-focus">
            {service.popup.focus.map((f) => (
              <span key={f} className="popup-focus-chip">{f}</span>
            ))}
          </div>
          <div className="popup-nav">
            <button type="button" onClick={() => onNav(index - 1)}>
              <Icon name="chevL" size={16} /> <span>{prev.top}</span>
            </button>
            <button type="button" onClick={() => onNav(index + 1)}>
              <span>{next.top}</span> <Icon name="chevR" size={16} />
            </button>
          </div>
        </div>
        <div className="popup-ctas">
          <a
            className="btn popup-wa"
            href={whatsappDisciplineLink(service.title)}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="message" size={17} /> WhatsApp Ankit
          </a>
          <a
            className="btn btn-ghost popup-ig"
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="instagram" size={17} /> DM on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
