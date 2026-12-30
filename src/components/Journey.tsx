import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal, initScrollProgress } from '../lib/gsap';
import { tiltTrapezoidIn } from '../lib/tilt';
import TerminalHeading from './TerminalHeading';
import './Journey.css';

interface Milestone {
  role: string;
  company: string;
  period: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    role: 'Frontend Developer',
    company: 'Lysing Perú',
    period: '2025 — Presente',
    description: 'Diseño y desarrollo del sitio web corporativo: arquitectura de contenido, diseño responsive, landing page orientada a captación de leads y optimización para dispositivos móviles.',
  },
  {
    role: 'Desarrollador & Diseñador Freelance',
    company: 'Independiente',
    period: '2023 — Presente',
    description: 'Webs y productos para negocios y personas: el catálogo de ONIXIA, la web con cotizador de Decorae, invitaciones de boda digitales y MimoPet, la plataforma para mascotas.',
  },
  {
    role: 'Marketing',
    company: 'UNSA',
    period: '2026 — Presente',
    description: 'Estudiante de Marketing en la Universidad Nacional de San Agustín de Arequipa. Uno estrategia, contenido y desarrollo web; participante de los hackathons UNSA, creando soluciones con IA en tiempo récord.',
  },
  {
    role: 'Diseño y Desarrollo de Software',
    company: 'CERTUS',
    period: '2023 — 2026',
    description: 'Profesional Técnico en Diseño y Desarrollo de Software: algoritmos, bases de datos, desarrollo web y móvil, y arquitectura de software aplicada a proyectos reales.',
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cleanupTitle = splitHeadingReveal(titleRef.current, {
      scrollTrigger: { trigger: sectionRef.current },
    });

    // La línea de la trayectoria se dibuja conforme el timeline cruza el viewport
    const cleanupProgress = initScrollProgress(timelineRef.current!);

    // El timeline completo entra como trapecio 3D que se aplana con el scroll.
    // En celular no: el recorte tapaba el texto mientras se lee.
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const cleanupTilt = isMobile ? undefined : tiltTrapezoidIn(timelineRef.current!);

    // Cada hito se dispara al cruzar él mismo el viewport, igual que el resto
    // de listas migradas — el trapecio de arriba da la entrada 3D del timeline
    // completo, y aquí cada item aporta su propio deslizamiento lateral.
    gsap.utils.toArray<HTMLElement>('[data-reveal="journey-item"]', sectionRef.current).forEach((item) => {
      revealOnScroll(item, {
        x: -60,
        autoAlpha: 0,
        duration: 0.8,
        scrollTrigger: { trigger: item },
      });
    });

    return () => {
      cleanupTitle?.();
      cleanupProgress?.();
      cleanupTilt?.();
    };
  }, { scope: sectionRef });

  return (
    <section className="journey section-padding" id="about" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <span className="section-ghost" data-parallax="0.16" aria-hidden="true">TRAYECTO</span>
      <div className="container">
        <header className="journey__header">
          <TerminalHeading command="cat ~/trayectoria.md" accent="tertiary" />
          <h2 className="section-title" ref={titleRef}>
            Camino <span className="serif-accent">&amp;</span> logros
          </h2>
        </header>

        <div className="journey__timeline" ref={timelineRef}>
          <span className="journey__line" aria-hidden="true" />
          {milestones.map((ms, i) => (
            <article key={ms.role} data-reveal="journey-item" className="journey__item">
              <span className="journey__period mono">{ms.period}</span>
              <div className="journey__main">
                <h3 className="journey__role">{ms.role}</h3>
                <span className="journey__company tag">{ms.company}</span>
              </div>
              <p className="journey__desc">{ms.description}</p>
              <span className="journey__num mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
