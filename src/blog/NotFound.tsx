import BlogLayout from './BlogLayout';

export default function NotFound() {
  return (
    <BlogLayout>
      <header className="blog-hero blog-hero--full">
        <div className="hud-grid" aria-hidden="true" />
        <h1 className="section-title">Esta página <span className="serif-accent">no existe</span></h1>
        <p className="blog-hero__lead">
          Puede que el enlace haya cambiado. Vuelve al <a href="/">inicio</a> o mira el <a href="/blog">blog</a>.
        </p>
      </header>
    </BlogLayout>
  );
}
