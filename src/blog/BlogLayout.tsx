import type { ReactNode } from 'react';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

/** Cabecera y pie de las páginas del blog. Sin estado: se genera como HTML. */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="blog-skip" href="#contenido">Saltar al contenido</a>
      <header className="blog-nav">
        <a href="/" className="blog-nav__logo">Jonathan<span>.gq</span></a>
        <nav className="blog-nav__links" aria-label="Principal">
          <a href="/#projects" className="blog-nav__extra">Proyectos</a>
          <a href="/#services" className="blog-nav__extra">Servicios</a>
          <a href="/blog">Blog</a>
        </nav>
        <WhatsAppButton size="sm" className="blog-nav__cta">Escríbeme</WhatsAppButton>
      </header>
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
