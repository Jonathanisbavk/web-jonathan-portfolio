import type { EventItem } from '../data/events';
import { buildWhatsappUrl, whatsappGreeting } from '../data/contact';

const TIME_ZONE = 'America/Lima';
const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000;

export function eventStart(e: EventItem) {
  return new Date(e.start);
}

export function eventEnd(e: EventItem) {
  return e.end ? new Date(e.end) : new Date(eventStart(e).getTime() + DEFAULT_DURATION_MS);
}

/** Un evento sigue siendo "próximo" hasta que termina. */
export function isUpcoming(e: EventItem, now = Date.now()) {
  return eventEnd(e).getTime() >= now;
}

/* ── Formato de fechas (siempre en hora de Arequipa) ── */

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-PE', { timeZone: TIME_ZONE, ...opts });

const dayFmt = fmt({ day: '2-digit' });
const monthFmt = fmt({ month: 'short' });
const weekdayFmt = fmt({ weekday: 'short' });
const yearFmt = fmt({ year: 'numeric' });
const timeFmt = fmt({ hour: '2-digit', minute: '2-digit', hour12: false });
const longFmt = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export function formatEventDate(e: EventItem) {
  const start = eventStart(e);
  return {
    day: dayFmt.format(start),
    month: monthFmt.format(start).replace('.', ''),
    weekday: weekdayFmt.format(start).replace('.', ''),
    year: yearFmt.format(start),
    time: `${timeFmt.format(start)}–${timeFmt.format(eventEnd(e))}`,
    long: longFmt.format(start),
    iso: e.start,
  };
}

/** "hoy", "mañana", "en 12 días" — solo para eventos futuros. */
export function relativeDays(e: EventItem, now = Date.now()) {
  const ms = eventStart(e).getTime() - now;
  if (ms <= 0) return 'en curso';
  const days = Math.round(ms / 86_400_000);
  return new Intl.RelativeTimeFormat('es', { numeric: 'auto' }).format(days, 'day');
}

/* ── Enlaces de acción ── */

/** Inscripción externa si existe; si no, WhatsApp con el mensaje armado. */
export function rsvpHref(e: EventItem) {
  if (e.rsvpUrl) return e.rsvpUrl;
  const { long } = formatEventDate(e);
  return buildWhatsappUrl(`${whatsappGreeting} Quiero asistir a "${e.title}" (${long}).`);
}

/** 20261213T210000Z */
const toUtcStamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export function googleCalendarUrl(e: EventItem) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${toUtcStamp(eventStart(e))}/${toUtcStamp(eventEnd(e))}`,
    details: e.rsvpUrl ? `${e.description}\n\nInscripción: ${e.rsvpUrl}` : e.description,
    location: e.location,
    ctz: TIME_ZONE,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

const escapeIcs = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** Archivo .ics como data-URL: sirve para Apple Calendar, Outlook, etc. */
export function icsDataUrl(e: EventItem) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jonathan Gutierrez//Eventos//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.id}@jonathangutierrez.com`,
    `DTSTAMP:${toUtcStamp(new Date())}`,
    `DTSTART:${toUtcStamp(eventStart(e))}`,
    `DTEND:${toUtcStamp(eventEnd(e))}`,
    `SUMMARY:${escapeIcs(e.title)}`,
    `DESCRIPTION:${escapeIcs(e.description)}`,
    `LOCATION:${escapeIcs(e.location)}`,
    ...(e.rsvpUrl ? [`URL:${e.rsvpUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}
