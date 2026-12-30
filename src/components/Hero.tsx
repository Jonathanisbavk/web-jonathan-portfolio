import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsap';
import { onLoadingDone } from '../lib/loading';
import CursorArrow from './CursorArrow';
import WhatsAppButton from './WhatsAppButton';
import './Hero.css';

/**
 * Hero a lo wenhaoqi.com: lienzo azul eléctrico con rejilla HUD, un "hola"
 * inflado en 3D al centro y, abajo, la propuesta con el botón de WhatsApp
 * (en celular todo cabe en la primera pantalla). La flecha 3D de la intro aterriza aquí.
 *
 * El "hola" es un <text> SVG en una script monolínea (Sacramento) con trazo
 * grueso → tubo; un filtro de iluminación especular le da volumen, y la luz
 * (fePointLight) sigue al ratón.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const holaRef = useRef<SVGSVGElement>(null);
  const lightRef = useRef<SVGFEPointLightElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  // Entrada: espera a que la intro termine (loading:done)
  useGSAP(() => {
    let split: SplitText | undefined;

    const reveal = () => {
      sectionRef.current?.classList.add('hero--ready');
      if (prefersReducedMotion()) return;

      split = new SplitText(titleRef.current, { type: 'lines', mask: 'lines' });
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.09 })
        .from(holaRef.current, {
          scale: 0.55,
          rotate: -8,
          autoAlpha: 0,
          duration: 1.4,
          ease: 'elastic.out(1, 0.55)',
          transformOrigin: '50% 60%',
        }, 0.15)
        .from('.hero__pitch', { y: 16, autoAlpha: 0, duration: 0.8 }, 0.3)
        .from(arrowRef.current, {
          x: 260,
          y: 220,
          rotate: 40,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'expo.out',
        }, 0.45);
    };

    const unsubscribe = onLoadingDone(reveal);

    return () => {
      unsubscribe();
      split?.revert();
    };
  }, { scope: sectionRef });

  // Luz del "hola" y giro de la flecha siguen al puntero
  useEffect(() => {
    const svg = holaRef.current;
    const light = lightRef.current;
    const arrow = arrowRef.current;
    if (!svg || !light || !arrow) return;
    if (prefersReducedMotion() || window.matchMedia('(hover: none)').matches) return;

    const rotateArrow = gsap.quickTo(arrow, 'rotate', { duration: 0.8, ease: 'power3.out' });
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const ctm = svg.getScreenCTM();
        if (ctm) {
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
          light.setAttribute('x', p.x.toFixed(0));
          light.setAttribute('y', p.y.toFixed(0));
        }
        // La flecha "mira" hacia el puntero (giro suave y acotado)
        const r = arrow.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        rotateArrow(gsap.utils.clamp(-35, 35, (angle + 135) * 0.35));
      });
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="hero__bg" aria-hidden="true" />
      <div className="hud-grid" aria-hidden="true" />
      <span className="hud-row" style={{ top: '27%' }} aria-hidden="true" />
      <span className="hud-row" style={{ top: '68%' }} aria-hidden="true" />
      {['27%', '68%'].map((top) =>
        ['var(--gutter)', 'calc(var(--gutter) + (100% - 2 * var(--gutter)) / 3)', 'calc(100% - var(--gutter) - (100% - 2 * var(--gutter)) / 3)', 'calc(100% - var(--gutter))'].map((left) => (
          <span key={top + left} className="hud-cross" style={{ top, left }} aria-hidden="true" />
        )),
      )}

      <svg
        ref={holaRef}
        className="hero__hola hero__reveal"
        viewBox="0 0 1000 460"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hola-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5d6cff" />
            <stop offset="1" stopColor="#2234ff" />
          </linearGradient>
          <filter id="hola-puff" x="-20%" y="-30%" width="140%" height="170%" colorInterpolationFilters="sRGB">
            {/* volumen: el alfa difuminado actúa como mapa de alturas */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="11" result="height" />
            <feDiffuseLighting in="height" surfaceScale="10" diffuseConstant="1.05" lightingColor="#ffffff" result="diffuse">
              <feDistantLight azimuth="235" elevation="38" />
            </feDiffuseLighting>
            <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseIn" />
            <feBlend in="SourceGraphic" in2="diffuseIn" mode="multiply" result="shaded" />
            <feSpecularLighting in="height" surfaceScale="10" specularConstant="1.25" specularExponent="38" lightingColor="#ffffff" result="spec">
              <fePointLight ref={lightRef} x="320" y="40" z="380" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
            <feComposite in="shaded" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="lit" />
            {/* sombra proyectada sobre el azul */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="16" result="shadowBlur" />
            <feOffset in="shadowBlur" dx="10" dy="30" result="shadowOff" />
            <feFlood floodColor="#040a5c" floodOpacity="0.55" />
            <feComposite in2="shadowOff" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="lit" />
            </feMerge>
          </filter>
        </defs>
        <text
          x="500"
          y="330"
          textAnchor="middle"
          className="hero__hola-text"
          fill="url(#hola-fill)"
          stroke="url(#hola-fill)"
          filter="url(#hola-puff)"
        >
          hola
        </text>
      </svg>

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="sr-only">Jonathan Gutierrez, diseño y desarrollo web en Arequipa: </span>
          <span className="hero__title-text" ref={titleRef}>
            Hago webs
            <br />
            que te traen
            <br />
            clientes
          </span>
        </h1>

        <div className="hero__pitch hero__reveal">
          <p className="hero__lead">
            Diseño y programo webs para negocios en Perú: rápidas, hechas para
            el celular y con tu WhatsApp a un toque.
          </p>
          <div className="hero__ctas">
            <WhatsAppButton size="lg">Cuéntame tu proyecto</WhatsAppButton>
            <a className="hero__more" href="#projects">Ver mis trabajos ↓</a>
          </div>
        </div>
      </div>

      <div className="hero__arrow hero__reveal" ref={arrowRef}>
        <div className="hero__arrow-float">
          <CursorArrow />
        </div>
      </div>
    </section>
  );
}
