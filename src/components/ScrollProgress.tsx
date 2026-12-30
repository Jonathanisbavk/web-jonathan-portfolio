import { useEffect, useRef } from 'react';

/**
 * Pista vertical fija a la derecha (a lo wenhaoqi) con un "pulgar" que baja
 * conforme avanza la página. Escribe `--p` (0→1); el CSS hace el resto.
 */
export default function ScrollProgress() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const track = trackRef.current;
      if (!track) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      track.style.setProperty('--p', progress.toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="scroll-progress" ref={trackRef} aria-hidden="true">
      <span className="scroll-progress__thumb" />
    </div>
  );
}
