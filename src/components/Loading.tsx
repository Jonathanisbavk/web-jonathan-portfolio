import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText, prefersReducedMotion } from '../lib/gsap';
import { markLoadingReady, markLoadingDone } from '../lib/loading';
import CursorArrow from './CursorArrow';
import './Loading.css';

/**
 * Tope de seguridad: pase lo que pase (pestaña en segundo plano, fuente que
 * tarda…), la intro nunca bloquea la página más de esto.
 */
const SAFETY_MS = 5000;

/** La intro se ve una vez por visita: quien vuelve o recarga entra directo. */
const SEEN_KEY = 'intro-vista';
function introSeen() {
  try {
    // Con ancla (/#services, desde el blog) se va directo a la sección
    return location.hash !== '' || sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}
function rememberIntro() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Sin almacenamiento (modo privado): se vuelve a ver, no pasa nada
  }
}

/**
 * Intro a pantalla completa inspirada en huyml.co: sobre un fondo hueso, una
 * flecha de cursor 3D empuja un panel negro hacia la derecha a trompicones,
 * descubriendo el nombre en rojo gigante. Al terminar, las letras salen hacia
 * arriba y la cortina sube destapando el Hero.
 *
 * Sigue el mismo contrato que el loader anterior: no condiciona el montaje
 * de `<main>` (solo lo tapa) y emite `loading:ready` / `loading:done` vía
 * `src/lib/loading.ts`, que es lo que espera el Hero para arrancar.
 */
export default function Loading() {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pusherRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useGSAP(() => {
    const html = document.documentElement;

    if (prefersReducedMotion() || introSeen()) {
      markLoadingReady();
      markLoadingDone();
      setHidden(true);
      return;
    }

    html.classList.add('is-intro');
    window.scrollTo(0, 0);

    const split = new SplitText(nameRef.current, { type: 'chars,lines', mask: 'lines' });
    // La máscara recorta al alto de línea (0.86em): sin este margen extra la
    // tilde de "GUTIÉRREZ" quedaba cortada.
    gsap.set(split.masks, { paddingTop: '0.16em', marginTop: '-0.16em' });
    const progress = { value: 0 };
    const writeCount = () => {
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(progress.value)).padStart(3, '0');
      }
    };

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      rememberIntro();
      html.classList.remove('is-intro');
      markLoadingDone();
      setHidden(true);
    };

    // El panel arranca algo desplazado: deja una franja hueso a la izquierda
    // donde aparece la flecha (que vive por fuera del borde del panel).
    gsap.set(panelRef.current, { xPercent: 14 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    // 1 · La flecha entra desde fuera y se "apoya" contra el borde del panel
    tl.from(pusherRef.current, { xPercent: -160, duration: 0.6, ease: 'power3.out' })
      .to(pusherRef.current, { rotate: '-=8', duration: 0.18, yoyo: true, repeat: 1, ease: 'sine.inOut' });

    // 2 · Empujones: tres tramos con pausa de "esfuerzo" entre medias
    const pushes: [number, number][] = [
      [24, 0.55],
      [58, 0.6],
      [100, 0.55],
    ];
    pushes.forEach(([to, duration], i) => {
      tl.to(panelRef.current, { xPercent: to, duration, ease: i === 2 ? 'power3.in' : 'power2.inOut' }, '>')
        .to(progress, { value: to, duration, ease: 'none', onUpdate: writeCount }, '<')
        // la flecha se inclina hacia delante al empujar…
        .to(pusherRef.current, { rotate: '+=10', duration: duration / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<');
      if (i < 2) {
        // …y se "recoloca" antes del siguiente empujón
        tl.to(pusherRef.current, { x: -14, duration: 0.14, yoyo: true, repeat: 1, ease: 'power1.inOut' }, '>');
      }
    });

    // 3 · Nombre a la vista: letras que respiran un instante
    tl.add(() => markLoadingReady())
      .from(split.chars, { yPercent: 18, duration: 0.5, stagger: 0.015, ease: 'power2.out' }, '<-0.35')
      .to({}, { duration: 0.35 });

    // 4 · Salida: letras hacia arriba y la cortina sube
    tl.to(split.chars, { yPercent: -110, duration: 0.55, stagger: 0.012, ease: 'power3.in' })
      .to('.intro__meta', { autoAlpha: 0, duration: 0.3 }, '<')
      .to(rootRef.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' }, '-=0.2')
      .add(finish);

    // En celular va al doble: el visitante quiere ver la web, no la espera
    tl.timeScale(window.matchMedia('(max-width: 768px)').matches ? 2.2 : 1.4);

    const safety = window.setTimeout(finish, SAFETY_MS);

    return () => {
      window.clearTimeout(safety);
      tl.kill();
      split.revert();
      html.classList.remove('is-intro');
    };
  }, { scope: rootRef });

  if (hidden) return null;

  return (
    <div className="intro" ref={rootRef} aria-hidden="true">
      <div className="intro__meta intro__meta--tl">Jonathan Gutierrez<br />Portafolio ©{new Date().getFullYear()}</div>
      <div className="intro__meta intro__meta--tr">Diseño &amp; Desarrollo<br />Arequipa — PE</div>
      <div className="intro__meta intro__meta--bl">Cargando experiencia</div>
      <div className="intro__meta intro__meta--br">
        <span ref={countRef}>000</span>
      </div>

      <p className="intro__name" ref={nameRef}>
        Jonathan
        <br />
        Gutierrez
      </p>

      <div className="intro__panel" ref={panelRef}>
        <div className="intro__pusher" ref={pusherRef}>
          <CursorArrow className="intro__arrow" />
        </div>
      </div>
    </div>
  );
}
