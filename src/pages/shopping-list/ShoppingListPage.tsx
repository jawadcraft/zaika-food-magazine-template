import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus, Printer, Trash2 } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { EmptyState } from '../../components/shared/EmptyState';
import { useAppStore } from '../../store/useAppStore';
import type { IngredientCategory, Unit } from '../../types';
import { recipes } from '../../data/recipes';
import { formatPKR, formatQuantity } from '../../lib/format';

const categoryOrder: IngredientCategory[] = [
  'Vegetables',
  'Fruits',
  'Meat',
  'Dairy',
  'Grains',
  'Spices',
  'Pantry',
  'Other',
];

const units: Unit[] = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'piece', 'clove', 'bunch', 'can', 'pinch'];

export function ShoppingListPage() {
  const items = useAppStore((state) => state.shoppingList);
  const toggleItem = useAppStore((state) => state.toggleShoppingItem);
  const updateQuantity = useAppStore((state) => state.updateShoppingQuantity);
  const removeItem = useAppStore((state) => state.removeShoppingItem);
  const clearPurchased = useAppStore((state) => state.clearPurchased);
  const clearAll = useAppStore((state) => state.clearShoppingList);
  const addItem = useAppStore((state) => state.addShoppingItem);

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<Unit>('piece');
  const [category, setCategory] = useState<IngredientCategory>('Other');

  const purchasedCount = items.filter((item) => item.purchased).length;

  const grouped = useMemo(
    () =>
      categoryOrder
        .map((cat) => ({ category: cat, items: items.filter((item) => item.category === cat) }))
        .filter((group) => group.items.length > 0),
    [items],
  );

  const estimatedSourceCost = useMemo(() => {
    const sources = [...new Set(items.map((item) => item.source).filter(Boolean))] as string[];
    return sources.reduce((sum, title) => {
      const recipe = recipes.find((item) => item.title === title);
      return sum + (recipe?.estimatedCost ?? 0);
    }, 0);
  }, [items]);

  const onAdd = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    addItem({
      name: name.trim(),
      quantity: quantity ? Number(quantity) : null,
      unit,
      category,
    });
    setName('');
    setQuantity('');
  };

  return (
    <>
      <Seo
        title="Grocery Shopping List"
        description="A grocery list generated from your planned recipes, grouped by supermarket section, with editable quantities and PKR budget notes."
        path="/shopping-list"
      />
      <PageHero
        eyebrow="The kitchen tools"
        title="Shopping List"
        urdu="خریداری کی فہرست"
        description="Everything you need for the week, grouped the way a shop is laid out. Saved in this browser."
        tone="compact"
      />

      <div className="container shopping">
        <div className="shopping__toolbar">
          <p>
            <strong>{items.length}</strong> items · <strong>{purchasedCount}</strong> purchased
            {estimatedSourceCost > 0 && (
              <>
                {' '}
                · recipes behind this list: <strong>{formatPKR(estimatedSourceCost)}</strong>
              </>
            )}
          </p>
          <div className="shopping__actions">
            <button type="button" className="button button--ghost" onClick={() => window.print()}>
              <Printer size={15} aria-hidden="true" /> Print
            </button>
            {purchasedCount > 0 && (
              <button type="button" className="text-button" onClick={clearPurchased}>
                Clear purchased
              </button>
            )}
            {items.length > 0 && (
              <button type="button" className="text-button" onClick={clearAll}>
                <Trash2 size={14} aria-hidden="true" /> Clear list
              </button>
            )}
          </div>
        </div>

        <div className="shopping__progress" aria-hidden="true">
          <span style={{ width: `${items.length ? (purchasedCount / items.length) * 100 : 0}%` }} />
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="The basket is empty"
            text="Add recipes from the meal planner, or add an item below. Your list is stored locally."
            action={{ label: 'Plan a week of meals', to: '/meal-planner' }}
          />
        ) : (
          <div className="shopping__groups">
            {grouped.map((group) => (
              <section key={group.category} className="shopping-group" aria-labelledby={`shop-${group.category}`}>
                <h2 id={`shop-${group.category}`}>
                  {group.category} <span>{group.items.length}</span>
                </h2>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id} className={item.purchased ? 'is-purchased' : ''}>
                      <label className="shopping-item__check">
                        <input type="checkbox" checked={item.purchased} onChange={() => toggleItem(item.id)} />
                        <span aria-hidden="true">
                          <Check size={11} />
                        </span>
                        <span className="visually-hidden">Mark {item.name} as purchased</span>
                      </label>
                      <span className="shopping-item__name">
                        {item.name}
                        {item.source && <small> · {item.source}</small>}
                      </span>
                      <span className="shopping-item__qty">
                        <label className="visually-hidden" htmlFor={`qty-${item.id}`}>
                          Quantity for {item.name}
                        </label>
                        <input
                          id={`qty-${item.id}`}
                          type="number"
                          min={0}
                          step="any"
                          value={item.quantity ?? ''}
                          placeholder="—"
                          onChange={(event) =>
                            updateQuantity(item.id, event.target.value === '' ? null : Number(event.target.value))
                          }
                        />
                        <span>{item.unit === 'piece' ? 'pcs' : item.unit}</span>
                      </span>
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <form className="shopping-add" onSubmit={onAdd}>
          <p className="eyebrow">Add your own</p>
          <h2 className="section-title">Something not on the list?</h2>
          <div className="shopping-add__row">
            <div className="field">
              <label className="field-label" htmlFor="shop-name">
                Item
              </label>
              <input id="shop-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. lemons" required />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="shop-qty">
                Quantity
              </label>
              <input id="shop-qty" type="number" min={0} step="any" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="shop-unit">
                Unit
              </label>
              <select id="shop-unit" value={unit} onChange={(event) => setUnit(event.target.value as Unit)}>
                {units.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="shop-category">
                Section
              </label>
              <select
                id="shop-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as IngredientCategory)}
              >
                {categoryOrder.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="button button--solid shopping-add__button">
              <Plus size={15} aria-hidden="true" /> Add item
            </button>
          </div>
        </form>

        <p className="shopping__note">
          Recipe costs are clearly labelled illustrative estimates in PKR. This list does not invent per-item grocery
          prices; ask your local shop for the real ones. Duplicate ingredients are combined only when the units match.
          {items.length > 0 && (
            <>
              {' '}
              Example: {formatQuantity(items[0].quantity, items[0].unit)} of {items[0].name}.
            </>
          )}
        </p>
        {items.length > 0 && (
          <p className="shopping__links">
            <Link className="text-link" to="/meal-planner">
              Back to the meal planner →
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
