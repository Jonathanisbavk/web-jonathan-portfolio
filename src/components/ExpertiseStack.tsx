import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import { buildWhatsappUrl, whatsappGreeting } from '../data/contact';
import TerminalHeading from './TerminalHeading';
import './ExpertiseStack.css';

interface Service {
  title: string;
  blurb: string;
  /** Trabajo real que lo demuestra. */
  example?: string;
}

const services: Service[] = [
  {
    title: 'Web para tu negocio',
    blurb: 'Explica lo que haces, da confianza y lleva a la gente a tu WhatsApp.',
    example: 'Decorae',
  },
  {
    title: 'Catálogo online',
    blurb: 'Tus productos con foto, precio y filtros. El pedido te llega escrito por WhatsApp.',
    example: 'ONIXIA',
  },
  {
    title: 'Rediseño',
    blurb: '¿Tu web ya se ve antigua o falla en el celular? La rehago moderna y clara.',
    example: 'Lysing Perú',
  },
  {
    title: 'Landing de campaña',
    blurb: 'Una página con un solo objetivo, lista para tus anuncios o tu lanzamiento.',
  },
  {
    title: 'Invitación digital',
    blurb: 'Bodas y eventos con música, mapa y confirmación de asistencia.',
    example: 'Karina & Michael',
  },
  {
    title: 'Sistemas con IA',
    blurb: 'Paneles, reservas y herramientas para lo que hoy haces a mano.',
    example: 'Arquify',
  },
];

const steps = [
  { title: 'Me escribes', text: 'Me cuentas de tu negocio y qué necesitas que haga tu web.' },
  { title: 'Te propongo', text: 'Recibes una propuesta clara: qué incluye, cuánto cuesta y cuándo está.' },
  { title: 'La publicamos', text: 'Revisas, ajustamos y tu web sale en vivo con tu dominio.' },
];

function serviceUrl(title: string) {
  return buildWhatsappUrl(`${whatsappGreeting} Quiero cotizar: ${title}.`);
}

const stack = ['React', 'TypeScript', 'GSAP', 'Figma', 'Firebase', 'Vercel', 'Node.js', 'Flutter', 'WordPress', 'Git'];

export default function ExpertiseStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const cleanup = splitHeadingReveal(titleRef.current, {
      scrollTrigger: { trigger: sectionRef.current },
    });

    // Una línea por fila: cada una se dispara al cruzar ella misma el viewport
    gsap.utils.toArray<HTMLElement>('[data-reveal="service"]', sectionRef.current).forEach((row) => {
      revealOnScroll(row, {
        y: 50,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 88%' },
      });
    });

    return () => cleanup?.();
  }, { scope: sectionRef });

  return (
    <section className="expertise section-padding" id="services" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="container">
        <header className="expertise__header">
          <TerminalHeading command="cat ~/servicios.md" />
          <h2 className="section-title" ref={titleRef}>
            Lo que puedo hacer <span className="serif-accent">por ti</span>
          </h2>
        </header>

        <ul className="expertise__list">
          {services.map((s) => (
            <li key={s.title} data-reveal="service">
              <a className="expertise__row" href={serviceUrl(s.title)} target="_blank" rel="noopener noreferrer">
                <h3 className="expertise__name">{s.title}</h3>
                <span className="expertise__blurb">
                  {s.blurb}
                  {s.example && <span className="expertise__example">Ejemplo: {s.example}</span>}
                </span>
                <span className="expertise__quote">Cotizar ↗</span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="expertise__steps-title">Así de simple</h3>
        <ol className="expertise__steps">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal="service">
              <span className="expertise__step-num" aria-hidden="true">{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="expertise__marquee" aria-hidden="true">
        <div className="expertise__marquee-track">
          {[...stack, ...stack].map((t, i) => (
            <span key={i}>{t}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}
