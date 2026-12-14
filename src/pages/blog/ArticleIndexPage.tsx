import type { ArticleCategory } from '../../types';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { ArticleGrid } from '../../components/editorial/ArticleCard';
import { articlesByCategory } from '../../data/articles';
import { getRecipesByCategory } from '../../data/recipes';
import { RecipeCard } from '../../components/recipes/RecipeCard';

interface ArticleIndexPageProps {
  category: ArticleCategory;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  path: string;
  recipeCategory?: string;
}

export function ArticleIndexPage({ category, title, eyebrow, description, image, path, recipeCategory }: ArticleIndexPageProps) {
  const articles = articlesByCategory(category);
  const suggested = recipeCategory ? getRecipesByCategory(recipeCategory).slice(0, 3) : [];

  return (
    <>
      <Seo title={title} description={description} path={path} image={image} />
      <PageHero eyebrow={eyebrow} title={title} description={description} image={image} imageAlt="" />
      <section className="section container" aria-labelledby="article-index-title">
        <div className="section-heading">
          <div className="section-heading__text">
            <p className="eyebrow">{category}</p>
            <h2 id="article-index-title" className="section-heading__title">
              {articles.length} piece{articles.length === 1 ? '' : 's'} in this section
            </h2>
          </div>
        </div>
        <ArticleGrid articles={articles} />
      </section>
      {suggested.length > 0 && (
        <section className="section container" aria-labelledby="article-recipes-title">
          <div className="section-heading">
            <div className="section-heading__text">
              <p className="eyebrow">Cook something while you read</p>
              <h2 id="article-recipes-title" className="section-heading__title">
                Recipes to go with this
              </h2>
            </div>
          </div>
          <div className="recipe-grid">
            {suggested.map((recipe, index) => (
              <RecipeCard key={recipe.slug} recipe={recipe} index={index} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
