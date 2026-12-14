import type { Recipe } from '../../types';
import { pakistaniRecipes } from './pakistani';
import { pakistaniRegionalRecipes } from './pakistani-regional';
import { pakistaniClassicRecipes } from './pakistani-classics';
import { breakfastRecipes } from './breakfast';
import { dessertRecipes } from './desserts';
import { bakingRecipes } from './baking';
import { healthyRecipes } from './healthy';
import { internationalRecipes } from './international';
import { drinkRecipes } from './drinks';

export const recipes: Recipe[] = [
  ...pakistaniRecipes,
  ...pakistaniRegionalRecipes,
  ...pakistaniClassicRecipes,
  ...breakfastRecipes,
  ...dessertRecipes,
  ...bakingRecipes,
  ...healthyRecipes,
  ...internationalRecipes,
  ...drinkRecipes,
];

export const getRecipe = (slug: string): Recipe | undefined => recipes.find((recipe) => recipe.slug === slug);

export const getRecipesBySlugs = (slugs: string[]): Recipe[] =>
  slugs.map((slug) => getRecipe(slug)).filter((recipe): recipe is Recipe => Boolean(recipe));

export const getRecipesByCategory = (categorySlug: string): Recipe[] =>
  recipes.filter((recipe) => recipe.categorySlugs.includes(categorySlug));

export const getRecipesByCuisine = (cuisine: string): Recipe[] =>
  recipes.filter((recipe) => recipe.cuisine === cuisine);

export const getRecipesByRegion = (region: string): Recipe[] =>
  recipes.filter((recipe) => recipe.region === region);

export const featuredRecipes = recipes.filter((recipe) => recipe.featured);
export const popularRecipes = recipes.filter((recipe) => recipe.popular);
export const editorPicks = recipes.filter((recipe) => recipe.editorsPick);
export const quickRecipes = recipes.filter((recipe) => recipe.quickMeal);
export const budgetRecipes = recipes.filter((recipe) => recipe.budgetFriendly);
export const healthyRecipesList = recipes.filter((recipe) => recipe.healthy);
export const vegetarianRecipes = recipes.filter((recipe) => recipe.vegetarian);

export const latestRecipes = [...recipes].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

export const totalTime = (recipe: Recipe): number => recipe.prepMinutes + recipe.cookMinutes;
