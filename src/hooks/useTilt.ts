import { useEffect, useRef } from 'react';

/**
 * Mouse-tracking 3D tilt. Attach the returned ref to an element and it will
 * rotate in 3D following the cursor, exposing CSS custom properties so the
 * stylesheet can drive the transform + a glare spotlight:
 *   --rx / --ry  → rotation in degrees
 *   --mx / --my  → cursor position (0–100%) for the glare gradient
 *
 * Disabled automatically on touch devices and when the user prefers reduced
 * motion, so it never gets in the way on mobile or for accessibility.
 */
export function useTilt<T extends HTMLElement>(max = 9) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noHover = window.matchMedia('(hover: none)').matches;
    if (reduce || noHover) return;

    let frame = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height; // 0..1
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${(px - 0.5) * max * 2}deg`);
        el.style.setProperty('--rx', `${(0.5 - py) * max * 2}deg`);
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
      });
    };

    const onEnter = () => el.classList.add('is-tilting');
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [max]);

  return ref;
}
