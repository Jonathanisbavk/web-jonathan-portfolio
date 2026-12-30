import mauraPortada from '../assets/projects/boda-maura-portada.webp';
import mauraDentro from '../assets/projects/boda-maura-dentro.webp';
import karinaPortada from '../assets/projects/boda-karina-portada.webp';
import karinaDentro from '../assets/projects/boda-karina-dentro.webp';

export interface Wedding {
  id: string;
  couple: [string, string];
  date: string;
  features: string[];
  /** Portada: lo primero que ve el invitado al abrir el enlace. */
  cover: string;
  /** La invitación ya abierta. */
  inside: string;
  liveUrl: string;
}

/* Solo se enlaza la invitación pública. */
export const weddings: Wedding[] = [
  {
    id: 'maura-nestor-alonso',
    couple: ['Maura', 'Néstor Alonso'],
    date: '4 de julio de 2026',
    features: ['Su canción al abrir', 'Confirmar asistencia', 'Panel de confirmaciones', 'El día, minuto a minuto'],
    cover: mauraPortada,
    inside: mauraDentro,
    liveUrl: 'https://maura-y-nestor-alonso-nuestro-matri.vercel.app/',
  },
  {
    id: 'karina-michael',
    couple: ['Karina', 'Michael'],
    date: '26 de diciembre de 2026',
    features: ['Su canción al abrir', 'Mapa para llegar', 'Los invitados suben sus fotos', 'Mensaje de cierre tras la fiesta'],
    cover: karinaPortada,
    inside: karinaDentro,
    liveUrl: 'https://karina-y-michael-nuestro-matrimonio.vercel.app/',
  },
];
