import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll } from '../lib/gsap';
import { projects, type Project } from '../data/projects';
import { similarProjectUrl } from '../data/contact';
import TerminalHeading from './TerminalHeading';
import WhatsAppButton from './WhatsAppButton';
import './WorksList.css';

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

function FeaturedCard({ project: p }: { project: Project }) {
  return (
    <article className={`wlist__card wlist__card--${p.color}`} data-reveal="work">
      <div className="wlist__card-text">
        <p className="wlist__category mono">{p.category}</p>
        <h3 className="wlist__title">{p.title}</h3>
        <p className="wlist__desc">{p.description}</p>
      </div>
      <a className="wlist__shot" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver la web de ${p.title}`}>
        <img className="phone" src={p.imageMobile} alt={`Página web de ${p.title} en un celular`} width={585} height={1266} loading="lazy" />
        <span className="wlist__open">Ver web ↗</span>
      </a>
      <WhatsAppButton href={similarProjectUrl(p.title)} className="wlist__cta">Quiero una así</WhatsAppButton>
    </article>
  );
}

/**
 * Proyectos en celular: sin scroll secuestrado. Los clientes van en tarjetas
 * grandes con su versión móvil a la vista; el resto, en filas compactas.
 */
export default function WorksList() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal="work"]', sectionRef.current).forEach((el) => {
      revealOnScroll(el, { y: 40, autoAlpha: 0, duration: 0.7, scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
  }, { scope: sectionRef });

  return (
    <section className="wlist section-padding" id="projects" ref={sectionRef}>
      <TerminalHeading command="ls ~/proyectos" />
      <h2 className="section-title">
        Webs que ya <span className="serif-accent">trabajan</span>
      </h2>

      <div className="wlist__cards">
        {featured.map((p) => <FeaturedCard key={p.id} project={p} />)}
      </div>

      <h3 className="wlist__more-title mono">Más proyectos</h3>
      <ul className="wlist__more">
        {others.map((p) => (
          <li key={p.id} data-reveal="work">
            <a className="wlist__row" href={p.liveUrl ?? p.repoUrl} target="_blank" rel="noopener noreferrer">
              <img src={p.image} alt="" width={1200} height={750} loading="lazy" />
              <span className="wlist__row-text">
                <span className="wlist__row-title">{p.title}</span>
                <span className="wlist__row-cat">{p.category}</span>
              </span>
              <span className="wlist__row-go" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
