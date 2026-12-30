import { contact, whatsappUrl, socials } from '../data/contact';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__col">
          <span className="footer__label">Contacto</span>
          <a href="/blog" className="footer__link">Blog</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="footer__link">WhatsApp {contact.phone} ↗</a>
          <span>{contact.location}</span>
        </div>
        <div className="footer__col">
          <span className="footer__label">Redes</span>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="footer__link">
              {s.label} ↗
            </a>
          ))}
        </div>
        <div className="footer__col footer__col--end">
          <span className="footer__label">©{new Date().getFullYear()}</span>
          <span>Diseñado y desarrollado por Jonathan Gutierrez Quispe.</span>
          <a href="#top" className="footer__link">Volver arriba ↑</a>
        </div>
      </div>
      <p className="footer__wordmark" aria-hidden="true">Jonathan</p>
    </footer>
  );
}
