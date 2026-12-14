export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

export const mealSlots = ['breakfast', 'lunch', 'dinner', 'snack'] as const;

/** A deliberately ordinary week: quick food on workdays, a project on Sunday. */
export const sampleMealPlan: Record<string, string> = {
  '0-breakfast': 'anda-paratha',
  '0-lunch': 'chickpea-salad',
  '0-dinner': 'daal-chawal',
  '1-breakfast': 'masala-omelette',
  '1-lunch': 'grilled-chicken-bowl',
  '1-dinner': 'chicken-karahi',
  '2-breakfast': 'overnight-oats',
  '2-lunch': 'turkish-lentil-soup',
  '2-dinner': 'aloo-gosht',
  '3-breakfast': 'anda-bhurji',
  '3-lunch': 'chana-masala',
  '3-dinner': 'spaghetti-aglio-e-olio',
  '4-breakfast': 'halwa-puri',
  '4-lunch': 'pakora',
  '4-dinner': 'chicken-pulao',
  '5-breakfast': 'buttermilk-pancakes',
  '5-lunch': 'dahi-bhalla',
  '5-dinner': 'chicken-biryani',
  '6-breakfast': 'masala-french-toast',
  '6-lunch': 'pakora',
  '6-dinner': 'beef-nihari',
};
