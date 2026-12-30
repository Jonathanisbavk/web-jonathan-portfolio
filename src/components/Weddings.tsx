import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import { weddings } from '../data/weddings';
import { buildWhatsappUrl, whatsappGreeting } from '../data/contact';
import TerminalHeading from './TerminalHeading';
import WhatsAppButton from './WhatsAppButton';
import './Weddings.css';

const inviteUrl = buildWhatsappUrl(`${whatsappGreeting} Quiero una invitación digital para mi evento.`);

/** Invitaciones de boda: papel claro, dos teléfonos por pareja (portada y abierta). */
export default function Weddings() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const cleanup = splitHeadingReveal(titleRef.current, { scrollTrigger: { trigger: titleRef.current } });

    // El segundo teléfono sale de detrás del primero, como al abrir un sobre
    gsap.utils.toArray<HTMLElement>('.weddings__phones', sectionRef.current).forEach((el) => {
      revealOnScroll(el.querySelector('.weddings__phone--inside'), {
        xPercent: -45,
        rotate: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 65%' },
      });
    });

    return () => cleanup?.();
  }, { scope: sectionRef });

  return (
    <section className="weddings section-padding" id="weddings" ref={sectionRef}>
      <div className="container">
        <header className="weddings__header">
          <div>
            <TerminalHeading command="open ~/bodas" accent="tertiary" />
            <h2 className="section-title" ref={titleRef}>
              Bodas que se viven <span className="serif-accent">desde la invitación</span>
            </h2>
          </div>
          <div className="weddings__intro">
            <p>
              Un enlace por WhatsApp y tus invitados tienen todo: su invitación,
              la música, el mapa y dónde confirmar.
            </p>
            <WhatsAppButton href={inviteUrl} className="weddings__cta">Quiero mi invitación</WhatsAppButton>
          </div>
        </header>

        <div className="weddings__grid">
          {weddings.map((w) => (
            <article key={w.id} className="weddings__item">
              <div className="weddings__phones" aria-hidden="true">
                <img className="phone weddings__phone weddings__phone--inside" src={w.inside} alt="" width={585} height={1266} loading="lazy" />
                <img className="phone weddings__phone weddings__phone--cover" src={w.cover} alt="" width={585} height={1266} loading="lazy" />
              </div>
              <h3 className="weddings__couple">
                {w.couple[0]} <span>&amp;</span> {w.couple[1]}
              </h3>
              <p className="weddings__date">{w.date}</p>
              <ul className="weddings__features">
                {w.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a className="weddings__link" href={w.liveUrl} target="_blank" rel="noopener noreferrer">
                Abrir la invitación ↗
                <span className="sr-only"> de {w.couple.join(' y ')}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
