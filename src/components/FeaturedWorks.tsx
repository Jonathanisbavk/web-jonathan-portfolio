import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { projects, type Project } from '../data/projects';
import { similarProjectUrl } from '../data/contact';
import { useMediaQuery } from '../hooks/useMediaQuery';
import TerminalHeading from './TerminalHeading';
import WhatsAppButton from './WhatsAppButton';
import WorksList from './WorksList';
import './FeaturedWorks.css';

/** Tiras verticales por tarjeta: más tiras = curva más suave. */
const SLICES = 12;
const sliceData = Array.from({ length: SLICES }, (_, k) => {
  const u = (k + 0.5) / SLICES - 0.5; // -0.5 … 0.5
  return { k, u, u2: u * u };
});

function projectHref(p: Project) {
  return p.liveUrl ?? p.repoUrl;
}

function ProjectCard({ project, index, onFocusCard }: {
  project: Project;
  index: number;
  onFocusCard: (i: number) => void;
}) {
  const href = projectHref(project);
  const bg = project.image ? `url("${project.image}")` : undefined;
  const common = {
    className: `works__card works__card--${project.color}`,
    'data-card': true,
    onFocus: () => onFocusCard(index),
    'aria-label': `${project.title} — ${project.category}, ${project.year}`,
  };

  const inner = (
    <>
      {/* Superficie curvada: la captura repartida en tiras giradas en 3D */}
      <span className="works__surface" aria-hidden="true">
        {sliceData.map(({ k, u, u2 }) => (
          <span
            key={k}
            className="works__slice"
            style={{
              '--k': k,
              '--u': u,
              '--u2': u2,
              backgroundImage: bg,
            } as React.CSSProperties}
          />
        ))}
      </span>

      <span className="works__card-ui" aria-hidden="true">
        <span className="works__card-top">
          <span className="tag">{project.category}</span>
          <span className="works__card-year">{project.year}</span>
        </span>
        <span className="works__card-bottom">
          <span className="works__card-title">{project.title}</span>
          <span className="works__card-go">→</span>
        </span>
      </span>
    </>
  );

  return href ? (
    <a
      {...common}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-label={project.liveUrl ? 'Ver web' : 'Código'}
    >
      {inner}
    </a>
  ) : (
    <div {...common} tabIndex={0}>{inner}</div>
  );
}

/** Celular: lista directa. Escritorio: tambor 3D. */
export default function FeaturedWorks() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return isMobile ? <WorksList /> : <WorksDrum />;
}

/**
 * Proyectos a lo jesperlandberg.com: un tambor de tarjetas en 3D sobre un
 * suelo de rejilla en perspectiva. La sección se fija (pin) y el scroll
 * vertical hace girar el tambor; la velocidad del scroll curva las tarjetas.
 *
 * Todo es CSS 3D (sin WebGL): cada tarjeta se compone de SLICES tiras
 * verticales con su trozo de captura, desplazadas en Z según u² → la
 * superficie se curva. `--bend` (px) controla cuánto, y lo anima el ticker.
 */
function WorksDrum() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [isStatic, setIsStatic] = useState(false);

  useGSAP(() => {
    const stage = stageRef.current!;
    const cards = gsap.utils.toArray<HTMLElement>('[data-card]', stage);
    const n = cards.length;

    if (prefersReducedMotion()) {
      setIsStatic(true);
      return;
    }

    // Geometría: depende del ancho de la ventana
    let cw = 0;
    let radius = 0;
    let step = 0; // rad entre tarjetas
    const measure = () => {
      cw = Math.min(620, window.innerWidth * 0.74);
      radius = cw * 1.55;
      step = (cw * 1.06) / radius;
      stage.style.setProperty('--cw', String(cw));
      stage.style.setProperty('--ch', String(Math.round(cw * 0.64)));
    };
    measure();

    let target = 0; // progreso 0..1 que marca el scroll
    let current = 0; // progreso suavizado
    let lastActive = -1;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: () => `+=${window.innerHeight * (n - 1) * 0.75}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => { target = self.progress; },
      onRefresh: measure,
    });
    triggerRef.current = st;

    const render = () => {
      const prev = current;
      current += (target - current) * 0.09;
      const velocity = (current - prev) * (n - 1); // tarjetas por frame
      const offset = current * (n - 1);
      // Curva base suave + extra proporcional a la velocidad (con signo fijo:
      // los bordes siempre hacia el espectador, como pantallas curvas)
      const bend = cw * 0.07 + Math.min(Math.abs(velocity) * cw * 2.4, cw * 0.11);

      cards.forEach((card, i) => {
        const d = i - offset;
        const theta = d * step;
        const visible = Math.abs(d) < 3.2;
        card.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        card.style.transform =
          `translate(-50%, -50%) translateZ(${-radius}px) rotateY(${theta}rad) translateZ(${radius}px)`;
        card.style.setProperty('--bend', bend.toFixed(1));
        card.style.setProperty('--dim', String(Math.min(Math.abs(d) * 0.35, 0.75)));
      });

      // El suelo avanza con el tambor
      floorRef.current?.style.setProperty('--floor-x', `${(-offset * cw * 0.5).toFixed(1)}px`);

      const nowActive = Math.round(offset);
      if (nowActive !== lastActive) {
        lastActive = nowActive;
        setActive(nowActive);
      }
    };

    gsap.ticker.add(render);
    render();

    return () => {
      gsap.ticker.remove(render);
      triggerRef.current = null;
    };
  }, { scope: sectionRef });

  // Teclado: al enfocar una tarjeta, desplaza el scroll hasta ella
  const focusCard = (i: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (i / Math.max(projects.length - 1, 1));
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const current = projects[Math.min(Math.max(active, 0), projects.length - 1)];

  return (
    <section
      className={`works${isStatic ? ' works--static' : ''}`}
      id="projects"
      ref={sectionRef}
    >
      <div className="works__floor" ref={floorRef} aria-hidden="true" />

      <header className="works__head">
        <TerminalHeading command="ls ~/proyectos" />
        <span className="works__count mono">
          Destacados <span className="works__count-dim">/ {String(projects.length).padStart(2, '0')}</span>
        </span>
      </header>

      <div className="works__stage" ref={stageRef}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onFocusCard={focusCard} />
        ))}
      </div>

      <footer className="works__foot" aria-live="polite">
        <div className="works__info">
          <span className="works__index mono">
            {String(active + 1).padStart(2, '0')} — {String(projects.length).padStart(2, '0')}
          </span>
          <p className="works__desc">{current.description}</p>
          <ul className="works__tags">
            {current.tags.map((t) => <li key={t} className="mono">{t}</li>)}
          </ul>
        </div>
        <div className="works__actions">
          <span className="works__hint mono" aria-hidden="true">Haz scroll ↓</span>
          <WhatsAppButton href={similarProjectUrl(current.title)}>Quiero una así</WhatsAppButton>
        </div>
      </footer>
    </section>
  );
}
