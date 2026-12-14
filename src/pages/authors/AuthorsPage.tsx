import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { authors } from '../../data/authors';
import { recipes } from '../../data/recipes';
import { articles } from '../../data/articles';

export function AuthorsPage() {
  return (
    <>
      <Seo
        title="Authors & Contributors"
        description="Meet the cooks, bakers and writers behind ZA’IKA. Contributor profiles for this demonstration edition are fictional and clearly labelled."
        path="/authors"
      />
      <PageHero
        eyebrow="The people"
        title="Authors & Contributors"
        description="Cooks, bakers, writers and recipe testers. Profiles in this demonstration edition are fictional, and labelled as such."
        tone="compact"
      />
      <section className="section container" aria-labelledby="authors-list-title">
        <div className="authors-intro">
          <p className="eyebrow">About these profiles</p>
          <h2 id="authors-list-title">A fictional masthead</h2>
          <p>
            ZA’IKA is a demonstration publication. The eight contributors below are clearly identified fictional demo
            profiles, not real people, and they have no invented professional credentials or endorsements. Their names
            exist to give the recipes and articles a consistent editorial voice.
          </p>
        </div>
        <ul className="author-grid">
          {authors.map((author) => (
            <li key={author.id} className="author-card">
              <Link to={`/authors/${author.slug}`} className="author-card__link">
                <span className="author-card__portrait" aria-hidden="true">
                  {author.portrait ? (
                    <img src={author.portrait} alt="" loading="lazy" />
                  ) : (
                    <span className="author-card__mark">{author.initials}</span>
                  )}
                </span>
                <span className="author-card__body">
                  <span className="author-card__role">{author.role}</span>
                  <strong>{author.name}</strong>
                  <span className="author-card__expertise">{author.expertise}</span>
                  <span className="author-card__meta">
                    <MapPin size={12} aria-hidden="true" /> {author.location}
                    <span aria-hidden="true">·</span>
                    {recipes.filter((recipe) => recipe.authorId === author.id).length} recipes
                    <span aria-hidden="true">·</span>
                    {articles.filter((article) => article.authorId === author.id).length} stories
                  </span>
                </span>
                <span className="author-card__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
