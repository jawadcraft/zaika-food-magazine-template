import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarRange, Plus, Printer, ShoppingBasket, Trash2, X } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { EmptyState } from '../../components/shared/EmptyState';
import { useAppStore } from '../../store/useAppStore';
import { recipes, getRecipe } from '../../data/recipes';
import { mealSlots, sampleMealPlan, weekDays } from '../../data/mealPlans';
import type { MealSlot, Recipe } from '../../types';
import { formatPKR } from '../../lib/format';

const slotLabels: Record<MealSlot, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack: 'Snacks',
};

export function MealPlannerPage() {
  const mealPlan = useAppStore((state) => state.mealPlan);
  const setMeal = useAppStore((state) => state.setMeal);
  const removeMeal = useAppStore((state) => state.removeMeal);
  const clearMealPlan = useAppStore((state) => state.clearMealPlan);
  const addRecipeToShoppingList = useAppStore((state) => state.addRecipeToShoppingList);
  const [editing, setEditing] = useState<string | null>(null);
  const [added, setAdded] = useState('');

  const plannedRecipes = useMemo(() => {
    const uniqueSlugs = [...new Set(Object.values(mealPlan))];
    return uniqueSlugs.map((slug) => getRecipe(slug)).filter((recipe): recipe is Recipe => Boolean(recipe));
  }, [mealPlan]);

  const plannedCount = Object.keys(mealPlan).length;
  const weeklyBudget = plannedRecipes.reduce((sum, recipe) => sum + recipe.estimatedCost, 0);

  const fillSampleWeek = () => {
    Object.entries(sampleMealPlan).forEach(([key, slug]) => {
      const [day, slot] = key.split('-');
      setMeal(Number(day), slot as MealSlot, slug);
    });
  };

  const generateShoppingList = () => {
    for (const recipe of plannedRecipes) {
      addRecipeToShoppingList(recipe.slug, recipe.title, recipe.ingredients.flatMap((group) => group.items), 1);
    }
    setAdded(`${plannedRecipes.length} recipe${plannedRecipes.length === 1 ? '' : 's'} added to your shopping list.`);
  };

  return (
    <>
      <Seo
        title="Weekly Meal Planner"
        description="Plan a week of Pakistani breakfasts, lunches, dinners and snacks, estimate the budget in PKR, and build a shopping list."
        path="/meal-planner"
      />
      <PageHero
        eyebrow="The kitchen tools"
        title="Meal Planner"
        urdu="کھانے کا منصوبہ"
        description="Seven days, four slots, one sensible shopping list. Your plan is saved in this browser."
        tone="compact"
      />

      <div className="container planner">
        <div className="planner__toolbar">
          <div className="planner__summary">
            <CalendarRange size={18} aria-hidden="true" />
            <p>
              <strong>{plannedCount}</strong> meals planned · <strong>{plannedRecipes.length}</strong> distinct recipes ·
              estimated budget <strong>{formatPKR(weeklyBudget)}</strong>
            </p>
          </div>
          <div className="planner__actions">
            <button type="button" className="button button--ghost" onClick={fillSampleWeek}>
              Fill a sample week
            </button>
            <button type="button" className="button button--ghost" onClick={() => window.print()}>
              <Printer size={15} aria-hidden="true" /> Print
            </button>
            {plannedCount > 0 && (
              <button type="button" className="text-button" onClick={clearMealPlan}>
                Clear plan
              </button>
            )}
          </div>
        </div>

        {plannedCount === 0 && (
          <div className="planner__start">
            <EmptyState
              title="The week is empty"
              text="Add a recipe to any slot, or fill a sample week to see how the planner works."
              action={{ label: 'Browse recipes', to: '/recipes' }}
            />
          </div>
        )}

        <div className="planner__week">
          {weekDays.map((day, dayIndex) => (
            <section className="planner-day" key={day} aria-labelledby={`planner-day-${dayIndex}`}>
              <header className="planner-day__head">
                <h2 id={`planner-day-${dayIndex}`}>
                  <span>{String(dayIndex + 1).padStart(2, '0')}</span>
                  {day}
                </h2>
                <span className="planner-day__count">
                  {mealSlots.filter((slot) => mealPlan[`${dayIndex}-${slot}`]).length}/{mealSlots.length}
                </span>
              </header>
              <div className="planner-day__slots">
                {mealSlots.map((slot) => {
                  const key = `${dayIndex}-${slot}`;
                  const recipe = mealPlan[key] ? getRecipe(mealPlan[key]) : undefined;
                  return (
                    <div className={`planner-slot ${recipe ? 'has-recipe' : ''}`} key={slot}>
                      <span className="planner-slot__label">{slotLabels[slot]}</span>
                      {recipe ? (
                        <div className="planner-slot__recipe">
                          <Link to={`/recipe/${recipe.slug}`} className="planner-slot__link">
                            <img src={recipe.image} alt="" loading="lazy" />
                            <span>{recipe.title}</span>
                          </Link>
                          <button
                            type="button"
                            className="icon-button"
                            onClick={() => removeMeal(dayIndex, slot)}
                            aria-label={`Remove ${recipe.title} from ${slot} on ${day}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : editing === key ? (
                        <select
                          autoFocus
                          className="planner-slot__select"
                          aria-label={`Choose a recipe for ${slot} on ${day}`}
                          defaultValue=""
                          onChange={(event) => {
                            if (!event.target.value) return;
                            setMeal(dayIndex, slot, event.target.value);
                            setEditing(null);
                          }}
                        >
                          <option value="" disabled>
                            Choose a recipe…
                          </option>
                          {[...new Set(recipes.map((item) => item.cuisine))].map((cuisine) => (
                            <optgroup key={cuisine} label={cuisine}>
                              {recipes
                                .filter((item) => item.cuisine === cuisine)
                                .map((item) => (
                                  <option key={item.slug} value={item.slug}>
                                    {item.title}
                                  </option>
                                ))}
                            </optgroup>
                          ))}
                        </select>
                      ) : (
                        <button type="button" className="planner-slot__add" onClick={() => setEditing(key)}>
                          <Plus size={13} aria-hidden="true" /> Add recipe
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="planner__footer">
          <div>
            <p className="eyebrow">Take it to the shop</p>
            <h2>Turn the plan into a list</h2>
            <p>
              We combine identical ingredients when the units match, so three recipes needing onions become one line.
              Quantities can be edited on the list.
            </p>
            <div className="planner__footer-actions">
              <button type="button" className="button button--solid" onClick={generateShoppingList} disabled={plannedRecipes.length === 0}>
                <ShoppingBasket size={16} aria-hidden="true" /> Generate shopping list
              </button>
              <Link className="text-link" to="/shopping-list">
                Open shopping list →
              </Link>
              {plannedRecipes.length > 0 && (
                <button type="button" className="text-button" onClick={clearMealPlan}>
                  <Trash2 size={14} aria-hidden="true" /> Clear all
                </button>
              )}
            </div>
            {added && (
              <p className="planner__added" role="status">
                {added}{' '}
                <Link to="/shopping-list" className="text-link">
                  View list →
                </Link>
              </p>
            )}
          </div>
          <div className="planner__budget">
            <p className="eyebrow">Estimated food budget</p>
            <p className="planner__budget-value">{formatPKR(weeklyBudget)}</p>
            <p>
              For {plannedRecipes.length} distinct recipes. Illustrative estimates in PKR based on the demo dataset, not
              current market prices.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
