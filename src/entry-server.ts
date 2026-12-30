import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { articles } from 'virtual:blog/articulos';
import App from './App';
import BlogIndex from './blog/BlogIndex';
import BlogPost from './blog/BlogPost';
import NotFound from './blog/NotFound';
import { site } from './data/site';

/* Lo ejecuta Node al compilar (scripts/prerender.mjs) y el servidor de
   desarrollo (blog/plugin.ts). Nunca llega al navegador. */

export interface Page {
  path: string;
  head: string;
  html: string;
}

const esc = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const person = { '@id': `${site.url}/#persona` };

interface HeadOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  extra?: string;
  data: object[];
}

function head({ title, description, path, type = 'website', extra = '', data }: HeadOptions) {
  const url = site.url + path;
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c');
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="${site.name}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:image" content="${site.url}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />${extra}
    <script type="application/ld+json">${jsonLd}</script>`;
}

const breadcrumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })),
});

const page = (path: string, headHtml: string, element: ReactElement): Page => ({
  path,
  head: headHtml,
  html: renderToStaticMarkup(element),
});

/** Primero los de la misma categoría; luego, los más recientes. */
function relatedTo(slug: string, category: string) {
  const rest = articles.filter((a) => a.slug !== slug);
  return [...rest.filter((a) => a.category === category), ...rest.filter((a) => a.category !== category)].slice(0, 3);
}

export function pages(): Page[] {
  const index = page(
    '/blog',
    head({
      title: 'Blog de páginas web para negocios | Jonathan Gutierrez',
      description: 'Precios, ejemplos y consejos sobre páginas web, catálogos por WhatsApp e invitaciones digitales, explicados sin tecnicismos desde Arequipa, Perú.',
      path: '/blog',
      data: [
        { '@type': 'Blog', '@id': `${site.url}/blog#blog`, url: `${site.url}/blog`, name: 'Blog de Jonathan Gutierrez', inLanguage: 'es', author: person },
        breadcrumbs([['Inicio', '/'], ['Blog', '/blog']]),
      ],
    }),
    createElement(BlogIndex, { posts: articles }),
  );

  const posts = articles.map((a) => {
    const path = `/blog/${a.slug}`;
    return page(
      path,
      head({
        title: `${a.title} | Jonathan Gutierrez`,
        description: a.description,
        path,
        type: 'article',
        extra: `
    <meta property="article:published_time" content="${a.date}" />
    <meta property="article:modified_time" content="${a.updated}" />`,
        data: [
          {
            '@type': 'BlogPosting',
            headline: a.title,
            description: a.description,
            datePublished: `${a.date}T08:00:00-05:00`,
            dateModified: `${a.updated}T08:00:00-05:00`,
            inLanguage: 'es',
            articleSection: a.category,
            image: `${site.url}/og.jpg`,
            mainEntityOfPage: site.url + path,
            author: { '@type': 'Person', ...person, name: site.name, url: `${site.url}/` },
            publisher: person,
          },
          breadcrumbs([['Inicio', '/'], ['Blog', '/blog'], [a.title, path]]),
        ],
      }),
      createElement(BlogPost, { post: a, related: relatedTo(a.slug, a.category) }),
    );
  });

  return [index, ...posts];
}

/** Portada: el mismo HTML que React vuelve a dibujar al cargar. */
export const home = () => renderToStaticMarkup(createElement(App));

export const notFound = () =>
  page('/404', '<title>Página no encontrada | Jonathan Gutierrez</title>\n    <meta name="robots" content="noindex" />', createElement(NotFound));

export function sitemap() {
  const latest = articles.map((a) => a.updated).sort().at(-1);
  const urls = [['/', latest], ['/blog', latest], ...articles.map((a) => [`/blog/${a.slug}`, a.updated])];
  const items = urls.map(([path, date]) => `  <url><loc>${site.url}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</urlset>\n`;
}

export function rss() {
  const items = articles.map((a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${site.url}/blog/${a.slug}</link>
      <guid>${site.url}/blog/${a.slug}</guid>
      <pubDate>${new Date(`${a.date}T08:00:00-05:00`).toUTCString()}</pubDate>
      <description>${esc(a.description)}</description>
    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog de Jonathan Gutierrez</title>
    <link>${site.url}/blog</link>
    <description>Páginas web para negocios, explicadas sin tecnicismos.</description>
    <language>es-pe</language>
${items.join('\n')}
  </channel>
</rss>
`;
}
