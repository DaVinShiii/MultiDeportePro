const NUMERO = "56953423772";

// Enlace a WhatsApp con el mensaje ya escrito.
export function whatsappUrl(mensaje) {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`;
}
