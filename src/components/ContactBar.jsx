import { site, whatsappLink } from "@/data/site";

// Sticky mobile action bar (≤760px), href follows the selected goal.
export default function ContactBar({ goal }) {
  return (
    <div className="action-bar">
      <a className="bar-wa" href={whatsappLink(goal)} target="_blank" rel="noreferrer">
        WhatsApp Ankit <span aria-hidden="true">↗</span>
      </a>
      <a className="bar-ig" href={site.instagram} target="_blank" rel="noreferrer">
        Instagram
      </a>
    </div>
  );
}
