import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import type { Recipe } from '../../types';
import { formatMinutes } from '../../lib/format';
import { Rating, SaveButton } from '../shared/Rating';

interface RecipeCardProps {
  recipe: Recipe;
  variant?: 'default' | 'feature' | 'wide' | 'list' | 'compact';
  index?: number;
}

export function RecipeCard({ recipe, variant = 'default', index }: RecipeCardProps) {
  const total = recipe.prepMinutes + recipe.cookMinutes;
  const number = typeof index === 'number' ? String(index + 1).padStart(3, '0') : undefined;

  return (
    <article className={`recipe-card recipe-card--${variant}`}>
      <Link className="recipe-card__media" to={`/recipe/${recipe.slug}`} aria-label={`Read ${recipe.title}`}>
        <img
          src={recipe.image}
          alt={`${recipe.title}${recipe.cuisine ? `, ${recipe.cuisine} dish` : ''}`}
          loading="lazy"
          decoding="async"
        />
        {number && <span className="recipe-card__index">№ {number}</span>}
        <span className="recipe-card__difficulty">{recipe.difficulty}</span>
      </Link>
      <div className="recipe-card__body">
        <p className="recipe-card__meta">
          <span>{recipe.cuisine}</span>
          {recipe.region && <span>{recipe.region}</span>}
          <span className="recipe-card__time">
            <Clock size={12} aria-hidden="true" /> {formatMinutes(total)}
          </span>
        </p>
        <h3 className="recipe-card__title">
          <Link to={`/recipe/${recipe.slug}`}>{recipe.title}</Link>
        </h3>
        <p className="recipe-card__description">{recipe.description}</p>
        <div className="recipe-card__footer">
          <Rating value={recipe.rating.value} count={recipe.rating.count} compact={variant === 'compact'} />
          <SaveButton slug={recipe.slug} label={variant !== 'compact'} />
        </div>
      </div>
    </article>
  );
}

export function RecipeGrid({
  recipes,
  variant = 'default',
  numbered = false,
}: {
  recipes: Recipe[];
  variant?: RecipeCardProps['variant'];
  numbered?: boolean;
}) {
  return (
    <div className={`recipe-grid recipe-grid--${variant}`}>
      {recipes.map((recipe, index) => (
        <RecipeCard
          key={recipe.slug}
          recipe={recipe}
          variant={variant}
          index={numbered ? index : undefined}
        />
      ))}
    </div>
  );
}
