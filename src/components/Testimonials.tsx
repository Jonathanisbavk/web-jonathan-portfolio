import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import TerminalHeading from './TerminalHeading';
import './Testimonials.css';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    quote: 'Jonathan demostró compromiso y buena capacidad para entender los objetivos del proyecto. El trabajo fue claro, funcional y con buena disposición para recibir feedback.',
    name: 'Alonso Postigo',
    role: 'CEO',
    company: 'Lysing Perú',
    initials: 'AP',
  },
  {
    quote: 'Jonathan destaca por sus ganas de aprender, su creatividad y sus propuestas innovadoras en diseño y marketing. Siempre mostró compromiso y apertura para mejorar.',
    name: 'Eleana Cáceres',
    role: 'CEO',
    company: 'Inhogar',
    initials: 'EC',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const cleanupTitle = splitHeadingReveal(titleRef.current, {
      scrollTrigger: { trigger: sectionRef.current },
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="testimonial-card"]', sectionRef.current).forEach((card) => {
      revealOnScroll(card, {
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        scrollTrigger: { trigger: card },
      });
    });

    return () => cleanupTitle?.();
  }, { scope: sectionRef });

  return (
    <section className="testimonials section-padding" id="testimonials" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="container">
        <header className="testimonials__header">
          <TerminalHeading command="cat ~/testimonios.md" accent="secondary" />
          <h2 className="section-title" ref={titleRef}>
            Lo que <span className="serif-accent">dicen</span>
          </h2>
        </header>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} data-reveal="testimonial-card" className="testimonials__card">
              <span className="testimonials__index mono" aria-hidden="true">({String(i + 1).padStart(2, '0')})</span>
              <blockquote className="testimonials__text">“{t.quote}”</blockquote>
              <figcaption className="testimonials__author">
                <span className="testimonials__avatar" aria-hidden="true">{t.initials}</span>
                <span>
                  <span className="testimonials__name">{t.name}</span>
                  <span className="testimonials__role mono">{t.role} · {t.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
