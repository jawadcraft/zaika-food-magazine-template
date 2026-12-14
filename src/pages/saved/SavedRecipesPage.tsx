import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { RecipeGrid } from '../../components/recipes/RecipeCard';
import { EmptyState } from '../../components/shared/EmptyState';
import { useAppStore } from '../../store/useAppStore';
import { getRecipesBySlugs } from '../../data/recipes';
import { NewsletterSignup } from '../../components/editorial/NewsletterSignup';

export function SavedRecipesPage() {
  const saved = useAppStore((state) => state.savedRecipes);
  const recipes = getRecipesBySlugs(saved);

  return (
    <>
      <Seo
        title="Saved Recipes"
        description="Your saved ZA’IKA recipes, kept locally in this browser."
        path="/saved"
      />
      <PageHero
        eyebrow="Your collection"
        title="Saved Recipes"
        description="Bookmarked recipes, stored in this browser. Nothing is uploaded to an account, because there is no account."
        tone="compact"
      />
      <div className="container section">
        {recipes.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            text="Use the bookmark button on any recipe card or recipe page, and it will appear here."
            action={{ label: 'Find something to cook', to: '/recipes' }}
          />
        ) : (
          <>
            <p className="saved-count">
              {recipes.length} saved recipe{recipes.length === 1 ? '' : 's'} · ordered by most recently saved
            </p>
            <RecipeGrid recipes={recipes} />
          </>
        )}
        <div className="saved-newsletter">
          <NewsletterSignup variant="panel" />
        </div>
      </div>
    </>
  );
}
