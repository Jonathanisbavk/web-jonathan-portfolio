import { useId } from 'react';

/**
 * Flecha de cursor "inflada" en 3D — el personaje de la intro (empuja el
 * panel negro, a lo huyml.co) que después reaparece flotando en el Hero
 * (a lo wenhaoqi.com). Es un SVG puro: cara frontal con degradado, una capa
 * de extrusión desplazada y un brillo especular, sin WebGL.
 * El tamaño lo controla el CSS de quien la usa (width del <svg>).
 */
export default function CursorArrow({ className = '' }: { className?: string }) {
  // ids únicos: la flecha aparece dos veces en el DOM (intro + hero)
  const uid = useId().replace(/:/g, '');
  const face = `ca-face-${uid}`;
  const side = `ca-side-${uid}`;
  const gloss = `ca-gloss-${uid}`;
  const shadow = `ca-shadow-${uid}`;

  const ARROW = 'M10 6 L10 88 L31 68 L45 100 L60 93 L46 62 L76 62 Z';

  return (
    <svg className={className} viewBox="0 0 100 116" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f9bff" />
          <stop offset="0.45" stopColor="#2f47ff" />
          <stop offset="1" stopColor="#1424c9" />
        </linearGradient>
        <linearGradient id={side} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1790" />
          <stop offset="1" stopColor="#060b52" />
        </linearGradient>
        <radialGradient id={gloss} cx="0.3" cy="0.25" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={shadow} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
          <feOffset dx="6" dy="9" result="off" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#${shadow})`}>
        {/* Extrusión: la misma silueta desplazada y oscura */}
        <path d={ARROW} transform="translate(5 6)" fill={`url(#${side})`} stroke={`url(#${side})`} strokeWidth="8" strokeLinejoin="round" />
        {/* Cara frontal */}
        <path d={ARROW} fill={`url(#${face})`} stroke={`url(#${face})`} strokeWidth="8" strokeLinejoin="round" />
        {/* Bisel claro en el borde superior-izquierdo */}
        <path d="M10 6 L10 88 M10 6 L76 62" fill="none" stroke="#c9cfff" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
        {/* Brillo especular */}
        <path d={ARROW} fill={`url(#${gloss})`} />
      </g>
    </svg>
  );
}
