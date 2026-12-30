import { formatDate } from '../lib/dates';

/** Lista de artículos: la usan la portada del blog, los relacionados y el inicio. */
export default function PostRows({ posts, headingLevel: Heading = 'h2' }: { posts: PostMeta[]; headingLevel?: 'h2' | 'h3' }) {
  return (
    <ul className="post-rows">
      {posts.map((p) => (
        <li key={p.slug}>
          <a className="post-row" href={`/blog/${p.slug}`}>
            <span className="post-row__meta mono">
              {p.category}{p.draft && ' · Borrador'}
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </span>
            <span className="post-row__text">
              <Heading className="post-row__title">{p.title}</Heading>
              <span className="post-row__desc">{p.description}</span>
            </span>
            <span className="post-row__go" aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
