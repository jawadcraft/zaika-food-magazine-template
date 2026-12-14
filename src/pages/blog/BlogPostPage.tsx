import { Link, useParams } from 'react-router-dom';
import { Printer } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ArticleCard } from '../../components/editorial/ArticleCard';
import { NewsletterSignup } from '../../components/editorial/NewsletterSignup';
import { getArticle, articles } from '../../data/articles';
import { getAuthor } from '../../data/authors';
import { formatDate } from '../../lib/format';
import { articleJsonLd } from '../../lib/seo';
import { NotFoundPage } from '../not-found/NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams();
  const article = slug ? getArticle(slug) : undefined;

  if (!article) return <NotFoundPage />;

  const author = getAuthor(article.authorId);
  const related = articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  const fallbackRelated = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <article className="article-page">
      <Seo
        title={article.seo.title}
        description={article.seo.description}
        path={`/blog/${article.slug}`}
        image={article.image}
        type="article"
        jsonLd={articleJsonLd(article, author)}
      />
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'The Journal', to: '/blog' },
            { label: article.category, to: '/blog' },
            { label: article.title },
          ]}
        />
        <header className="article-header">
          <p className="eyebrow">
            {article.category} · {article.readMinutes} min read
          </p>
          <h1>{article.title}</h1>
          <p className="article-header__dek">{article.dek}</p>
          <div className="article-header__meta">
            {author && (
              <span>
                By <Link to={`/authors/${author.slug}`}>{author.name}</Link>
              </span>
            )}
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <button type="button" className="text-button article-header__print" onClick={() => window.print()}>
              <Printer size={14} aria-hidden="true" /> Print
            </button>
          </div>
        </header>
        <figure className="article-hero">
          <img src={article.image} alt="" />
        </figure>
      </div>

      <div className="container article-layout">
        <div className="article-body">
          {article.sections.map((section, index) => (
            <section key={section.heading ?? index}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="article-tags">
            {article.tags.map((tag) => (
              <Link key={tag} className="chip chip--muted" to={`/search?q=${encodeURIComponent(tag)}`}>
                {tag}
              </Link>
            ))}
          </div>
        </div>

        <aside className="article-aside">
          {author && (
            <div className="article-author">
              <p className="eyebrow">The author</p>
              <div className="article-author__mark" aria-hidden="true">
                {author.initials}
              </div>
              <h2>
                <Link to={`/authors/${author.slug}`}>{author.name}</Link>
              </h2>
              <p className="article-author__role">{author.role}</p>
              <p>{author.bio}</p>
              <Link className="text-link" to={`/authors/${author.slug}`}>
                More from {author.name.split(' ')[0]} →
              </Link>
            </div>
          )}
          <div className="article-aside__note">
            <p className="eyebrow">A note on sourcing</p>
            <p>
              ZA’IKA is a demonstration publication. Contributor profiles are fictional, and photographs are original
              assets generated for this project. Guides are written to be useful but are not professional food-safety or
              medical advice.
            </p>
          </div>
        </aside>
      </div>

      {(related.length > 0 ? related : fallbackRelated).length > 0 && (
        <section className="section container" aria-labelledby="article-related-title">
          <div className="section-heading">
            <div className="section-heading__text">
              <p className="eyebrow">Keep reading</p>
              <h2 id="article-related-title" className="section-heading__title">
                More from the journal
              </h2>
            </div>
            <Link className="text-link" to="/blog">
              All stories →
            </Link>
          </div>
          <div className="article-grid article-grid--three">
            {(related.length > 0 ? related : fallbackRelated).map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}

      <div className="container">
        <NewsletterSignup />
      </div>
    </article>
  );
}
