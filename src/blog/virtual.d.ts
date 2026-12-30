interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** AAAA-MM-DD */
  date: string;
  updated: string;
  category: string;
  /** Tema del artículo para el mensaje de WhatsApp. */
  whatsapp: string;
  draft: boolean;
  minutes: number;
}

declare module 'virtual:blog/lista' {
  export const posts: PostMeta[];
}

declare module 'virtual:blog/articulos' {
  export const articles: (PostMeta & { html: string })[];
}
