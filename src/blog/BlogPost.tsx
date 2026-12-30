import WhatsAppButton from '../components/WhatsAppButton';
import { buildWhatsappUrl, whatsappGreeting } from '../data/contact';
import { formatDate } from '../lib/dates';
import BlogLayout from './BlogLayout';
import PostRows from './PostRows';

interface BlogPostProps {
  post: PostMeta & { html: string };
  related: PostMeta[];
}

export default function BlogPost({ post, related }: BlogPostProps) {
  const url = buildWhatsappUrl(
    `${whatsappGreeting} Leí tu artículo "${post.title}" y ${post.whatsapp || 'quiero conversar sobre mi negocio'}.`,
  );

  return (
    <BlogLayout>
      <article className="post">
        <header className="blog-hero">
          <div className="hud-grid" aria-hidden="true" />
          <nav className="post__crumbs mono" aria-label="Ruta">
            <a href="/">Inicio</a> / <a href="/blog">Blog</a>
          </nav>
          <h1 className="post__title">{post.title}</h1>
          <p className="post__meta mono">
            <span>Por Jonathan Gutierrez</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated !== post.date && <span>Actualizado: <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>}
            <span>{post.minutes} min de lectura</span>
          </p>
        </header>

        <div className="post__sheet">
          {/* HTML generado al compilar desde content/blog, que solo escribimos nosotros */}
          <div className="post__body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <aside className="post__cta">
            <p className="post__cta-title">¿Lo vemos para tu negocio?</p>
            <p>Cuéntame qué vendes y qué necesitas. Te respondo yo, por WhatsApp.</p>
            <WhatsAppButton href={url} size="lg">Cuéntame tu proyecto</WhatsAppButton>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="blog-list" aria-labelledby="relacionados">
          <h2 className="blog-list__title" id="relacionados">Sigue leyendo</h2>
          <PostRows posts={related} headingLevel="h3" />
        </section>
      )}
    </BlogLayout>
  );
}
