/* ───────────────────────────────────────────────────────────────
   DATOS DE CONTACTO — edita aquí y se actualizan en toda la web
   ─────────────────────────────────────────────────────────────── */
export const contact = {
  github: 'https://github.com/jonathanisbavk',
  linkedin: 'https://www.linkedin.com/in/jgutierrezq/',
  instagram: 'https://www.instagram.com/jonamkt/',
  tiktok: 'https://www.tiktok.com/@jona.mkt',
  handle: '@jona.mkt',
  whatsapp: '51976911862',
  location: 'Arequipa, Perú',
  phone: '+51 976 911 862',
};

/** Saludo con el que arranca todo mensaje: así sabes que viene de la web. */
export const whatsappGreeting = 'Hola Jonathan 👋 Te escribo desde tu web jonathangutierrez.com.';

/** Arma un enlace wa.me con el mensaje ya escrito. */
export function buildWhatsappUrl(text: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const whatsappUrl = buildWhatsappUrl(
  `${whatsappGreeting} Me interesa conversar sobre un proyecto.`,
);

/** Redes en el orden en que se muestran (Contact, Footer, menú móvil). */
export const socials = [
  { label: 'Instagram', short: 'IG', href: contact.instagram },
  { label: 'TikTok', short: 'TT', href: contact.tiktok },
  { label: 'LinkedIn', short: 'IN', href: contact.linkedin },
  { label: 'GitHub', short: 'GH', href: contact.github },
] as const;

/** Enlace de WhatsApp para "quiero algo como este proyecto". */
export function similarProjectUrl(title: string) {
  return buildWhatsappUrl(`${whatsappGreeting} Vi tu proyecto ${title} y quiero algo parecido para mi negocio.`);
}
