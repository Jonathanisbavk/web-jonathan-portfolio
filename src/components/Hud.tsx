import { useEffect, useRef, useState } from 'react';
import { contact, whatsappUrl } from '../data/contact';
import './Hud.css';

/** Hora local de Arequipa (GMT-5), refrescada cada 15 s. */
function useLimaTime() {
  const format = () =>
    new Intl.DateTimeFormat('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'America/Lima',
    }).format(new Date());

  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Franja inferior fija tipo HUD (wenhaoqi): zona horaria + hora local,
 * coordenadas del puntero en vivo y estado de disponibilidad. Puramente
 * decorativa salvo el enlace de contacto.
 */
export default function Hud() {
  const time = useLimaTime();
  const coordsRef = useRef<HTMLSpanElement>(null);

  // Coordenadas escritas directo al DOM: sin re-render por cada mousemove
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!coordsRef.current) return;
        const x = String(Math.round(e.clientX)).padStart(4, '0');
        const y = String(Math.round(e.clientY)).padStart(4, '0');
        coordsRef.current.textContent = `${x} X ${y} Y`;
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hud">
      <span className="hud__item" aria-label={`Hora en Arequipa: ${time}`}>
        GMT-5 AQP {time}
      </span>
      <span className="hud__item hud__item--coords" ref={coordsRef} aria-hidden="true">
        0000 X 0000 Y
      </span>
      <a className="hud__item hud__item--status" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <span className="hud__dot" aria-hidden="true" />
        Disponible · {contact.handle}
      </a>
    </div>
  );
}
