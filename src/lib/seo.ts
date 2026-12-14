import type { Article, Author, Recipe } from '../types';
import { formatQuantity, isoDuration } from './format';

const origin = () => (typeof window === 'undefined' ? '' : window.location.origin);
const basePath = () => (typeof import.meta === 'undefined' ? '' : import.meta.env.BASE_URL.replace(/\/$/, ''));

/** Assets already carry BASE_URL (see lib/media.ts). */
const assetAbsolute = (path: string) => (path.startsWith('http') ? path : `${origin()}${path}`);

/** Application routes need the deployment base path prepended. */
const routeAbsolute = (path: string) => {
  if (path.startsWith('http')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${origin()}${basePath()}${clean}`;
};

export function recipeJsonLd(recipe: Recipe, author: Author | undefined): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    alternateName: recipe.alternateTitle,
    image: [assetAbsolute(recipe.image)],
    description: recipe.description,
    author: { '@type': 'Person', name: author?.name ?? 'ZA\'IKA Kitchen' },
    datePublished: recipe.publishedAt,
    dateModified: recipe.updatedAt,
    prepTime: isoDuration(recipe.prepMinutes),
    cookTime: isoDuration(recipe.cookMinutes),
    totalTime: isoDuration(recipe.prepMinutes + recipe.cookMinutes),
    recipeYield: `${recipe.servings} servings`,
    recipeIngredient: recipe.ingredients.flatMap((group) =>
      group.items.map((ingredient) =>
        [formatQuantity(ingredient.quantity, ingredient.unit), ingredient.name]
          .filter(Boolean)
          .join(' '),
      ),
    ),
    recipeInstructions: recipe.steps.map((step) => ({
      '@type': 'HowToStep',
      name: step.title,
      text: step.detail,
    })),
    nutrition: {
      '@type': 'NutritionInformation',
      calories: `${recipe.nutrition.calories} calories`,
      proteinContent: `${recipe.nutrition.protein} g`,
      carbohydrateContent: `${recipe.nutrition.carbs} g`,
      fatContent: `${recipe.nutrition.fat} g`,
      fiberContent: `${recipe.nutrition.fiber} g`,
    },
    recipeCuisine: recipe.cuisine,
    recipeCategory: recipe.categorySlugs[0] ?? 'Main course',
    keywords: recipe.tags.join(', '),
    url: routeAbsolute(`/recipe/${recipe.slug}`),
  };
}

export function articleJsonLd(article: Article, author: Author | undefined): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.dek,
    image: assetAbsolute(article.image),
    datePublished: article.publishedAt,
    author: { '@type': 'Person', name: author?.name ?? 'ZA\'IKA' },
    publisher: { '@type': 'Organization', name: 'ZA\'IKA' },
    mainEntityOfPage: routeAbsolute(`/blog/${article.slug}`),
  };
}

export function breadcrumbJsonLd(items: { label: string; to?: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.to ? { item: routeAbsolute(item.to) } : {}),
    })),
  };
}

export function organisationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ZA\'IKA',
    description: 'A premium Pakistani food and recipe magazine, also published as a free open-source website template.',
    url: routeAbsolute('/'),
    logo: routeAbsolute('/favicon.svg'),
    sameAs: ['https://github.com/jawadiftikhar-dev/zaika-food-magazine'],
    address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  };
}

/** Site-level entity with a search action, for Google sitelinks search box. */
export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ZA\'IKA — Pakistani Food Magazine & Free Website Template',
    url: routeAbsolute('/'),
    description:
      'A free open-source Pakistani food magazine website template built with React, TypeScript and Vite. Browse 67 recipes, 20 stories, a meal planner and a shopping list.',
    inLanguage: 'en-PK',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${routeAbsolute('/search')}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/** One JSON-LD graph for the home page. */
export function siteGraphJsonLd(): Record<string, unknown> {
  const organisation = { ...organisationJsonLd() };
  const website = { ...websiteJsonLd() };
  delete organisation['@context'];
  delete website['@context'];
  return {
    '@context': 'https://schema.org',
    '@graph': [organisation, website],
  };
}
