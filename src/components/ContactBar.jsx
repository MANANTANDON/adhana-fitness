import { site, whatsappLink } from "@/data/site";

// Sticky mobile action bar. Square, full-bleed, no pills.
export default function ContactBar({ goal }) {
  return (
    <div className="contact-bar">
      <a className="bar-cta" href={whatsappLink(goal)} target="_blank" rel="noreferrer">
        {goal ? `WhatsApp — ${goal}` : "WhatsApp Ankit"} <span aria-hidden="true">↗</span>
      </a>
      <a className="bar-ig" href={site.instagram} target="_blank" rel="noreferrer">
        Instagram
      </a>
    </div>
  );
}
