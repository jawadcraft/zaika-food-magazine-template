import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';

export interface FilterState {
  query: string;
  category: string;
  cuisine: string;
  maxTime: string;
  difficulty: string;
  ingredient: string;
  sort: string;
}

export const emptyFilters: FilterState = {
  query: '',
  category: '',
  cuisine: '',
  maxTime: '',
  difficulty: '',
  ingredient: '',
  sort: 'featured',
};

interface RecipeFiltersProps {
  value: FilterState;
  onChange: (value: FilterState) => void;
  categories: { slug: string; title: string }[];
  cuisines: string[];
  resultCount: number;
  view: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
}

export function RecipeFilters({ value, onChange, categories, cuisines, resultCount, view, onViewChange }: RecipeFiltersProps) {
  const update = (patch: Partial<FilterState>) => onChange({ ...value, ...patch });
  const activeCount = [value.query, value.category, value.cuisine, value.maxTime, value.difficulty, value.ingredient].filter(
    Boolean,
  ).length;

  return (
    <section className="filters" aria-label="Filter recipes">
      <div className="filters__top">
        <div className="filters__search">
          <label className="visually-hidden" htmlFor="recipe-search">
            Search recipes
          </label>
          <input
            id="recipe-search"
            type="search"
            placeholder="Search recipes, ingredients, cuisines…"
            value={value.query}
            onChange={(event) => update({ query: event.target.value })}
          />
          {value.query && (
            <button type="button" className="icon-button" onClick={() => update({ query: '' })} aria-label="Clear search">
              <X size={15} />
            </button>
          )}
        </div>
        <div className="filters__view" role="group" aria-label="View">
          <button
            type="button"
            className={view === 'grid' ? 'is-active' : ''}
            aria-pressed={view === 'grid'}
            onClick={() => onViewChange('grid')}
          >
            <LayoutGrid size={16} aria-hidden="true" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            className={view === 'list' ? 'is-active' : ''}
            aria-pressed={view === 'list'}
            onClick={() => onViewChange('list')}
          >
            <List size={16} aria-hidden="true" />
            <span>List</span>
          </button>
        </div>
      </div>

      <div className="filters__row">
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-category">
            Category
          </label>
          <select id="filter-category" value={value.category} onChange={(event) => update({ category: event.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.title}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-cuisine">
            Cuisine
          </label>
          <select id="filter-cuisine" value={value.cuisine} onChange={(event) => update({ cuisine: event.target.value })}>
            <option value="">All cuisines</option>
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-time">
            Cooking time
          </label>
          <select id="filter-time" value={value.maxTime} onChange={(event) => update({ maxTime: event.target.value })}>
            <option value="">Any time</option>
            <option value="30">Under 30 min</option>
            <option value="45">Under 45 min</option>
            <option value="60">Under 1 hour</option>
            <option value="120">Under 2 hours</option>
          </select>
        </div>
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-difficulty">
            Difficulty
          </label>
          <select
            id="filter-difficulty"
            value={value.difficulty}
            onChange={(event) => update({ difficulty: event.target.value })}
          >
            <option value="">Any level</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-ingredient">
            Ingredient
          </label>
          <input
            id="filter-ingredient"
            type="text"
            placeholder="e.g. yogurt, besan"
            value={value.ingredient}
            onChange={(event) => update({ ingredient: event.target.value })}
          />
        </div>
        <div className="filters__field">
          <label className="field-label" htmlFor="filter-sort">
            Sort
          </label>
          <select id="filter-sort" value={value.sort} onChange={(event) => update({ sort: event.target.value })}>
            <option value="featured">Editor’s order</option>
            <option value="newest">Newest first</option>
            <option value="quickest">Quickest first</option>
            <option value="rating">Highest rated</option>
            <option value="cost-low">Lowest cost</option>
            <option value="cost-high">Highest cost</option>
          </select>
        </div>
      </div>

      <div className="filters__summary">
        <p>
          <SlidersHorizontal size={14} aria-hidden="true" /> {resultCount} {resultCount === 1 ? 'recipe' : 'recipes'}
          {activeCount > 0 ? ` · ${activeCount} filter${activeCount === 1 ? '' : 's'} active` : ''}
        </p>
        {activeCount > 0 && (
          <button type="button" className="text-button" onClick={() => onChange({ ...emptyFilters, sort: value.sort })}>
            Clear all filters
          </button>
        )}
      </div>
    </section>
  );
}
