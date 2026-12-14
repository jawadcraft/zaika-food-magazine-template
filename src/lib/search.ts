import type { SearchHit } from '../types';
import { recipes } from '../data/recipes';
import { articles } from '../data/articles';
import { authors } from '../data/authors';
import { categories } from '../data/categories';

const includes = (haystack: string, needle: string) => haystack.toLowerCase().includes(needle);

interface Scored {
  hit: SearchHit;
  score: number;
}

/**
 * Client-side search across the local datasets. Title matches outrank
 * ingredient and tag matches so that the most useful result comes first.
 */
export function searchEverything(rawQuery: string, limit = 30): SearchHit[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];
  const scored: Scored[] = [];

  for (const recipe of recipes) {
    let score = 0;
    if (includes(recipe.title, query)) score += 60;
    if (includes(recipe.alternateTitle ?? '', query)) score += 35;
    if (includes(recipe.urduName ?? '', query)) score += 35;
    if (recipe.cuisine.toLowerCase() === query) score += 30;
    if ((recipe.region ?? '').toLowerCase() === query) score += 30;
    for (const tag of recipe.tags) if (includes(tag, query)) score += 14;
    for (const ingredient of recipe.ingredients.flatMap((group) => group.items)) {
      if (includes(ingredient.name, query)) score += 9;
    }
    if (includes(recipe.description, query)) score += 7;
    if (includes(recipe.cuisine, query)) score += 6;
    if (score > 0) {
      scored.push({
        score,
        hit: {
          type: 'recipe',
          title: recipe.title,
          href: `/recipe/${recipe.slug}`,
          snippet: `${recipe.cuisine}${recipe.region ? ` · ${recipe.region}` : ''} · ${recipe.prepMinutes + recipe.cookMinutes} min`,
          image: recipe.image,
        },
      });
    }
  }

  for (const article of articles) {
    let score = 0;
    if (includes(article.title, query)) score += 55;
    if (includes(article.dek, query)) score += 12;
    for (const tag of article.tags) if (includes(tag, query)) score += 12;
    const body = article.sections.flatMap((section) => section.paragraphs).join(' ');
    if (includes(body, query)) score += 5;
    if (score > 0) {
      scored.push({
        score,
        hit: {
          type: 'article',
          title: article.title,
          href: `/blog/${article.slug}`,
          snippet: article.category,
          image: article.image,
        },
      });
    }
  }

  for (const author of authors) {
    let score = 0;
    if (includes(author.name, query)) score += 45;
    if (includes(author.expertise, query)) score += 8;
    if (score > 0) {
      scored.push({
        score,
        hit: {
          type: 'author',
          title: author.name,
          href: `/authors/${author.slug}`,
          snippet: author.role,
          image: author.portrait,
        },
      });
    }
  }

  for (const category of categories) {
    let score = 0;
    if (includes(category.title, query)) score += 40;
    if (includes(category.description, query)) score += 4;
    if (score > 0) {
      scored.push({
        score,
        hit: {
          type: 'category',
          title: category.title,
          href:
            category.slug === 'pakistani-food'
              ? '/pakistani-food'
              : category.parentSlug
                ? `/pakistani-food/${category.slug}`
                : `/${category.slug}`,
          snippet: 'Category',
          image: category.image,
        },
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.hit);
}

export const trendingSearches = ['biryani', 'nihari', 'desserts', 'chai', 'quick meals', 'Ramadan'];
