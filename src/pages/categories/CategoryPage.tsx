import { Link, useLocation, useParams } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { SectionHeading } from '../../components/shared/SectionHeading';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { ArticleCard } from '../../components/editorial/ArticleCard';
import { EmptyState } from '../../components/shared/EmptyState';
import { categories, getCategory } from '../../data/categories';
import { getRecipesByCategory } from '../../data/recipes';
import { latestArticles } from '../../data/articles';
import { NotFoundPage } from '../not-found/NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const fallbackSlug = pathname.replace(/^\//, '').split('/')[0];
  const category = getCategory(slug ?? fallbackSlug);

  if (!category) return <NotFoundPage />;

  const categoryRecipes = getRecipesByCategory(category.slug);
  const featured = categoryRecipes[0];
  const rest = categoryRecipes.slice(1);
  const related = categories
    .filter((item) => item.slug !== category.slug && (item.parentSlug === category.parentSlug || item.kind === category.kind))
    .slice(0, 4);
  const story = latestArticles.find(
    (article) => article.title.toLowerCase().includes(category.title.split(' ')[0].toLowerCase()),
  ) ?? latestArticles[0];
  const parent = category.parentSlug ? getCategory(category.parentSlug) : undefined;

  return (
    <>
      <Seo
        title={`${category.title} Recipes & Stories`}
        description={category.description}
        path={`${parent ? '/pakistani-food' : ''}/${category.slug}`}
        image={category.image}
      />
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            ...(parent ? [{ label: parent.title, to: '/pakistani-food' }] : []),
            { label: category.title },
          ]}
        />
      </div>
      <PageHero
        eyebrow={`${category.kind === 'region' ? 'Regional kitchen' : 'Category'} · ${categoryRecipes.length} recipes`}
        title={category.title}
        urdu={category.urdu}
        description={category.description}
        image={category.image}
        imageAlt={`${category.title} editorial photography`}
      />

      {categoryRecipes.length === 0 ? (
        <div className="container section">
          <EmptyState
            title="No recipes here yet"
            text="This part of the kitchen is still being stocked. Browse the full index in the meantime."
            action={{ label: 'All recipes', to: '/recipes' }}
          />
        </div>
      ) : (
        <>
          <section className="category-feature section container" aria-labelledby="category-feature-title">
            <SectionHeading eyebrow="Start here" title="The one to cook first" />
            <div className="category-feature__grid">
              {featured && <RecipeCard recipe={featured} variant="feature" />}
              <div className="category-feature__note">
                <p className="eyebrow">Editor’s note</p>
                <p>
                  {category.kind === 'region'
                    ? `Regional cooking is a set of habits, not a costume. ${category.description} The recipes below are written for a home kitchen, with notes on where they differ from restaurant versions.`
                    : `${category.description} Every recipe includes tested quantities, a scalable ingredient list and cost estimates in PKR.`}
                </p>
                <Link className="text-link" to="/our-kitchen">
                  How we test recipes →
                </Link>
              </div>
            </div>
          </section>

          {rest.length > 0 && (
            <section className="section container" aria-labelledby="category-more-title">
              <SectionHeading eyebrow="More from this section" title="Keep cooking" />
              <div className="recipe-grid">
                {rest.map((recipe, index) => (
                  <RecipeCard key={recipe.slug} recipe={recipe} index={index + 1} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {story && (
        <section className="section container" aria-labelledby="category-story-title">
          <SectionHeading eyebrow="From the magazine" title="The story behind the food" action={{ label: 'All stories', to: '/food-stories' }} />
          <div className="category-story">
            <ArticleCard article={story} variant="wide" />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="related-categories section container" aria-labelledby="related-categories-title">
          <SectionHeading eyebrow="Nearby" title="Related sections" />
          <ul className="related-categories__list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to={item.parentSlug ? `/pakistani-food/${item.slug}` : `/${item.slug}`}>
                  <span>{item.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
