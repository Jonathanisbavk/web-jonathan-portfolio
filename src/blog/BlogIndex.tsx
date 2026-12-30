import BlogLayout from './BlogLayout';
import PostRows from './PostRows';

export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  return (
    <BlogLayout>
      <header className="blog-hero">
        <div className="hud-grid" aria-hidden="true" />
        <h1 className="section-title">
          Ideas para <span className="serif-accent">vender más</span> con tu web
        </h1>
        <p className="blog-hero__lead">
          Precios, ejemplos y consejos sobre páginas web para negocios, sin
          palabras raras. Escribo desde Arequipa para quien vende aquí o en
          cualquier otro lugar.
        </p>
      </header>
      <section className="blog-list" aria-label="Artículos">
        <PostRows posts={posts} />
      </section>
    </BlogLayout>
  );
}
