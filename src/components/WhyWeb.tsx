import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import { buildWhatsappUrl, whatsappGreeting } from '../data/contact';
import TerminalHeading from './TerminalHeading';
import WhatsAppButton from './WhatsAppButton';
import './WhyWeb.css';

const pairs = [
  {
    before: 'Respondes precio, fotos y horario uno por uno, todo el día.',
    after: 'Tu web responde lo básico y te escriben listos para comprar.',
  },
  {
    before: 'Tu mejor post desaparece en dos días.',
    after: 'Tu trabajo queda en un solo lugar, ordenado y con tu marca.',
  },
  {
    before: 'Te buscan en Google y encuentran a tu competencia.',
    after: 'Encuentran tu negocio, con tu nombre y tu botón de WhatsApp.',
  },
  {
    before: 'Cierras el local y se acaba la venta.',
    after: 'Tu catálogo sigue abierto de noche, domingos y feriados.',
  },
];

const needWebUrl = buildWhatsappUrl(`${whatsappGreeting} Mi negocio todavía no tiene web (o ya quedó antigua) y quiero mejorarla.`);

/** Crea la necesidad: lo que pasa hoy sin web frente a lo que cambia con una. */
export default function WhyWeb() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const cleanup = splitHeadingReveal(titleRef.current, { scrollTrigger: { trigger: titleRef.current } });
    gsap.utils.toArray<HTMLElement>('.why__pair', sectionRef.current).forEach((row) => {
      revealOnScroll(row.querySelector('.why__after'), {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 75%' },
      });
    });
    return () => cleanup?.();
  }, { scope: sectionRef });

  return (
    <section className="why section-padding" id="why" ref={sectionRef}>
      <div className="container">
        <TerminalHeading command="diff sin-web con-web" />
        <h2 className="section-title why__title" ref={titleRef}>
          Tu próximo cliente ya te está <span className="serif-accent">buscando</span>
        </h2>

        <div className="why__labels mono" aria-hidden="true">
          <span>Sin web</span>
          <span>Con web</span>
        </div>
        <ul className="why__list">
          {pairs.map((p) => (
            <li key={p.before} className="why__pair">
              <p className="why__before"><span className="why__tag">Sin web</span>{p.before}</p>
              <p className="why__after"><span className="why__tag">Con web</span>{p.after}</p>
            </li>
          ))}
        </ul>

        <div className="why__cta">
          <p>¿Te suena alguna? Cuéntame de tu negocio y te digo qué web te conviene.</p>
          <WhatsAppButton href={needWebUrl} size="lg">Quiero mi web</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
