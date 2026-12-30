const longDate = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Lima' });

/** "2026-12-29" → "29 de diciembre de 2026" */
export function formatDate(iso: string) {
  return longDate.format(new Date(`${iso}T12:00:00-05:00`));
}
