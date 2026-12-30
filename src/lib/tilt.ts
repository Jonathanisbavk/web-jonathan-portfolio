import { gsap, prefersReducedMotion } from './gsap';

/**
 * Port de `src/lib/tilt.ts` de midudev/spiderman-brand-new-day: una sección
 * entra como un trapecio inclinado en 3D (clip-path + rotateX) y se aplana
 * conforme cruza el viewport, con scrub. Se omite deliberadamente
 * `createPinnedTiltSection` (pin + scrub + lerp + salida) — es el bloque más
 * complejo del repo original y depende de secuestrar el scroll, algo que
 * encaja en una web de estreno pero no en un portafolio que se escanea rápido.
 */

/** Rectángulo a sangre. */
export const FLAT = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/** Trapecio con el borde superior más estrecho (entrada desde abajo). */
export const TRAP_TOP = 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)';

export const PERSPECTIVE = 1400;
export const ANGLE_IN = 16;

function flat(el: Element) {
  gsap.set(el, { clipPath: FLAT, rotateX: 0, clearProps: 'transform' });
}

/**
 * Entrada trapecio → plano al cruzar el viewport. `el` debe tener
 * `perspective` en su CSS (o un ancestro con `transform-style: preserve-3d`)
 * para que `rotateX` se perciba en 3D.
 */
export function tiltTrapezoidIn(target: Element | string) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  if (prefersReducedMotion()) {
    flat(el);
    return;
  }

  gsap.set(el, {
    transformOrigin: '50% 0%',
    clipPath: TRAP_TOP,
    rotateX: ANGLE_IN,
    transformPerspective: PERSPECTIVE,
  });

  const tween = gsap.to(el, {
    clipPath: FLAT,
    rotateX: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top bottom',
      end: 'top 30%',
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
