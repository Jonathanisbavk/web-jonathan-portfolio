/**
 * Port literal de `src/lib/loading.ts` de midudev/spiderman-brand-new-day.
 * Coordina por eventos la pantalla de carga, el arranque de animaciones que
 * dependen de ella (la entrada del Hero) y el resto de la UI.
 */

const READY = 'loading:ready';
const DONE = 'loading:done';

/* Estado compartido */
let ready = false; // el contador ha llegado al 100%
let done = false; // el overlay ha salido de la pantalla

/**
 * Devuelve una función para cancelar la suscripción. El repo original
 * (Astro, `<script>` de una sola pasada) no la necesitaba, pero un
 * `useGSAP`/`useEffect` de React sí — sobre todo bajo StrictMode, que monta
 * cada componente dos veces en desarrollo; sin poder desengancharse, cada
 * remount dejaría un listener `once` huérfano esperando en `document`.
 */
function subscribe(event: string, already: boolean, callback: () => void) {
  if (already) {
    callback();
    return () => {};
  }

  document.addEventListener(event, callback, { once: true });
  return () => document.removeEventListener(event, callback);
}

/** Contador al 100% */
export function markLoadingReady() {
  if (ready) return;

  ready = true;
  document.dispatchEvent(new CustomEvent(READY));
}

export function markLoadingDone() {
  if (done) return;

  done = true;
  document.dispatchEvent(new CustomEvent(DONE));
}

export function onLoadingReady(callback: () => void) {
  return subscribe(READY, ready, callback);
}

export function onLoadingDone(callback: () => void) {
  return subscribe(DONE, done, callback);
}
