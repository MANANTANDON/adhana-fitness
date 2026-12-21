import { site, whatsappLink } from "@/data/site";
import Icon from "@/components/Icons";

// Sticky mobile action bar (≤760px), href follows the selected goal.
export default function ContactBar({ goal }) {
  return (
    <div className="action-bar">
      <a className="bar-wa" href={whatsappLink(goal)} target="_blank" rel="noreferrer">
        <Icon name="message" size={15} /> WhatsApp Ankit
      </a>
      <a className="bar-ig" href={site.instagram} target="_blank" rel="noreferrer">
        <Icon name="instagram" size={15} /> Instagram
      </a>
    </div>
  );
}
