import type { LucideIcon } from 'lucide-react';
import { Globe, ShoppingBag, Sofa, Stethoscope, Bot, Building2 } from 'lucide-react';

// Capturas reales de cada sitio publicado: *-web (1200×750) para el tambor de
// escritorio y *-movil (585×1266) para las tarjetas en celular.
import lysingWeb from '../assets/projects/lysing-web.webp';
import lysingMovil from '../assets/projects/lysing-movil.webp';
import onixiaWeb from '../assets/projects/onixia-web.webp';
import onixiaMovil from '../assets/projects/onixia-movil.webp';
import decoraeWeb from '../assets/projects/decorae-web.webp';
import decoraeMovil from '../assets/projects/decorae-movil.webp';
import arquifyWeb from '../assets/projects/arquify-web.webp';
import arquifyMovil from '../assets/projects/arquify-movil.webp';
import mimopetWeb from '../assets/projects/mimopet-web.webp';
import mimopetMovil from '../assets/projects/mimopet-movil.webp';
import hackathonShot from '../assets/projects/hackathon-ia.jpg';

export interface Project {
  id: string;
  title: string;
  /** Qué es y qué resuelve, en palabras del cliente (no técnicas). */
  description: string;
  tags: string[];
  color: 'primary' | 'secondary' | 'tertiary';
  icon: LucideIcon;
  /** Captura de escritorio (1200×750 px recomendado). */
  image?: string;
  /** Captura de celular (585×1266 px recomendado). */
  imageMobile?: string;
  year: string;
  /** Tipo de trabajo: "Web corporativa", "Catálogo online"… */
  category: string;
  /** Cliente destacado: tarjeta grande en celular. El resto va en lista compacta. */
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'lysing-peru',
    title: 'Lysing Perú',
    description:
      'Web nueva para una empresa con más de 26 años en Arequipa: servicios claros, trabajos a la vista y el botón de cotizar siempre a la mano.',
    tags: ['Astro', 'WordPress', 'SEO', 'Celular primero'],
    color: 'secondary',
    icon: Globe,
    image: lysingWeb,
    imageMobile: lysingMovil,
    year: '2026',
    category: 'Web corporativa',
    featured: true,
    liveUrl: 'https://lysingperu.com/',
  },
  {
    id: 'onixia',
    title: 'ONIXIA',
    description:
      'Perfumería árabe y de diseñador: catálogo con filtros, precios en soles y pedido directo por WhatsApp.',
    tags: ['Catálogo', 'Filtros', 'Pedidos por WhatsApp'],
    color: 'primary',
    icon: ShoppingBag,
    image: onixiaWeb,
    imageMobile: onixiaMovil,
    year: '2026',
    category: 'Catálogo online',
    featured: true,
    liveUrl: 'https://onixia.vercel.app/',
  },
  {
    id: 'decorae',
    title: 'Decorae',
    description:
      'Muebles a medida y diseño de interiores en Arequipa. El cliente arma su proyecto en 4 pasos y llega a la conversación con la idea clara.',
    tags: ['Cotizador', 'Antes y después', 'SEO'],
    color: 'tertiary',
    icon: Sofa,
    image: decoraeWeb,
    imageMobile: decoraeMovil,
    year: '2026',
    category: 'Web + cotizador',
    featured: true,
    liveUrl: 'https://www.decoraeperu.com/',
  },
  {
    id: 'arquify',
    title: 'Arquify',
    description:
      'Del brief a 3 propuestas en 60 segundos: genera distribuciones en planta con modelo BIM y explica cada cifra. Hackathon BIM + IA UNSA 2026.',
    tags: ['IA', 'BIM', 'React'],
    color: 'secondary',
    icon: Building2,
    image: arquifyWeb,
    imageMobile: arquifyMovil,
    year: '2026',
    category: 'Producto con IA',
    liveUrl: 'https://clever-structure-guide.lovable.app',
  },
  {
    id: 'hackathon-ia',
    title: 'Hackathon IA',
    description:
      'Juego interactivo con IA hecho en 48 horas para el hackathon UNSA: personajes que reaccionan y una historia que cambia contigo.',
    tags: ['TypeScript', 'React', 'IA / LLM', 'WebSocket'],
    color: 'primary',
    icon: Bot,
    image: hackathonShot,
    year: '2025',
    category: 'Juego con IA',
    repoUrl: 'https://github.com/Jonathanisbavk/hackaton-juego-ia',
  },
  {
    id: 'veterinaria',
    title: 'MimoPet',
    description:
      'Plataforma para mascotas en Arequipa: conecta a dueños con cuidadores, paseadores y veterinarias. Hoy reúne a su lista de espera.',
    tags: ['React', 'Lista de espera', 'Celular primero'],
    color: 'tertiary',
    icon: Stethoscope,
    image: mimopetWeb,
    imageMobile: mimopetMovil,
    year: '2026',
    category: 'Veterinaria · SaaS',
    liveUrl: 'https://web-veterinaria-saas.vercel.app',
    repoUrl: 'https://github.com/Jonathanisbavk/web-veterinaria-saas',
  },
];
