export const CONTACT_EMAIL = "borigenjm@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

// Formato wa.me: celulares de Argentina van con 9 después del 54
const WHATSAPP_NUMBER = "5493875180018";
const WHATSAPP_SESSIONS_MESSAGE = "Hola, quiero empezar mis sesiones contigo";
export const WHATSAPP_SESSIONS_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_SESSIONS_MESSAGE)}`;

export const SESSIONS_PATH = "/sesiones";
