import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import { events, type EventItem } from '../data/events';
import { contact } from '../data/contact';
import {
  eventStart,
  formatEventDate,
  googleCalendarUrl,
  icsDataUrl,
  isUpcoming,
  relativeDays,
  rsvpHref,
} from '../lib/calendar';
import TerminalHeading from './TerminalHeading';
import './Events.css';

const MAX_PAST = 4;

/**
 * Agenda de eventos (talleres, charlas, lives, hackathons). Los datos viven
 * en `src/data/events.ts`; aquí solo se separan en próximos/pasados según la
 * fecha actual. "Quiero asistir" usa el enlace de inscripción del evento o,
 * si no tiene, abre WhatsApp con el mensaje ya escrito.
 */
export default function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // "Ahora" se fija una vez al montar: la lista no salta entre renders.
  const [now] = useState(() => Date.now());

  const { upcoming, past } = useMemo(() => {
    const byStart = (a: EventItem, b: EventItem) => eventStart(a).getTime() - eventStart(b).getTime();
    return {
      upcoming: events.filter((e) => isUpcoming(e, now)).sort(byStart),
      past: events.filter((e) => !isUpcoming(e, now)).sort((a, b) => byStart(b, a)).slice(0, MAX_PAST),
    };
  }, [now]);

  useGSAP(() => {
    const cleanupTitle = splitHeadingReveal(titleRef.current, {
      scrollTrigger: { trigger: sectionRef.current },
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="event-row"]', sectionRef.current).forEach((row) => {
      revealOnScroll(row, {
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        scrollTrigger: { trigger: row },
      });
    });

    return () => cleanupTitle?.();
  }, { scope: sectionRef });

  return (
    <section className="events section-padding" id="events" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="container">
        <header className="events__header">
          <TerminalHeading command="cat ~/eventos.md" accent="primary" />
          <h2 className="section-title" ref={titleRef}>
            Nos vemos <span className="serif-accent">en vivo</span>
          </h2>
          <p className="events__intro">
            Talleres, charlas y lives donde comparto lo que hago. Aparta tu lugar
            y agrégalo a tu calendario.
          </p>
        </header>

        <div className="events__group">
          <h3 className="events__group-title mono">
            Próximos <span aria-hidden="true">({String(upcoming.length).padStart(2, '0')})</span>
          </h3>

          {upcoming.length > 0 ? (
            <ol className="events__list">
              {upcoming.map((e, i) => (
                <UpcomingRow key={e.id} event={e} isNext={i === 0} now={now} />
              ))}
            </ol>
          ) : (
            <p className="events__empty" data-reveal="event-row">
              Por ahora no hay eventos agendados. Los anuncio primero en{' '}
              <a className="underline-link" href={contact.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {contact.handle}
              </a>
              .
            </p>
          )}
        </div>

        {past.length > 0 && (
          <div className="events__group events__group--past">
            <h3 className="events__group-title mono">Anteriores</h3>
            <ul className="events__past">
              {past.map((e) => {
                const d = formatEventDate(e);
                const content = (
                  <>
                    <time className="events__past-date mono" dateTime={d.iso}>
                      {d.day} {d.month} {d.year}
                    </time>
                    <span className="events__past-title">{e.title}</span>
                    <span className="events__past-kind mono">{e.kind}</span>
                    {e.recapUrl && <span className="events__past-arrow" aria-hidden="true">↗</span>}
                  </>
                );
                return (
                  <li key={e.id} data-reveal="event-row">
                    {e.recapUrl ? (
                      <a className="events__past-row" href={e.recapUrl} target="_blank" rel="noopener noreferrer">
                        {content}
                      </a>
                    ) : (
                      <div className="events__past-row">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function UpcomingRow({ event: e, isNext, now }: { event: EventItem; isNext: boolean; now: number }) {
  const d = formatEventDate(e);
  const external = Boolean(e.rsvpUrl);

  return (
    <li className={`events__row${isNext ? ' events__row--next' : ''}`} data-reveal="event-row">
      <time className="events__date" dateTime={d.iso}>
        <span className="events__day">{d.day}</span>
        <span className="events__month mono">{d.month} · {d.weekday}</span>
      </time>

      <div className="events__body">
        <div className="events__meta">
          <span className="tag">{e.kind}</span>
          {isNext && <span className="events__countdown mono">{relativeDays(e, now)}</span>}
        </div>
        <h4 className="events__title">{e.title}</h4>
        <p className="events__desc">{e.description}</p>
        <dl className="events__facts mono">
          <div>
            <dt className="sr-only">Hora</dt>
            <dd>{d.time} (PE)</dd>
          </div>
          <div>
            <dt className="sr-only">Lugar</dt>
            <dd>{e.location}</dd>
          </div>
          {e.price && (
            <div>
              <dt className="sr-only">Precio</dt>
              <dd>{e.price}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="events__actions">
        <a
          className="events__rsvp"
          href={rsvpHref(e)}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Asistir"
        >
          {external ? 'Inscribirme' : 'Quiero asistir'}
          <span className="events__rsvp-arrow" aria-hidden="true">↗</span>
          <span className="sr-only">
            {` a ${e.title}${external ? '' : ' (abre WhatsApp)'}`}
          </span>
        </a>
        <div className="events__cal mono">
          <span aria-hidden="true">+ Calendario:</span>
          <a className="underline-link" href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer">
            Google<span className="sr-only"> Calendar: {e.title}</span>
          </a>
          <a className="underline-link" href={icsDataUrl(e)} download={`${e.id}.ics`}>
            .ics<span className="sr-only"> (Apple / Outlook): {e.title}</span>
          </a>
        </div>
      </div>
    </li>
  );
}
