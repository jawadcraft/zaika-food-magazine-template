import { Link, useParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { ArticleCard } from '../../components/editorial/ArticleCard';
import { EmptyState } from '../../components/shared/EmptyState';
import { authors, getAuthor } from '../../data/authors';
import { getRecipe, recipes } from '../../data/recipes';
import { articles } from '../../data/articles';
import { NotFoundPage } from '../not-found/NotFoundPage';

export function AuthorPage() {
  const { slug } = useParams();
  const author = slug ? getAuthor(slug) : undefined;

  if (!author) return <NotFoundPage />;

  const authorRecipes = recipes.filter((recipe) => recipe.authorId === author.id);
  const authorArticles = articles.filter((article) => article.authorId === author.id);
  const favourite = getRecipe(author.favouriteRecipeSlug);
  const others = authors.filter((item) => item.id !== author.id).slice(0, 4);

  return (
    <>
      <Seo
        title={`${author.name} · Author`}
        description={`${author.role} at ZA’IKA. ${author.expertise}.`}
        path={`/authors/${author.slug}`}
        type="profile"
      />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Authors', to: '/authors' }, { label: author.name }]} />
        <header className="author-hero">
          <div className="author-hero__portrait">
            {author.portrait ? (
              <img src={author.portrait} alt={`${author.name}, ${author.role}`} />
            ) : (
              <span aria-hidden="true">{author.initials}</span>
            )}
          </div>
          <div className="author-hero__text">
            <p className="eyebrow">Contributor · Demo profile</p>
            <h1>{author.name}</h1>
            <p className="author-hero__role">{author.role}</p>
            <p className="author-hero__bio">{author.bio}</p>
            <dl className="author-hero__facts">
              <div>
                <dt>Expertise</dt>
                <dd>{author.expertise}</dd>
              </div>
              <div>
                <dt>Cuisines</dt>
                <dd>{author.cuisines.join(', ')}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  <MapPin size={13} aria-hidden="true" /> {author.location}
                </dd>
              </div>
            </dl>
            <p className="author-hero__note">
              This is a fictional contributor profile created for the ZA’IKA demonstration edition. It is not a real
              person, and no professional credentials or endorsements are claimed.
            </p>
            {favourite && (
              <Link className="text-link" to={`/recipe/${favourite.slug}`}>
                {author.name.split(' ')[0]}'s favourite recipe: {favourite.title} →
              </Link>
            )}
          </div>
        </header>
      </div>

      <section className="section container" aria-labelledby="author-recipes-title">
        <div className="section-heading">
          <div className="section-heading__text">
            <p className="eyebrow">Recipes</p>
            <h2 id="author-recipes-title" className="section-heading__title">
              Published recipes ({authorRecipes.length})
            </h2>
          </div>
          <Link className="text-link" to="/recipes">
            All recipes →
          </Link>
        </div>
        {authorRecipes.length === 0 ? (
          <EmptyState title="No recipes yet" text="This contributor has not published a recipe in this issue." />
        ) : (
          <div className="recipe-grid">
            {authorRecipes.map((recipe, index) => (
              <RecipeCard key={recipe.slug} recipe={recipe} index={index} />
            ))}
          </div>
        )}
      </section>

      <section className="section container" aria-labelledby="author-articles-title">
        <div className="section-heading">
          <div className="section-heading__text">
            <p className="eyebrow">Writing</p>
            <h2 id="author-articles-title" className="section-heading__title">
              Articles ({authorArticles.length})
            </h2>
          </div>
          <Link className="text-link" to="/blog">
            The journal →
          </Link>
        </div>
        {authorArticles.length === 0 ? (
          <EmptyState title="No articles yet" text="This contributor has not written an article in this issue." />
        ) : (
          <div className="article-grid article-grid--three">
            {authorArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>

      <section className="section container" aria-labelledby="other-authors-title">
        <div className="section-heading">
          <div className="section-heading__text">
            <p className="eyebrow">The masthead</p>
            <h2 id="other-authors-title" className="section-heading__title">
              Other contributors
            </h2>
          </div>
          <Link className="text-link" to="/authors">
            All authors →
          </Link>
        </div>
        <ul className="author-strip">
          {others.map((item) => (
            <li key={item.id}>
              <Link to={`/authors/${item.slug}`}>
                <span className="author-strip__mark" aria-hidden="true">
                  {item.initials}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
