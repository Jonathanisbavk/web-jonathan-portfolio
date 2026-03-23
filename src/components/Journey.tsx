import { useScrollReveal } from '../hooks/useScrollReveal';
import './Journey.css';

interface Milestone {
  role: string;
  company: string;
  period: string;
  description: string;
  color: 'primary' | 'secondary' | 'tertiary';
}

const milestones: Milestone[] = [
  {
    role: 'Lead Web Developer',
    company: 'Lysing Perú',
    period: '2024 — Present',
    description: 'Directing digital strategy and frontend implementation for high-traffic B2B portals. Leading a team to deliver scalable, performant web solutions.',
    color: 'primary',
  },
  {
    role: 'Freelance UI/UX Designer',
    company: 'Independent',
    period: '2023 — Present',
    description: 'Designed and prototyped mobile-first applications for startups across Latin America. Delivered 15+ projects with a focus on conversion-driven design.',
    color: 'secondary',
  },
  {
    role: 'Frontend Contributor',
    company: 'Tech Collective',
    period: '2022 — 2023',
    description: 'Early career focusing on responsive layouts and CMS theme customization. Built component libraries and contributed to open-source design systems.',
    color: 'tertiary',
  },
];

export default function Journey() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section className="journey section-padding" id="about" ref={sectionRef}>
      <div className="container">
        <div className="journey__header reveal">
          <span className="journey__label">Career Path</span>
          <h2 className="journey__title">
            Journey & <span className="text-gradient-warm">Milestones</span>
          </h2>
        </div>

        <div className="journey__timeline">
          {milestones.map((ms, i) => (
            <div
              key={ms.role}
              className={`journey__item journey__item--${ms.color} reveal reveal-delay-${i + 1}`}
            >
              <div className="journey__item-marker">
                <div className={`journey__item-dot journey__item-dot--${ms.color}`} />
                {i < milestones.length - 1 && <div className="journey__item-line" />}
              </div>
              <div className="journey__item-content">
                <span className="journey__item-period">{ms.period}</span>
                <h3 className="journey__item-role">{ms.role}</h3>
                <span className="journey__item-company">{ms.company}</span>
                <p className="journey__item-desc">{ms.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
