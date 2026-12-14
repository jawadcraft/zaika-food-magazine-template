import { Link, useLocation, useParams } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { getLegalPage, legalPages } from '../../data/legal';
import { NotFoundPage } from '../not-found/NotFoundPage';

export function LegalPage() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const page = getLegalPage(slug ?? pathname.replace(/^\//, ''));

  if (!page) return <NotFoundPage />;

  return (
    <>
      <Seo title={page.title} description={page.intro} path={`/${page.slug}`} />
      <div className="container legal-page">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: page.title }]} />
        <div className="legal-page__layout">
          <aside className="legal-page__nav" aria-label="Legal pages">
            <p className="eyebrow">The fine print</p>
            <ul>
              {legalPages.map((item) => (
                <li key={item.slug}>
                  <Link to={`/${item.slug}`} aria-current={item.slug === page.slug ? 'page' : undefined}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <article className="legal-page__body">
            <p className="eyebrow">Legal · Updated {page.updated}</p>
            <h1>{page.title}</h1>
            <p className="legal-page__intro">{page.intro}</p>
            {page.ownershipStatement && (
              <blockquote className="legal-page__ownership">{page.ownershipStatement}</blockquote>
            )}
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 45)}>{paragraph}</p>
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
            <p className="legal-page__back">
              <Link className="text-link" to="/">
                ← Back to ZA’IKA
              </Link>
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
