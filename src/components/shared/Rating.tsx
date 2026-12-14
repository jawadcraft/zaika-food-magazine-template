import { useState } from 'react';
import { Bookmark, BookmarkCheck, Star } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function Rating({ value, count, compact = false }: { value: number; count: number; compact?: boolean }) {
  return (
    <span className={`rating ${compact ? 'rating--compact' : ''}`} aria-label={`Rated ${value} out of 5 from ${count} reviews`}>
      <Star size={13} strokeWidth={1.75} aria-hidden="true" />
      <span className="rating__value">{value.toFixed(1)}</span>
      {!compact && <span className="rating__count">({count})</span>}
    </span>
  );
}

export function SaveButton({ slug, label = true }: { slug: string; label?: boolean }) {
  const saved = useAppStore((state) => state.savedRecipes).includes(slug);
  const toggle = useAppStore((state) => state.toggleSavedRecipe);
  const [pulse, setPulse] = useState(false);

  const onClick = () => {
    toggle(slug);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 320);
  };

  return (
    <button
      type="button"
      className={`save-button ${saved ? 'is-saved' : ''} ${pulse ? 'is-pulsing' : ''}`}
      onClick={onClick}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved recipes' : 'Save recipe'}
    >
      {saved ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
      {label && <span>{saved ? 'Saved' : 'Save'}</span>}
    </button>
  );
}
