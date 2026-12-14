import { Link } from 'react-router-dom';
import type { Article } from '../../types';
import { getAuthor } from '../../data/authors';
import { formatShortDate } from '../../lib/format';

export function ArticleCard({ article, variant = 'default' }: { article: Article; variant?: 'default' | 'wide' | 'compact' }) {
  const author = getAuthor(article.authorId);
  return (
    <article className={`article-card article-card--${variant}`}>
      <Link to={`/blog/${article.slug}`} className="article-card__media" aria-label={article.title}>
        <img src={article.image} alt="" loading="lazy" decoding="async" />
      </Link>
      <div className="article-card__body">
        <p className="article-card__meta">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readMinutes} min read</span>
        </p>
        <h3 className="article-card__title">
          <Link to={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="article-card__dek">{article.dek}</p>
        <p className="article-card__byline">
          By {author?.name ?? 'ZA\'IKA'} <span aria-hidden="true">·</span> {formatShortDate(article.publishedAt)}
        </p>
      </div>
    </article>
  );
}

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
