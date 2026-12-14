import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Ingredient, IngredientCategory, MealSlot, ShoppingItem, Unit } from '../types';
import { slugify } from '../lib/format';

export type Theme = 'light' | 'dark';

interface NewsletterState {
  subscribed: boolean;
  email: string;
  preferences: string[];
}

interface AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;

  savedRecipes: string[];
  toggleSavedRecipe: (slug: string) => void;
  isSaved: (slug: string) => boolean;

  checkedIngredients: Record<string, string[]>;
  toggleIngredient: (recipeSlug: string, ingredientId: string) => void;
  resetIngredients: (recipeSlug: string) => void;

  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  mealPlan: Record<string, string>;
  setMeal: (day: number, slot: MealSlot, recipeSlug: string) => void;
  removeMeal: (day: number, slot: MealSlot) => void;
  clearMealPlan: () => void;

  shoppingList: ShoppingItem[];
  addShoppingItem: (item: Omit<ShoppingItem, 'id' | 'purchased'>) => void;
  addRecipeToShoppingList: (
    _recipeSlug: string,
    recipeTitle: string,
    ingredients: Ingredient[],
    multiplier: number,
  ) => void;
  toggleShoppingItem: (id: string) => void;
  updateShoppingQuantity: (id: string, quantity: number | null) => void;
  removeShoppingItem: (id: string) => void;
  clearPurchased: () => void;
  clearShoppingList: () => void;

  newsletter: NewsletterState;
  subscribeNewsletter: (email: string, preferences: string[]) => void;
  updateNewsletterPreferences: (preferences: string[]) => void;
}

const mergeShoppingItem = (
  list: ShoppingItem[],
  name: string,
  quantity: number | null,
  unit: Unit,
  category: IngredientCategory,
  source?: string,
): ShoppingItem[] => {
  const existing = list.find(
    (item) => item.name.toLowerCase() === name.toLowerCase() && item.unit === unit && !item.purchased,
  );
  if (existing) {
    return list.map((item) =>
      item.id === existing.id
        ? {
            ...item,
            quantity:
              item.quantity === null || quantity === null ? null : item.quantity + quantity,
            source: source ?? item.source,
          }
        : item,
    );
  }
  return [
    ...list,
    {
      id: `${slugify(name)}-${unit}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      quantity,
      unit,
      category,
      purchased: false,
      source,
    },
  ];
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),

      savedRecipes: [],
      toggleSavedRecipe: (slug) =>
        set((state) => ({
          savedRecipes: state.savedRecipes.includes(slug)
            ? state.savedRecipes.filter((item) => item !== slug)
            : [slug, ...state.savedRecipes],
        })),
      isSaved: (slug) => get().savedRecipes.includes(slug),

      checkedIngredients: {},
      toggleIngredient: (recipeSlug, ingredientId) =>
        set((state) => {
          const checked = state.checkedIngredients[recipeSlug] ?? [];
          return {
            checkedIngredients: {
              ...state.checkedIngredients,
              [recipeSlug]: checked.includes(ingredientId)
                ? checked.filter((id) => id !== ingredientId)
                : [...checked, ingredientId],
            },
          };
        }),
      resetIngredients: (recipeSlug) =>
        set((state) => ({
          checkedIngredients: { ...state.checkedIngredients, [recipeSlug]: [] },
        })),

      recentSearches: [],
      addRecentSearch: (query) =>
        set((state) => ({
          recentSearches: [query, ...state.recentSearches.filter((item) => item !== query)].slice(0, 6),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),

      mealPlan: {},
      setMeal: (day, slot, recipeSlug) =>
        set((state) => ({ mealPlan: { ...state.mealPlan, [`${day}-${slot}`]: recipeSlug } })),
      removeMeal: (day, slot) =>
        set((state) => {
          const next = { ...state.mealPlan };
          delete next[`${day}-${slot}`];
          return { mealPlan: next };
        }),
      clearMealPlan: () => set({ mealPlan: {} }),

      shoppingList: [],
      addShoppingItem: (item) =>
        set((state) => ({
          shoppingList: mergeShoppingItem(
            state.shoppingList,
            item.name,
            item.quantity,
            item.unit,
            item.category,
            item.source,
          ),
        })),
      addRecipeToShoppingList: (_recipeSlug, recipeTitle, ingredients, multiplier) =>
        set((state) => {
          let list = state.shoppingList;
          for (const ingredient of ingredients) {
            const quantity =
              ingredient.quantity === null ? null : ingredient.quantity * multiplier;
            list = mergeShoppingItem(
              list,
              ingredient.name,
              quantity,
              ingredient.unit,
              ingredient.category,
              recipeTitle,
            );
          }
          return { shoppingList: list };
        }),
      toggleShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.map((item) =>
            item.id === id ? { ...item, purchased: !item.purchased } : item,
          ),
        })),
      updateShoppingQuantity: (id, quantity) =>
        set((state) => ({
          shoppingList: state.shoppingList.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
        })),
      removeShoppingItem: (id) =>
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => item.id !== id),
        })),
      clearPurchased: () =>
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => !item.purchased),
        })),
      clearShoppingList: () => set({ shoppingList: [] }),

      newsletter: { subscribed: false, email: '', preferences: [] },
      subscribeNewsletter: (email, preferences) =>
        set({ newsletter: { subscribed: true, email, preferences } }),
      updateNewsletterPreferences: (preferences) =>
        set((state) => ({ newsletter: { ...state.newsletter, preferences } })),
    }),
    {
      name: 'zaika-app',
      partialize: (state) => ({
        theme: state.theme,
        savedRecipes: state.savedRecipes,
        checkedIngredients: state.checkedIngredients,
        recentSearches: state.recentSearches,
        mealPlan: state.mealPlan,
        shoppingList: state.shoppingList,
        newsletter: state.newsletter,
      }),
    },
  ),
);
