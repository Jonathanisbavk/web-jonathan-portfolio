import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText, prefersReducedMotion, revealOnScroll } from '../lib/gsap';
// Recorte cuadrado de profile.jpg (sin sus bordes blancos)
import profileImg from '../assets/profile-crop.webp';
import './Statement.css';

/**
 * Segunda pantalla a lo wenhaoqi.com: retrato con firma manuscrita en lima y
 * una declaración grande cuyas palabras pasan de gris a blanco con el scroll
 * (scrub). Los nombres de proyecto van subrayados y enlazan a su tarjeta.
 */
export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    revealOnScroll(photoRef.current, {
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: photoRef.current, start: 'top 80%' },
    });

    if (prefersReducedMotion()) return;

    const split = new SplitText(textRef.current, { type: 'words' });
    gsap.fromTo(
      split.words,
      { opacity: 0.18 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.05,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          end: 'bottom 45%',
          scrub: true,
        },
      },
    );

    return () => split.revert();
  }, { scope: sectionRef });

  return (
    <section className="statement section-padding" id="intro" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="statement__inner">
        <div className="statement__photo" ref={photoRef}>
          <img src={profileImg} alt="Retrato de Jonathan Gutierrez" loading="lazy" />
          <span className="statement__signature" aria-hidden="true">Jona</span>
        </div>

        <div className="statement__text" ref={textRef}>
          <p className="statement__lead">
            Soy Jonathan. Estudio marketing y programo, así que tu web no solo
            se ve bien: está pensada para que te compren.
          </p>
          <p className="statement__sub">
            He trabajado con{' '}
            <span className="statement__client"><a className="underline-link" href="https://lysingperu.com/" target="_blank" rel="noopener noreferrer">Lysing Perú</a>,</span>{' '}
            <a className="underline-link" href="https://onixia.vercel.app/" target="_blank" rel="noopener noreferrer">ONIXIA</a> y{' '}
            <span className="statement__client"><a className="underline-link" href="https://www.decoraeperu.com/" target="_blank" rel="noopener noreferrer">Decorae</a>,</span>
            y hablas siempre conmigo, de principio a fin.
          </p>
        </div>
      </div>
    </section>
  );
}
