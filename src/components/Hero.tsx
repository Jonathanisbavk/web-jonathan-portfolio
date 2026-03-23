import { useScrollReveal } from '../hooks/useScrollReveal';
import './Hero.css';

export default function Hero() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      {/* Ambient orbs */}
      <div className="hero__orb hero__orb--primary" />
      <div className="hero__orb hero__orb--secondary" />
      <div className="hero__orb hero__orb--tertiary" />

      <div className="hero__content container">
        <div className="reveal">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            Available for Projects
          </span>
        </div>

        <h1 className="hero__name reveal reveal-delay-1">
          Jonathan Gutierrez<br />
          <span className="text-gradient">Quispe</span>
        </h1>

        <p className="hero__role reveal reveal-delay-2">
          Web Developer &nbsp;·&nbsp; UI/UX Designer &nbsp;·&nbsp; Freelancer
        </p>

        <p className="hero__desc reveal reveal-delay-3">
          Crafting Digital Experiences that bridge <em className="hero__em">strategy</em> and{' '}
          <em className="hero__em hero__em--warm">design</em>. With a focus on high-performance
          web solutions and intuitive user interfaces, I help brands translate complex ideas
          into seamless digital journeys.
        </p>

        <div className="hero__actions reveal reveal-delay-4">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View Projects
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          <a href="#contact" className="hero__btn hero__btn--ghost">
            Get in Touch
          </a>
        </div>

        <div className="hero__stats reveal reveal-delay-5">
          <div className="hero__stat">
            <span className="hero__stat-value text-gradient">3+</span>
            <span className="hero__stat-label">Years Experience</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value text-gradient">15+</span>
            <span className="hero__stat-label">Projects Delivered</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value text-gradient">10+</span>
            <span className="hero__stat-label">Happy Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
}
