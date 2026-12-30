import { useCallback, useSyncExternalStore } from 'react';

/**
 * Suscripción a una media query; el primer render ya trae el valor correcto.
 * Al generar el HTML (sin ventana) responde `true`: se escribe la versión de celular.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((notify: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener('change', notify);
    return () => mql.removeEventListener('change', notify);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
}
