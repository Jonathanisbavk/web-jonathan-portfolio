import { useState, useEffect, type MouseEvent } from 'react';
import { socials } from '../data/contact';
import { showEvents } from '../data/events';
import WhatsAppButton from './WhatsAppButton';
import './Navbar.css';

const navLinks = [
  { label: 'Proyectos', href: '#projects' },
  { label: 'Bodas', href: '#weddings' },
  { label: 'Servicios', href: '#services' },
  { label: 'Sobre mí', href: '#intro' },
  ...(showEvents ? [{ label: 'Eventos', href: '#events' }] : []),
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '#contact' },
];

/**
 * Barra superior tipo HUD (wenhaoqi): logotipo a la izquierda y enlaces en
 * mono alineados a las columnas de la rejilla. En móvil, "Menú" abre un
 * overlay a pantalla completa con los enlaces en grande y las redes.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e: MouseEvent, href: string) => {
    if (!href.startsWith('#')) return; // página aparte (Blog): enlace normal
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}${open ? ' navbar--open' : ''}`}>
      <nav className="navbar__inner" aria-label="Principal">
        <a
          href="#hero"
          className="navbar__logo"
          onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          Jonathan<span>.gq</span>
        </a>

        <ul className="navbar__links">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={(e) => go(e, link.href)}
              >
                <span className="navbar__link-index" aria-hidden="true">0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <WhatsAppButton size="sm" className="navbar__cta">Escríbeme</WhatsAppButton>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? 'Cerrar' : 'Menú'}
          <span className="navbar__toggle-bracket" aria-hidden="true">[{open ? '×' : '+'}]</span>
        </button>
      </nav>

      <div className="navbar__overlay" id="mobile-menu" hidden={!open}>
        <ul className="navbar__overlay-links">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => go(e, link.href)}>
                <span aria-hidden="true">0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <WhatsAppButton size="lg">Cuéntame tu proyecto</WhatsAppButton>
        <ul className="navbar__overlay-socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
