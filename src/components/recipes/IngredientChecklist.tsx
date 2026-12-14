import { useMemo, useState, type FormEvent } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { Recipe } from '../../types';
import { formatQuantity } from '../../lib/format';
import { scaleQuantity, servingsLabel } from '../../lib/servings';
import { useAppStore } from '../../store/useAppStore';

const presets = [2, 4, 6, 8];

export function IngredientChecklist({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.servings);
  const [custom, setCustom] = useState('');
  const checkedIngredients = useAppStore((state) => state.checkedIngredients);
  const toggleIngredient = useAppStore((state) => state.toggleIngredient);
  const resetIngredients = useAppStore((state) => state.resetIngredients);

  const checked = checkedIngredients[recipe.slug] ?? [];
  const total = useMemo(
    () => recipe.ingredients.reduce((sum, group) => sum + group.items.length, 0),
    [recipe.ingredients],
  );
  const multiplier = servings / recipe.servings;

  const onCustom = (event: FormEvent) => {
    event.preventDefault();
    const value = Number(custom);
    if (Number.isFinite(value) && value >= 1 && value <= 50) {
      setServings(Math.round(value));
      setCustom('');
    }
  };

  return (
    <div className="ingredient-tool" id="ingredients">
      <div className="ingredient-tool__head">
        <div>
          <p className="eyebrow">The ingredients</p>
          <h2 className="section-title">What you need</h2>
        </div>
        <div className="ingredient-tool__progress" role="status" aria-live="polite">
          <span className="ingredient-tool__progress-number">
            {checked.length}/{total}
          </span>
          <span className="ingredient-tool__progress-label">collected</span>
          <span className="progress-track" aria-hidden="true">
            <span style={{ width: `${total ? (checked.length / total) * 100 : 0}%` }} />
          </span>
        </div>
      </div>

      <div className="serving-scaler">
        <div className="serving-scaler__label">
          <span className="eyebrow">Scale the recipe</span>
          <strong>{servingsLabel(servings)}</strong>
          {multiplier !== 1 && (
            <span className="serving-scaler__multiplier">× {multiplier.toFixed(2).replace(/\.?0+$/, '')} of the original</span>
          )}
        </div>
        <div className="serving-scaler__controls" role="group" aria-label="Choose servings">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`chip ${servings === preset ? 'is-active' : ''}`}
              aria-pressed={servings === preset}
              onClick={() => setServings(preset)}
            >
              {preset}
            </button>
          ))}
          <form onSubmit={onCustom} className="serving-scaler__custom">
            <label className="visually-hidden" htmlFor="custom-servings">
              Custom servings
            </label>
            <input
              id="custom-servings"
              type="number"
              min={1}
              max={50}
              inputMode="numeric"
              placeholder="Custom"
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
            />
            <button type="submit" className="button button--ghost">
              Set
            </button>
          </form>
        </div>
        <p className="serving-scaler__note">
          Quantities are scaled and rounded for household measures. Eggs and whole produce may round to halves.
        </p>
      </div>

      <div className="ingredient-tool__groups">
        {recipe.ingredients.map((group) => (
          <fieldset key={group.title} className="ingredient-group">
            <legend>{group.title}</legend>
            <ul>
              {group.items.map((ingredient) => {
                const isChecked = checked.includes(ingredient.id);
                const quantity = scaleQuantity(ingredient.quantity, ingredient.unit, recipe.servings, servings);
                return (
                  <li key={ingredient.id} className={isChecked ? 'is-checked' : ''}>
                    <label>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleIngredient(recipe.slug, ingredient.id)}
                      />
                      <span className="ingredient-checkbox" aria-hidden="true">
                        <Check size={12} />
                      </span>
                      <span className="ingredient-name">
                        {ingredient.name}
                        {ingredient.note && <em> · {ingredient.note}</em>}
                      </span>
                      <span className="ingredient-quantity">{formatQuantity(quantity, ingredient.unit)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>

      <div className="ingredient-tool__foot">
        <button type="button" className="text-button" onClick={() => resetIngredients(recipe.slug)}>
          <RotateCcw size={14} aria-hidden="true" /> Reset checklist
        </button>
        <p>Checked items are kept in this browser for next time.</p>
      </div>
    </div>
  );
}
