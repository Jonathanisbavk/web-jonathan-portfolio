import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Fade/slide al entrar en viewport — mismo `start` en todas las secciones.
 * Con prefers-reduced-motion no anima: el contenido queda en su estado final
 * (nunca oculto), sin necesidad de una rama aparte en cada sección.
 */
export function revealOnScroll(targets: gsap.TweenTarget, vars: gsap.TweenVars = {}) {
  if (prefersReducedMotion()) return;

  const { scrollTrigger, ...rest } = vars;
  return gsap.from(targets, {
    ease: 'power2.out',
    ...rest,
    scrollTrigger: {
      start: 'top 70%',
      ...(typeof scrollTrigger === 'object' ? scrollTrigger : {}),
    },
  });
}

/**
 * Sustituye al antiguo hook `useParallax`: cualquier elemento con
 * `data-parallax="<speed>"` en el documento deriva verticalmente al scrollear,
 * escribiendo `--parallax-y` (leída por la regla `[data-parallax]` en index.css).
 * Positivo = se mueve más lento que el scroll (retrocede). No hace nada bajo
 * reduced-motion.
 */
export function initParallax() {
  if (prefersReducedMotion()) return;

  const els = gsap.utils.toArray<HTMLElement>('[data-parallax]');
  const triggers = els.map((el) => {
    const speed = parseFloat(el.dataset.parallax || '0');
    // Rango amplio de scrub: el elemento deriva mientras cruza el viewport,
    // igual que hacía el cálculo manual basado en getBoundingClientRect.
    return ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const vh = window.innerHeight;
        const offset = (self.progress - 0.5) * vh * speed;
        el.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      },
    });
  });

  return () => triggers.forEach((t) => t.kill());
}

/**
 * Reemplaza a `SplitWords` + `.reveal-words`: parte un titular en palabras
 * con SplitText y las anima entrando enmascaradas, palabra a palabra. La
 * nueva SplitText de GSAP preserva el marcado anidado (p. ej. un
 * `<span className="text-gradient">` alrededor de una palabra), así que el
 * énfasis de color se resuelve con JSX normal en el propio `<h2>`, sin la
 * API `parts` a medida que usaba SplitWords.
 *
 * Bajo prefers-reduced-motion no divide el texto en absoluto — el titular
 * queda como un nodo de texto normal, íntegro para lectores de pantalla.
 * SplitText ya gestiona su propia accesibilidad (aria-label con el texto
 * original, aria-hidden en los fragmentos) cuando sí se aplica.
 *
 * Devuelve una función de limpieza que revierte el split; debe llamarse en
 * el cleanup del `useGSAP` que la invoque.
 */
export function splitHeadingReveal(target: Element | string | null, vars: gsap.TweenVars = {}) {
  if (!target) return;
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  if (prefersReducedMotion()) return;

  const split = new SplitText(el, { type: 'words', mask: 'words' });
  // La máscara recorta al alto de línea: margen extra para tildes y descendentes
  gsap.set(split.masks, { paddingBlock: '0.18em', marginBlock: '-0.18em' });
  const { scrollTrigger, ...rest } = vars;

  gsap.from(split.words, {
    yPercent: 110,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.06,
    ease: 'power3.out',
    ...rest,
    scrollTrigger: {
      start: 'top 78%',
      ...(typeof scrollTrigger === 'object' ? scrollTrigger : {}),
    },
  });

  return () => split.revert();
}

/**
 * Sustituye al antiguo hook `useScrollProgress`: escribe `--progress` (0→1)
 * en `el` conforme cruza el viewport. Usado por Journey para dibujar la
 * línea del timeline al scrollear. Fija el progreso a 1 bajo reduced-motion.
 */
export function initScrollProgress(el: HTMLElement) {
  if (prefersReducedMotion()) {
    el.style.setProperty('--progress', '1');
    return;
  }

  const trigger = ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: (self) => el.style.setProperty('--progress', self.progress.toFixed(4)),
  });

  return () => trigger.kill();
}
