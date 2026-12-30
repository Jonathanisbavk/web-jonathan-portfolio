/* ───────────────────────────────────────────────────────────────
   EVENTOS — edita aquí y la sección "Eventos" se actualiza sola.
   Los eventos se separan en "próximos" y "pasados" comparando con la
   fecha actual, así que no hace falta moverlos a mano cuando terminan.

   ⚠️ Los tres de abajo son de EJEMPLO: reemplázalos por los reales.
   ─────────────────────────────────────────────────────────────── */

/** Pon `true` cuando los eventos de abajo sean reales: vuelven la sección y su enlace del menú. */
export const showEvents: boolean = false;

export type EventKind = 'Taller' | 'Charla' | 'Meetup' | 'Hackathon' | 'Live' | 'Workshop';

export interface EventItem {
  /** Identificador único (slug). También se usa como UID del .ics. */
  id: string;
  title: string;
  kind: EventKind;
  /** Inicio en ISO 8601 con zona horaria de Perú, p. ej. '2026-12-12T18:00:00-05:00'. */
  start: string;
  /** Fin en ISO 8601. Si falta, se asumen 2 horas. */
  end?: string;
  /** Lugar visible: "Arequipa · UNSA" o "Online · Google Meet". */
  location: string;
  online?: boolean;
  description: string;
  /** "Gratis", "S/ 20", "Cupos limitados"… */
  price?: string;
  /**
   * Enlace de inscripción (Luma, Google Forms, Eventbrite…). Si no hay,
   * el botón "Quiero asistir" abre WhatsApp con el mensaje ya escrito.
   */
  rsvpUrl?: string;
  /** Solo para eventos pasados: post, video o fotos del evento. */
  recapUrl?: string;
}

export const events: EventItem[] = [
  {
    id: 'taller-landing-ia-2026-12',
    title: 'Crea tu landing con IA en 90 minutos',
    kind: 'Taller',
    start: '2026-12-13T16:00:00-05:00',
    end: '2026-12-13T17:30:00-05:00',
    location: 'Arequipa · Lugar por confirmar',
    description: 'Taller práctico: de la idea a una landing publicada usando IA, React y Vercel. Trae tu laptop.',
    price: 'Gratis · cupos limitados',
  },
  {
    id: 'live-marketing-devs-2027-01',
    title: 'Marketing para devs: cómo conseguir tus primeros clientes',
    kind: 'Live',
    start: '2027-01-15T20:00:00-05:00',
    end: '2027-01-15T21:00:00-05:00',
    location: 'Online · Instagram Live',
    online: true,
    description: 'Charla en vivo sobre marca personal, portafolio y contenido para developers freelance. Con preguntas al final.',
    price: 'Gratis',
  },
  {
    id: 'hackathon-unsa-2026',
    title: 'Hackathon UNSA — soluciones con IA',
    kind: 'Hackathon',
    start: '2026-10-18T09:00:00-05:00',
    end: '2026-10-19T18:00:00-05:00',
    location: 'Arequipa · UNSA',
    description: 'Participé construyendo una solución con IA en tiempo récord junto a mi equipo.',
  },
];
