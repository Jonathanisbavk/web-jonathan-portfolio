import { useEffect, useState } from 'react';
import WhatsAppButton from './WhatsAppButton';
import './WhatsAppBar.css';

/**
 * Barra fija inferior en celular: WhatsApp siempre al alcance del pulgar.
 * Se esconde donde ya hay un botón igual a la vista (Hero y Contacto).
 */
export default function WhatsAppBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const zones = ['hero', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setVisible(onScreen.size === 0);
    }, { rootMargin: '-20% 0px -20% 0px' });
    zones.forEach((z) => io.observe(z));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`wa-bar${visible ? ' wa-bar--visible' : ''}`} inert={!visible}>
      <WhatsAppButton className="wa-bar__btn">Cuéntame tu proyecto</WhatsAppButton>
    </div>
  );
}
