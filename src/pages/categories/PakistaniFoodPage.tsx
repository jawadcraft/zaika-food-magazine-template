import { Link } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { SectionHeading } from '../../components/shared/SectionHeading';
import { Divider } from '../../components/shared/Divider';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { ArticleCard } from '../../components/editorial/ArticleCard';
import { categories, regionCategories } from '../../data/categories';
import { collections } from '../../data/collections';
import type { Collection } from '../../types';
import { getRecipesByCategory, getRecipe } from '../../data/recipes';
import { latestArticles } from '../../data/articles';
import { images } from '../../lib/media';

export function CollectionStrip({ collections: items }: { collections: Collection[] }) {
  return (
    <section className="collection-strip container" aria-labelledby="collection-strip-title">
      <div className="collection-strip__head">
        <h2 id="collection-strip-title" className="eyebrow">
          Collections in this issue
        </h2>
        <Link className="text-link" to="/recipes/seasonal">
          All collections →
        </Link>
      </div>
      <div className="collection-strip__scroll">
        {items.map((collection) => (
          <Link key={collection.slug} to="/recipes/seasonal" className="collection-strip__item">
            <img src={collection.image} alt="" loading="lazy" />
            <span>
              <strong>{collection.title}</strong>
              <small>
                {collection.season ?? 'Collection'} · {collection.recipeSlugs.length} recipes
              </small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const pakistaniCategories = ['biryani', 'curries', 'bbq', 'street-food', 'traditional-desserts'];

export function PakistaniFoodPage() {
  const heroRecipes = ['chicken-biryani', 'beef-nihari', 'chapli-kebab', 'sarson-ka-saag']
    .map((slug) => getRecipe(slug))
    .filter((recipe): recipe is NonNullable<typeof recipe> => Boolean(recipe));

  return (
    <>
      <Seo
        title="Pakistani Food · Recipes, Regions & Traditions"
        description="Explore Pakistani food by region: Punjabi, Sindhi, Balochi, Pashtun and Kashmiri cooking, with biryani, curries, BBQ, street food and desserts."
        path="/pakistani-food"
        image={images.categoryPakistaniFood}
      />
      <PageHero
        eyebrow="The heart of the magazine"
        title="Pakistani Food"
        urdu="پاکستانی کھانا"
        description="One country, many kitchens. The wheat plains of Punjab, the rice and fish of Sindh, the fire of Balochistan, the grills of Khyber Pakhtunkhwa and the cold valleys of Kashmir."
        image={images.categoryPakistaniFood}
        imageAlt="A copper platter of chicken biryani with saffron rice."
      >
        <div className="page-hero__links">
          <Link className="text-link" to="/recipes">
            Browse all recipes →
          </Link>
          <Link className="text-link" to="/food-culture">
            Read the food culture →
          </Link>
        </div>
      </PageHero>

      <section className="region-index section container" aria-labelledby="region-index-title">
        <SectionHeading
          eyebrow="Regional kitchens"
          title="Five traditions, one table"
          description="Regional cooking in Pakistan is not a menu of variations on one cuisine. These are distinct foodways shaped by landscape, climate and history."
        />
        <ol className="region-index__list">
          {regionCategories.map((region, index) => (
            <li key={region.slug}>
              <Link to={`/pakistani-food/${region.slug}`}>
                <span className="region-index__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="region-index__title">{region.title.replace(' Cuisine', '')}</span>
                {region.urdu && (
                  <span className="region-index__urdu" lang="ur" dir="rtl">
                    {region.urdu}
                  </span>
                )}
                <span className="region-index__description">{region.description}</span>
                <span className="region-index__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <Divider label="From the region kitchens" />

      <section className="section container" aria-labelledby="pakistani-featured-title">
        <SectionHeading
          eyebrow="Cook these"
          title="The classics, properly"
          action={{ label: 'All Pakistani recipes', to: '/recipes/seasonal' }}
        />
        <div className="featured-recipes-grid">
          {heroRecipes.map((recipe, index) => (
            <RecipeCard key={recipe.slug} recipe={recipe} variant={index === 0 ? 'feature' : 'default'} index={index} />
          ))}
        </div>
      </section>

      <section className="pakistani-categories section" aria-labelledby="pakistani-categories-title">
        <div className="container">
          <SectionHeading eyebrow="By dish" title="Follow the craving" />
          <div className="pakistani-categories__grid">
            {pakistaniCategories.map((slug) => {
              const category = categories.find((item) => item.slug === slug);
              if (!category) return null;
              return (
                <Link key={slug} to={`/pakistani-food/${slug}`} className="category-tile">
                  <img src={category.image} alt="" loading="lazy" />
                  <span className="category-tile__body">
                    <span className="category-tile__urdu" lang="ur" dir="rtl">
                      {category.urdu}
                    </span>
                    <strong>{category.title}</strong>
                    <span>{getRecipesByCategory(slug).length} recipes</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="pakistani-stories-title">
        <SectionHeading
          eyebrow="The stories"
          title="Where the food comes from"
          action={{ label: 'All food stories', to: '/food-stories' }}
        />
        <div className="article-grid article-grid--three">
          {latestArticles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <div className="container">
        <CollectionStrip collections={collections.slice(0, 5)} />
      </div>
    </>
  );
}
