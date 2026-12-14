import type {
  Difficulty,
  Ingredient,
  IngredientCategory,
  IngredientGroup,
  NutritionEstimate,
  Recipe,
  Step,
  Unit,
} from '../../types';
import { slugify } from '../../lib/format';

let sequence = 0;
const uid = (prefix: string) => {
  sequence += 1;
  return `${prefix}-${sequence}`;
};

export const ing = (
  name: string,
  quantity: number | null,
  unit: Unit,
  category: IngredientCategory,
  note?: string,
  urduName?: string,
): Ingredient => ({
  id: `${slugify(name)}-${uid('i')}`,
  name,
  quantity,
  unit,
  category,
  note,
  urduName,
});

export const group = (title: string, items: Ingredient[]): IngredientGroup => ({ title, items });

export const step = (title: string, detail: string, minutes?: number, tip?: string): Step => ({
  id: uid('s'),
  title,
  detail,
  minutes,
  tip,
});

export const nutrition = (
  calories: number,
  protein: number,
  carbs: number,
  fat: number,
  fiber: number,
): NutritionEstimate => ({
  calories,
  protein,
  carbs,
  fat,
  fiber,
  note: 'Illustrative estimate per serving, calculated from the ingredient quantities. It is not a laboratory analysis.',
});

type RequiredRecipeFields = Pick<
  Recipe,
  | 'slug'
  | 'title'
  | 'description'
  | 'introduction'
  | 'image'
  | 'authorId'
  | 'cuisine'
  | 'ingredients'
  | 'steps'
>;

export function defineRecipe(input: RequiredRecipeFields & Partial<Recipe>): Recipe {
  const {
    slug,
    title,
    description,
    introduction,
    image,
    authorId,
    cuisine,
    ingredients,
    steps,
    ...rest
  } = input;

  const defaults: Omit<Recipe, keyof RequiredRecipeFields> = {
    id: slug,
    alternateTitle: undefined,
    urduName: undefined,
    whyItWorks: undefined,
    flavorProfile: undefined,
    gallery: [image],
    region: undefined,
    categorySlugs: [],
    tags: [],
    prepMinutes: 20,
    cookMinutes: 30,
    servings: 4,
    difficulty: 'Medium' as Difficulty,
    tips: [],
    storage: 'Cool completely, cover and refrigerate for up to 3 days.',
    reheating: undefined,
    substitutions: [],
    commonMistakes: [],
    faqs: [],
    nutrition: nutrition(320, 14, 30, 16, 4),
    estimatedCost: 850,
    rating: { value: 4.6, count: 32 },
    publishedAt: '2026-01-12',
    updatedAt: '2026-02-02',
    seo: { title, description },
    featured: false,
    popular: false,
    editorsPick: false,
    quickMeal: false,
    budgetFriendly: false,
    healthy: false,
    vegetarian: false,
    dietary: [],
  };

  return {
    ...defaults,
    ...rest,
    slug,
    title,
    description,
    introduction,
    image,
    authorId,
    cuisine,
    ingredients,
    steps,
  } as Recipe;
}
