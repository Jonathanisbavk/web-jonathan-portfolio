import { useRef, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnScroll, splitHeadingReveal } from '../lib/gsap';
import { contact, whatsappGreeting, buildWhatsappUrl, socials } from '../data/contact';
import TerminalHeading from './TerminalHeading';
import './Contact.css';

const projectTypes = ['Web para mi negocio', 'Catálogo online', 'Rediseño', 'Landing', 'Invitación digital', 'Otra idea'];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useGSAP(() => {
    const cleanup = splitHeadingReveal(titleRef.current, {
      yPercent: 120,
      duration: 1,
      stagger: 0.1,
      scrollTrigger: { trigger: titleRef.current, start: 'top 85%' },
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="social"]', sectionRef.current).forEach((row, i) => {
      revealOnScroll(row, {
        x: -30,
        autoAlpha: 0,
        duration: 0.6,
        delay: i * 0.04,
        scrollTrigger: { trigger: row, start: 'top 92%' },
      });
    });

    revealOnScroll(formRef.current, {
      y: 40,
      autoAlpha: 0,
      duration: 0.8,
      scrollTrigger: { trigger: formRef.current, start: 'top 90%' },
    });

    return () => cleanup?.();
  }, { scope: sectionRef });

  // El formulario no tiene backend: arma el mensaje y abre WhatsApp con él
  const sendToWhatsapp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('Nombre') ?? '').trim();
    const message = String(data.get('Mensaje') ?? '').trim();
    const type = String(data.get('Tipo') ?? '').trim();
    const text = [whatsappGreeting, '', `Soy ${name}.`, `Necesito: ${type}.`, message]
      .join('\n')
      .trim();
    window.open(buildWhatsappUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact section-padding" id="contact" ref={sectionRef}>
      <div className="hud-grid" aria-hidden="true" />
      <div className="container">
        <TerminalHeading command="cat ~/contacto.md" accent="tertiary" />
        <h2 className="contact__title" ref={titleRef}>
          Cuéntame tu <span className="serif-accent">proyecto</span>
        </h2>

        <div className="contact__grid">
          <form className="contact__form" ref={formRef} onSubmit={sendToWhatsapp}>
            <fieldset className="contact__types">
              <legend>¿Qué necesitas?</legend>
              {projectTypes.map((t, i) => (
                <label key={t} className="contact__type">
                  <input type="radio" name="Tipo" value={t} defaultChecked={i === 0} />
                  <span>{t}</span>
                </label>
              ))}
            </fieldset>
            <div className="contact__field">
              <label htmlFor="contact-name">Tu nombre</label>
              <input type="text" id="contact-name" name="Nombre" placeholder="Ej. Rosa" autoComplete="name" required />
            </div>
            <div className="contact__field">
              <label htmlFor="contact-message">Tu idea, en pocas palabras (opcional)</label>
              <textarea id="contact-message" name="Mensaje" placeholder="Ej. Tengo una tienda de ropa y quiero mostrar mi catálogo" rows={3} />
            </div>
            <button type="submit" className="wa-btn wa-btn--lg contact__submit">
              <FaWhatsapp className="wa-btn__icon" aria-hidden="true" />
              Enviar por WhatsApp
            </button>
            <p className="contact__hint">Se abre WhatsApp con tu mensaje listo. Solo tocas enviar.</p>
          </form>

          <div>
            <p className="contact__label mono">Redes — {contact.handle}</p>
            <ul className="contact__socials">
              {socials.map((s) => (
                <li key={s.label} data-reveal="social">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social"
                  >
                    <span className="contact__social-short mono" aria-hidden="true">{s.short}</span>
                    <span className="contact__social-label">{s.label}</span>
                    <span className="contact__social-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
