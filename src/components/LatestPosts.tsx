import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { posts } from 'virtual:blog/lista';
import PostRows from '../blog/PostRows';
import { splitHeadingReveal } from '../lib/gsap';
import TerminalHeading from './TerminalHeading';
import './LatestPosts.css';

/** Los tres artículos más recientes del blog. Sin artículos, no aparece. */
export default function LatestPosts() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => splitHeadingReveal(titleRef.current, { scrollTrigger: { trigger: titleRef.current } }), { scope: sectionRef });

  if (posts.length === 0) return null;

  return (
    <section className="latest section-padding" id="blog" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="container">
        <TerminalHeading command="tail ~/blog" />
        <h2 className="section-title" ref={titleRef}>
          Antes de <span className="serif-accent">decidir</span>
        </h2>
        <PostRows posts={posts.slice(0, 3)} headingLevel="h3" />
        <a className="latest__all mono" href="/blog">Ver todo el blog →</a>
      </div>
    </section>
  );
}
