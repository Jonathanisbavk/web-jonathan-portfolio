import { useScrollReveal } from '../hooks/useScrollReveal';
import './ExpertiseStack.css';

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    title: 'Web Dev',
    icon: '⚡',
    color: 'primary',
    skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'Vite', 'HTML/CSS'],
  },
  {
    title: 'UI/UX Design',
    icon: '🎨',
    color: 'secondary',
    skills: ['Figma', 'Prototyping', 'Wireframing', 'Design Systems', 'User Research', 'Accessibility'],
  },
  {
    title: 'Marketing',
    icon: '📈',
    color: 'tertiary',
    skills: ['SEO', 'Google Analytics', 'Content Strategy', 'Social Media', 'Email Marketing', 'Copywriting'],
  },
  {
    title: 'Tools',
    icon: '🛠️',
    color: 'primary',
    skills: ['Git/GitHub', 'VS Code', 'Vercel', 'Firebase', 'Supabase', 'Google Cloud'],
  },
];

export default function ExpertiseStack() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section className="expertise section-padding" id="services" ref={sectionRef}>
      <div className="container">
        <div className="expertise__header reveal">
          <span className="expertise__label">What I Do</span>
          <h2 className="expertise__title">
            Expertise <span className="text-gradient">Stack</span>
          </h2>
        </div>

        <div className="expertise__grid">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className={`expertise__card expertise__card--${cat.color} reveal reveal-delay-${i + 1}`}
            >
              <div className="expertise__card-header">
                <span className="expertise__card-icon">{cat.icon}</span>
                <h3 className="expertise__card-title">{cat.title}</h3>
              </div>
              <div className="expertise__chips">
                {cat.skills.map((skill) => (
                  <span key={skill} className="expertise__chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
