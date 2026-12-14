import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { RecipeFilters, emptyFilters, type FilterState } from '../../components/recipes/RecipeFilters';
import { EmptyState } from '../../components/shared/EmptyState';
import { CollectionStrip } from '../categories/PakistaniFoodPage';
import {
  budgetRecipes,
  editorPicks,
  healthyRecipesList,
  latestRecipes,
  popularRecipes,
  quickRecipes,
  recipes,
  vegetarianRecipes,
} from '../../data/recipes';
import { categories } from '../../data/categories';
import { collections } from '../../data/collections';
import type { Recipe } from '../../types';

const modes: Record<
  string,
  { title: string; eyebrow: string; description: string; source: Recipe[] }
> = {
  '/recipes': {
    title: 'The Recipe Index',
    eyebrow: 'Everything we have cooked',
    description:
      'Every recipe in the ZA\'IKA kitchen, from weeknight dal to a four-hour nihari. Filter by region, time, difficulty or what is already in your fridge.',
    source: recipes,
  },
  '/recipes/popular': {
    title: 'Popular Recipes',
    eyebrow: 'The ones you keep coming back to',
    description: 'The most-saved recipes in the ZA\'IKA kitchen, ranked by the seeded demo data.',
    source: popularRecipes,
  },
  '/recipes/latest': {
    title: 'Latest Recipes',
    eyebrow: 'Fresh from the kitchen',
    description: 'Newest first. Recently tested dishes, seasonal notes and the odd experiment.',
    source: latestRecipes,
  },
  '/recipes/editors-picks': {
    title: "Editor’s Picks",
    eyebrow: 'The edit',
    description: 'The recipes our editors would cook first, and the ones they argue about.',
    source: editorPicks,
  },
  '/recipes/quick-meals': {
    title: 'Quick Meals',
    eyebrow: 'For the middle of the week',
    description: 'Dinner in under an hour, with the fastest options first.',
    source: quickRecipes,
  },
  '/recipes/budget-friendly': {
    title: 'Budget-Friendly Recipes',
    eyebrow: 'Generous cooking, careful spending',
    description:
      'Filling meals where cost is part of the design. Costs are illustrative demo estimates, not market prices.',
    source: budgetRecipes,
  },
  '/recipes/healthy': {
    title: 'Healthy Recipes',
    eyebrow: 'Balanced, not joyless',
    description:
      'Vegetable-forward meals and lighter takes on Pakistani classics. Nutrition figures are illustrative estimates.',
    source: healthyRecipesList,
  },
  '/recipes/vegetarian': {
    title: 'Vegetarian Recipes',
    eyebrow: 'Meatless, and substantial',
    description: 'Vegetable, lentil and dairy dishes that carry a meal on their own.',
    source: vegetarianRecipes,
  },
  '/recipes/seasonal': {
    title: 'Seasonal Collections',
    eyebrow: 'Cook the year',
    description:
      'Ramadan, Eid, winter comfort, summer cooking and wedding season: recipe indexes grouped by the moment.',
    source: recipes,
  },
};

export function RecipesPage() {
  const location = useLocation();
  const mode = modes[location.pathname] ?? modes['/recipes'];
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [visible, setVisible] = useState(12);

  useEffect(() => {
    setFilters(emptyFilters);
    setVisible(12);
  }, [location.pathname]);

  useEffect(() => {
    setVisible(12);
  }, [filters]);

  const cuisines = useMemo(() => [...new Set(recipes.map((recipe) => recipe.cuisine))].sort(), []);

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    const ingredient = filters.ingredient.trim().toLowerCase();
    const maxTime = filters.maxTime ? Number(filters.maxTime) : null;
    let list = mode.source.filter((recipe) => {
      if (query) {
        const haystack = [
          recipe.title,
          recipe.description,
          recipe.cuisine,
          recipe.region ?? '',
          ...recipe.tags,
          ...recipe.ingredients.flatMap((group) => group.items.map((item) => item.name)),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.category && !recipe.categorySlugs.includes(filters.category)) return false;
      if (filters.cuisine && recipe.cuisine !== filters.cuisine) return false;
      if (maxTime && recipe.prepMinutes + recipe.cookMinutes > maxTime) return false;
      if (filters.difficulty && recipe.difficulty !== filters.difficulty) return false;
      if (ingredient && !recipe.ingredients.flatMap((group) => group.items).some((item) => item.name.toLowerCase().includes(ingredient)))
        return false;
      return true;
    });

    switch (filters.sort) {
      case 'newest':
        list = [...list].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
        break;
      case 'quickest':
        list = [...list].sort((a, b) => a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes));
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating.value - a.rating.value);
        break;
      case 'cost-low':
        list = [...list].sort((a, b) => a.estimatedCost - b.estimatedCost);
        break;
      case 'cost-high':
        list = [...list].sort((a, b) => b.estimatedCost - a.estimatedCost);
        break;
      default:
        break;
    }
    return list;
  }, [mode.source, filters]);

  return (
    <>
      <Seo
        title={`${mode.title} · ZA’IKA`}
        description={mode.description}
        path={location.pathname}
        image="/assets/images/pakistani-food/chicken-biryani-editorial.webp"
      />
      <PageHero
        eyebrow={`${mode.eyebrow} · ${mode.source.length} recipes`}
        title={mode.title}
        description={mode.description}
        tone="compact"
      />

      {location.pathname === '/recipes/seasonal' && <CollectionStrip collections={collections} />}

      <div className="container recipe-index">
        <RecipeFilters
          value={filters}
          onChange={setFilters}
          categories={categories.map((category) => ({ slug: category.slug, title: category.title }))}
          cuisines={cuisines}
          resultCount={filtered.length}
          view={view}
          onViewChange={setView}
        />

        {filtered.length === 0 ? (
          <EmptyState
            title="Nothing matches those filters"
            text="Try removing the ingredient filter, widening the cooking time, or searching for a region such as Sindh."
            action={{ label: 'Browse all recipes', to: '/recipes' }}
          />
        ) : (
          <div className={view === 'grid' ? 'recipe-grid' : 'recipe-grid recipe-grid--list'}>
            {filtered.slice(0, visible).map((recipe, index) => (
              <RecipeCard key={recipe.slug} recipe={recipe} index={index} variant={view === 'list' ? 'list' : 'default'} />
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="recipe-index__more">
            <button type="button" className="button button--outline" onClick={() => setVisible((count) => count + 12)}>
              Load more recipes ({filtered.length - visible} remaining)
            </button>
          </div>
        )}
      </div>
    </>
  );
}
