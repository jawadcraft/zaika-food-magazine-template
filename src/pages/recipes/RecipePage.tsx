import { Link, useParams } from 'react-router-dom';
import { Clock, Flame, Leaf, MapPin, Printer, Users, Wallet } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Rating } from '../../components/shared/Rating';
import { RecipeActions } from '../../components/recipes/RecipeActions';
import { IngredientChecklist } from '../../components/recipes/IngredientChecklist';
import { CookingTimer } from '../../components/recipes/CookingTimer';
import { UnitConverter } from '../../components/recipes/UnitConverter';
import { KitchenNote } from '../../components/recipes/KitchenNote';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { getRecipe, recipes } from '../../data/recipes';
import { getAuthor } from '../../data/authors';
import { formatDate, formatMinutes, formatPKR } from '../../lib/format';
import { recipeJsonLd } from '../../lib/seo';
import { NotFoundPage } from '../not-found/NotFoundPage';

export function RecipePage() {
  const { slug } = useParams();
  const recipe = slug ? getRecipe(slug) : undefined;

  if (!recipe) return <NotFoundPage />;

  const author = getAuthor(recipe.authorId);
  const total = recipe.prepMinutes + recipe.cookMinutes;
  const related = recipes
    .filter((item) => item.slug !== recipe.slug && item.categorySlugs.some((cat) => recipe.categorySlugs.includes(cat)))
    .slice(0, 3);
  const moreByAuthor = recipes.filter((item) => item.authorId === recipe.authorId && item.slug !== recipe.slug).slice(0, 2);
  const costPerServing = recipe.estimatedCost / recipe.servings;

  return (
    <article className="recipe-page">
      <Seo
        title={recipe.seo.title}
        description={recipe.seo.description}
        path={`/recipe/${recipe.slug}`}
        image={recipe.image}
        type="article"
        jsonLd={recipeJsonLd(recipe, author)}
      />

      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Recipes', to: '/recipes' },
            { label: recipe.cuisine, to: recipe.cuisine === 'Pakistani' ? '/pakistani-food' : '/recipes' },
            { label: recipe.title },
          ]}
        />

        <header className="recipe-header">
          <div className="recipe-header__text">
            <p className="eyebrow">
              {recipe.cuisine}
              {recipe.region ? ` · ${recipe.region}` : ''} · {recipe.difficulty}
            </p>
            <h1 className="recipe-header__title">{recipe.title}</h1>
            {(recipe.alternateTitle || recipe.urduName) && (
              <p className="recipe-header__alternate">
                {recipe.alternateTitle}
                {recipe.alternateTitle && recipe.urduName && <span aria-hidden="true"> · </span>}
                {recipe.urduName && (
                  <span lang="ur" dir="rtl">
                    {recipe.urduName}
                  </span>
                )}
              </p>
            )}
            <p className="recipe-header__intro">{recipe.introduction}</p>
            <div className="recipe-byline">
              {author && (
                <span>
                  By <Link to={`/authors/${author.slug}`}>{author.name}</Link>
                </span>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={recipe.publishedAt}>{formatDate(recipe.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <Rating value={recipe.rating.value} count={recipe.rating.count} />
            </div>
            <RecipeActions slug={recipe.slug} title={recipe.title} />
            <nav className="recipe-jump" aria-label="Jump to section">
              <a href="#recipe-card">Jump to recipe</a>
              <a href="#ingredients">Ingredients</a>
              <a href="#instructions">Instructions</a>
              <a href="#notes">Notes</a>
            </nav>
          </div>

          <figure className="recipe-header__media">
            <img src={recipe.image} alt={`${recipe.title}, served.`} />
            <figcaption>
              {recipe.cuisine} kitchen <span aria-hidden="true">·</span> ZA’IKA original photography
            </figcaption>
          </figure>
        </header>

        <dl className="recipe-facts">
          <div>
            <dt>
              <Clock size={14} aria-hidden="true" /> Prep
            </dt>
            <dd>{formatMinutes(recipe.prepMinutes)}</dd>
          </div>
          <div>
            <dt>
              <Flame size={14} aria-hidden="true" /> Cook
            </dt>
            <dd>{formatMinutes(recipe.cookMinutes)}</dd>
          </div>
          <div>
            <dt>Total</dt>
            <dd>{formatMinutes(total)}</dd>
          </div>
          <div>
            <dt>
              <Users size={14} aria-hidden="true" /> Serves
            </dt>
            <dd>{recipe.servings}</dd>
          </div>
          <div>
            <dt>
              <MapPin size={14} aria-hidden="true" /> Cuisine
            </dt>
            <dd>{recipe.cuisine}</dd>
          </div>
          <div>
            <dt>
              <Wallet size={14} aria-hidden="true" /> Est. cost
            </dt>
            <dd>{formatPKR(recipe.estimatedCost)}</dd>
          </div>
        </dl>
      </div>

      <div className="container recipe-layout">
        <div className="recipe-layout__main">
          <section className="recipe-overview" aria-labelledby="overview-title">
            <p className="eyebrow">Before you start</p>
            <h2 id="overview-title" className="section-title">
              Why this recipe works
            </h2>
            <p className="recipe-overview__lead">{recipe.whyItWorks ?? recipe.description}</p>
            {recipe.flavorProfile && (
              <p className="recipe-overview__flavour">
                <Leaf size={15} aria-hidden="true" /> <strong>Flavour profile:</strong> {recipe.flavorProfile}
              </p>
            )}
          </section>

          <IngredientChecklist recipe={recipe} />

          <section className="recipe-instructions" id="instructions" aria-labelledby="instructions-title">
            <div className="recipe-instructions__head">
              <div>
                <p className="eyebrow">The method</p>
                <h2 id="instructions-title" className="section-title">
                  Cooking instructions
                </h2>
              </div>
              <button type="button" className="text-button recipe-instructions__print" onClick={() => window.print()}>
                <Printer size={14} aria-hidden="true" /> Print
              </button>
            </div>
            <ol className="steps">
              {recipe.steps.map((step, index) => (
                <li key={step.id} className="step">
                  <span className="step__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="step__body">
                    <div className="step__title-row">
                      <h3>{step.title}</h3>
                      {step.minutes && <span className="step__time">{formatMinutes(step.minutes)}</span>}
                    </div>
                    <p>{step.detail}</p>
                    {step.tip && <p className="step__tip">Kitchen note: {step.tip}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="recipe-notes" id="notes" aria-labelledby="notes-title">
            <p className="eyebrow">After the pot</p>
            <h2 id="notes-title" className="section-title">
              Notes, storage & questions
            </h2>

            <div className="recipe-notes__grid">
              <div>
                <h3>Cook’s tips</h3>
                <ul>
                  {recipe.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Storage</h3>
                <p>{recipe.storage}</p>
                {recipe.reheating && (
                  <>
                    <h3>Reheating</h3>
                    <p>{recipe.reheating}</p>
                  </>
                )}
              </div>
            </div>

            {recipe.substitutions.length > 0 && (
              <div className="recipe-substitutions">
                <h3>Substitutions</h3>
                <dl>
                  {recipe.substitutions.map((sub) => (
                    <div key={`${sub.from}-${sub.to}`}>
                      <dt>
                        {sub.from} <span aria-hidden="true">→</span> {sub.to}
                      </dt>
                      <dd>{sub.note}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {recipe.commonMistakes && recipe.commonMistakes.length > 0 && (
              <div className="recipe-mistakes">
                <h3>Common mistakes</h3>
                <ul>
                  {recipe.commonMistakes.map((mistake) => (
                    <li key={mistake}>{mistake}</li>
                  ))}
                </ul>
              </div>
            )}

            {recipe.faqs && recipe.faqs.length > 0 && (
              <div className="recipe-faqs">
                <h3>Frequently asked questions</h3>
                {recipe.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </section>

          <KitchenNote recipeSlug={recipe.slug} />
        </div>

        <aside className="recipe-layout__aside" aria-label="Recipe summary and kitchen tools">
          <div className="recipe-summary" id="recipe-card">
            <p className="eyebrow">The recipe card</p>
            <h2>{recipe.title}</h2>
            <dl>
              <div>
                <dt>Prep</dt>
                <dd>{formatMinutes(recipe.prepMinutes)}</dd>
              </div>
              <div>
                <dt>Cook</dt>
                <dd>{formatMinutes(recipe.cookMinutes)}</dd>
              </div>
              <div>
                <dt>Total</dt>
                <dd>{formatMinutes(total)}</dd>
              </div>
              <div>
                <dt>Serves</dt>
                <dd>{recipe.servings}</dd>
              </div>
              <div>
                <dt>Difficulty</dt>
                <dd>{recipe.difficulty}</dd>
              </div>
              <div>
                <dt>Cuisine</dt>
                <dd>{recipe.cuisine}</dd>
              </div>
            </dl>

            <div className="recipe-summary__cost">
              <p className="eyebrow">Estimated cost</p>
              <p className="recipe-summary__price">{formatPKR(recipe.estimatedCost)}</p>
              <p className="recipe-summary__per">About {formatPKR(costPerServing)} per serving</p>
              <p className="recipe-summary__disclaimer">
                Illustrative demo estimate in Pakistani Rupees. Food prices vary by city, season, quality and retailer.
              </p>
            </div>

            <div className="recipe-summary__nutrition">
              <p className="eyebrow">Per serving, estimated</p>
              <ul>
                <li>
                  <strong>{recipe.nutrition.calories}</strong> kcal
                </li>
                <li>
                  <strong>{recipe.nutrition.protein} g</strong> protein
                </li>
                <li>
                  <strong>{recipe.nutrition.carbs} g</strong> carbs
                </li>
                <li>
                  <strong>{recipe.nutrition.fat} g</strong> fat
                </li>
                <li>
                  <strong>{recipe.nutrition.fiber} g</strong> fibre
                </li>
              </ul>
              <p className="recipe-summary__disclaimer">{recipe.nutrition.note}</p>
            </div>
          </div>

          <CookingTimer />
          <UnitConverter />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="recipe-related section container" aria-labelledby="related-title">
          <div className="section-heading">
            <div className="section-heading__text">
              <p className="eyebrow">Keep cooking</p>
              <h2 id="related-title" className="section-heading__title">
                Related recipes
              </h2>
            </div>
            <Link className="text-link" to="/recipes">
              All recipes →
            </Link>
          </div>
          <div className="recipe-grid">
            {related.map((item, index) => (
              <RecipeCard key={item.slug} recipe={item} index={index} />
            ))}
          </div>
        </section>
      )}

      {moreByAuthor.length > 0 && author && (
        <section className="recipe-author-more section container" aria-labelledby="author-more-title">
          <div className="section-heading">
            <div className="section-heading__text">
              <p className="eyebrow">From the same kitchen</p>
              <h2 id="author-more-title" className="section-heading__title">
                More from {author.name}
              </h2>
            </div>
            <Link className="text-link" to={`/authors/${author.slug}`}>
              Author profile →
            </Link>
          </div>
          <div className="recipe-grid recipe-grid--two">
            {moreByAuthor.map((item) => (
              <RecipeCard key={item.slug} recipe={item} variant="wide" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
