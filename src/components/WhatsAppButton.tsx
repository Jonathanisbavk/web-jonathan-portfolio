import type { ReactNode } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappUrl } from '../data/contact';
import './WhatsAppButton.css';

interface WhatsAppButtonProps {
  children: ReactNode;
  /** Enlace wa.me con mensaje propio; por defecto, el saludo general. */
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Botón de contacto de toda la web: siempre lima, siempre con el icono. */
export default function WhatsAppButton({ children, href = whatsappUrl, size = 'md', className = '' }: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-btn wa-btn--${size} ${className}`.trim()}
    >
      <FaWhatsapp className="wa-btn__icon" aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
