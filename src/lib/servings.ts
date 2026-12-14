import type { Ingredient } from '../types';

/**
 * Scales an ingredient quantity from the recipe’s base servings.
 * Rounding stays kitchen-friendly: grams round to 5g, millilitres to 5ml,
 * spoons to the nearest quarter, and whole produce to the nearest half.
 */
export function scaleQuantity(
  quantity: number | null,
  unit: Ingredient['unit'],
  baseServings: number,
  targetServings: number,
): number | null {
  if (quantity === null) return null;
  if (baseServings <= 0 || targetServings <= 0) return quantity;
  const scaled = quantity * (targetServings / baseServings);

  switch (unit) {
    case 'g':
    case 'ml':
      if (scaled < 10) return Math.round(scaled * 2) / 2;
      return Math.round(scaled / 5) * 5;
    case 'kg':
    case 'l':
      return Math.round(scaled * 100) / 100;
    case 'tsp':
    case 'tbsp':
      return Math.round(scaled * 4) / 4;
    case 'cup':
      return Math.round(scaled * 8) / 8;
    case 'piece':
    case 'clove':
    case 'bunch':
    case 'can':
      return Math.max(0.5, Math.round(scaled * 2) / 2);
    case 'inch':
    case 'pinch':
      return Math.round(scaled * 2) / 2;
    default:
      return Math.round(scaled * 10) / 10;
  }
}

export function servingsLabel(servings: number): string {
  return `${servings} ${servings === 1 ? 'serving' : 'servings'}`;
}
