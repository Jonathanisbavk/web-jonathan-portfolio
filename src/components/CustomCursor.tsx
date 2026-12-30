import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

/*
 * Cursor "luminaria": un punto tangerina que sigue al mouse al instante
 * y un anillo que lo persigue con inercia (lerp + rAF). Sobre elementos
 * interactivos el anillo crece; sobre [data-cursor-label] se convierte
 * en una lente etiquetada ("Ver demo"). Solo se monta en dispositivos
 * con puntero fino y sin prefers-reduced-motion — en táctil o con
 * movimiento reducido el cursor nativo queda intacto.
 */
export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !dot || !ring || !label) return;

    document.documentElement.classList.add('has-custom-cursor');

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let visible = false;

    const loop = () => {
      // El anillo persigue al punto con inercia
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        root.classList.add('cursor--visible');
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const interactive = target?.closest('a, button, [data-cursor]');
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
      root.classList.toggle('cursor--hover', !!interactive && !labelled);
      root.classList.toggle('cursor--label', !!labelled);
      if (labelled) label.textContent = labelled.dataset.cursorLabel ?? '';
    };

    const onDown = () => root.classList.add('cursor--press');
    const onUp = () => root.classList.remove('cursor--press');
    const onLeave = () => {
      visible = false;
      root.classList.remove('cursor--visible');
    };

    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor__ring">
        <span className="cursor__circle">
          <span ref={labelRef} className="cursor__label" />
        </span>
      </div>
      <div ref={dotRef} className="cursor__dot" />
    </div>
  );
}
