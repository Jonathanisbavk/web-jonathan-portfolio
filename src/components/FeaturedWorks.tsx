import { useScrollReveal } from '../hooks/useScrollReveal';
import './FeaturedWorks.css';

interface Project {
  title: string;
  description: string;
  tags: string[];
  color: 'primary' | 'secondary' | 'tertiary';
  link?: string;
}

const projects: Project[] = [
  {
    title: 'Safety Apps',
    description: 'Taxi safety application prioritizing passenger security with real-time tracking, emergency alerts, and driver verification systems.',
    tags: ['React Native', 'Firebase', 'Maps API', 'Real-time'],
    color: 'tertiary',
  },
  {
    title: 'DAX',
    description: 'Innovative ride-sharing platform focused on optimized routing algorithms, driver matching, and seamless payment integration.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    color: 'primary',
  },
  {
    title: 'Lysing Perú',
    description: 'Premium B2B corporate web presence for an industrial solutions provider, featuring product catalogs and lead generation systems.',
    tags: ['React', 'TypeScript', 'CMS', 'SEO'],
    color: 'secondary',
  },
];

export default function FeaturedWorks() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section className="works section-padding" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="works__header reveal">
          <span className="works__label">Portfolio</span>
          <h2 className="works__title">
            Featured <span className="text-gradient">Works</span>
          </h2>
          <p className="works__subtitle">
            Transforming ideas into high-performance digital products across various industries.
          </p>
        </div>

        <div className="works__grid">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`works__card works__card--${project.color} reveal reveal-delay-${i + 1}`}
            >
              <div className="works__card-visual">
                <div className={`works__card-placeholder works__card-placeholder--${project.color}`}>
                  <span className="works__card-placeholder-icon">
                    {project.color === 'tertiary' ? '🛡️' : project.color === 'primary' ? '🚗' : '🏭'}
                  </span>
                  <span className="works__card-placeholder-label">{project.title}</span>
                </div>
              </div>
              <div className="works__card-content">
                <h3 className="works__card-title">{project.title}</h3>
                <p className="works__card-desc">{project.description}</p>
                <div className="works__card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="works__card-tag">{tag}</span>
                  ))}
                </div>
                <a href={project.link || '#'} className="works__card-link">
                  View Case Study
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
