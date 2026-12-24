import { whatsappUrl } from "../whatsapp.js";
import "./WhatsAppFlotante.css";

export default function WhatsAppFlotante() {
  return (
    <a
      className="wa-flotante"
      href={whatsappUrl("Hola, vi su página web y quiero más información.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M4 20l1.3-4A8 8 0 1 1 8.2 19L4 20z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      WhatsApp
    </a>
  );
}
