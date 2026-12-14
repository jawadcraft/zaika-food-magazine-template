export type Difficulty = 'Easy' | 'Medium' | 'Advanced';

export type IngredientCategory =
  | 'Vegetables'
  | 'Fruits'
  | 'Meat'
  | 'Dairy'
  | 'Grains'
  | 'Spices'
  | 'Pantry'
  | 'Other';

export type Unit =
  | 'g'
  | 'kg'
  | 'ml'
  | 'l'
  | 'tsp'
  | 'tbsp'
  | 'cup'
  | 'piece'
  | 'clove'
  | 'inch'
  | 'pinch'
  | 'bunch'
  | 'can'
  | 'to taste';

export interface Ingredient {
  id: string;
  name: string;
  urduName?: string;
  quantity: number | null;
  unit: Unit;
  category: IngredientCategory;
  note?: string;
}

export interface IngredientGroup {
  title: string;
  items: Ingredient[];
}

export interface Step {
  id: string;
  title: string;
  detail: string;
  tip?: string;
  minutes?: number;
}

export interface NutritionEstimate {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  note: string;
}

export interface Rating {
  value: number;
  count: number;
}

export interface SeoFields {
  title: string;
  description: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  alternateTitle?: string;
  urduName?: string;
  description: string;
  introduction: string;
  whyItWorks?: string;
  flavorProfile?: string;
  image: string;
  gallery: string[];
  authorId: string;
  cuisine: string;
  region?: string;
  categorySlugs: string[];
  tags: string[];
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: Difficulty;
  ingredients: IngredientGroup[];
  steps: Step[];
  tips: string[];
  storage: string;
  reheating?: string;
  substitutions: { from: string; to: string; note: string }[];
  commonMistakes?: string[];
  faqs?: { question: string; answer: string }[];
  nutrition: NutritionEstimate;
  estimatedCost: number;
  rating: Rating;
  publishedAt: string;
  updatedAt: string;
  seo: SeoFields;
  featured: boolean;
  popular: boolean;
  editorsPick: boolean;
  quickMeal: boolean;
  budgetFriendly: boolean;
  healthy: boolean;
  vegetarian: boolean;
  dietary: string[];
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  expertise: string;
  cuisines: string[];
  initials: string;
  portrait?: string;
  favouriteRecipeSlug: string;
  location: string;
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  list?: string[];
}

export type ArticleCategory =
  | 'Food Stories'
  | 'Cooking Tips'
  | 'Ingredient Guides'
  | 'Kitchen Guides'
  | 'Food Culture';

export interface Article {
  id: string;
  slug: string;
  title: string;
  dek: string;
  category: ArticleCategory;
  authorId: string;
  publishedAt: string;
  readMinutes: number;
  image: string;
  sections: ArticleSection[];
  tags: string[];
  seo: SeoFields;
}

export interface Category {
  slug: string;
  title: string;
  urdu?: string;
  description: string;
  image: string;
  kind: 'cuisine' | 'region' | 'category' | 'collection' | 'meal';
  parentSlug?: string;
  index?: number;
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  image: string;
  recipeSlugs: string[];
  season?: string;
}

export type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number | null;
  unit: Unit;
  category: IngredientCategory;
  purchased: boolean;
  source?: string;
}

export interface SearchHit {
  type: 'recipe' | 'article' | 'author' | 'category';
  title: string;
  href: string;
  snippet: string;
  image?: string;
}
