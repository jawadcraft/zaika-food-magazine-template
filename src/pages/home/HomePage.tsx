import { useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { RecipeCard } from '../../components/recipes/RecipeCard';
import { QuickSignup } from '../../components/editorial/QuickSignup';
import { getRecipe, getRecipesByCategory, popularRecipes, recipes } from '../../data/recipes';
import { categories, regionCategories } from '../../data/categories';
import { collections } from '../../data/collections';
import { latestArticles } from '../../data/articles';
import { authors } from '../../data/authors';
import { glossary } from '../../data/ingredients';
import { siteGraphJsonLd } from '../../lib/seo';
import { formatMinutes } from '../../lib/format';
import { images } from '../../lib/media';

const homeCategories = ['pakistani-food', 'breakfast', 'lunch-dinner', 'desserts', 'baking', 'healthy-food', 'drinks', 'street-food']
  .map((slug) => categories.find((category) => category.slug === slug))
  .filter((category): category is NonNullable<typeof category> => Boolean(category));

const editSlugs = ['chicken-biryani', 'sarson-ka-saag', 'gulab-jamun', 'seekh-kebab'];

const clockSets = [
  {
    id: 'under-30',
    label: '≤ 30 min',
    note: 'For when dinner has to happen now.',
    slugs: ['baked-fish-tikka', 'spaghetti-aglio-e-olio', 'gochujang-chicken', 'chickpea-salad'],
  },
  {
    id: '30-60',
    label: '30–60 min',
    note: 'The weeknight sweet spot.',
    slugs: ['chicken-karahi', 'daal-chawal', 'palak-dal', 'chana-masala'],
  },
  {
    id: '1-2h',
    label: '1–2 hours',
    note: 'Worth staying in for.',
    slugs: ['aloo-gosht', 'kashmiri-rogan-josh', 'kabuli-pulao', 'saag-gosht'],
  },
  {
    id: 'slow',
    label: 'Slow',
    note: 'For a day when the pot can sit.',
    slugs: ['beef-nihari', 'haleem', 'mutton-paya', 'balochi-dumpukht'],
  },
];

const spiceIds = ['zeera', 'kasuri-methi', 'amchoor', 'garam-masala', 'haldi', 'lal-mirch'];
const spiceNotes: Record<string, string> = {
  zeera: 'The warm start of a tarka.',
  'kasuri-methi': 'Bitter, green, crushed between the palms.',
  amchoor: 'Sour without the wetness of lemon.',
  'garam-masala': 'The last thing in, not the first.',
  haldi: 'Colour, earth and patience.',
  'lal-mirch': 'Heat and colour, and never one without the other.',
};
const spiceTone = ['saffron', 'plum', 'pistachio', 'clay', 'cream', 'outline'];

const cities = ['Lahore', 'Karachi', 'Islamabad', 'Multan', 'Peshawar', 'Hyderabad', 'Quetta'];

export function HomePage() {
  const [activeRegion, setActiveRegion] = useState(0);
  const [activeClock, setActiveClock] = useState(clockSets[0].id);

  const region = regionCategories[activeRegion] ?? regionCategories[0];
  const regionRecipes = getRecipesByCategory(region.slug);
  const regionStory = latestArticles[activeRegion % latestArticles.length];

  const clock = clockSets.find((item) => item.id === activeClock) ?? clockSets[0];
  const clockRecipes = clock.slugs
    .map((slug) => getRecipe(slug))
    .filter((recipe): recipe is NonNullable<typeof recipe> => Boolean(recipe));

  const editRecipes = editSlugs
    .map((slug) => getRecipe(slug))
    .filter((recipe): recipe is NonNullable<typeof recipe> => Boolean(recipe));

  const popular = useMemo(() => {
    const claimed = new Set([...editSlugs, ...clockSets.flatMap((set) => set.slugs)]);
    return popularRecipes.filter((recipe) => !claimed.has(recipe.slug)).slice(0, 5);
  }, []);

  const spices = spiceIds
    .map((id) => glossary.find((entry) => entry.id === id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const storyLead = latestArticles[0];
  const storyRest = latestArticles.slice(1, 3);

  const onRegionKey = (event: ReactKeyboardEvent<HTMLDivElement>, index: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const next = (index + (forward ? 1 : -1) + regionCategories.length) % regionCategories.length;
    setActiveRegion(next);
    document.getElementById(`region-tab-${regionCategories[next].slug}`)?.focus();
  };

  const onClockKey = (event: ReactKeyboardEvent<HTMLDivElement>, index: number) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + clockSets.length) % clockSets.length;
    setActiveClock(clockSets[next].id);
    document.getElementById(`clock-tab-${clockSets[next].id}`)?.focus();
  };

  return (
    <>
      <Seo
        title="ZA’IKA — Pakistani Food Magazine & Free Website Template"
        description={`A free, open-source Pakistani food magazine and restaurant website template built with React, TypeScript and Vite. Explore ${recipes.length} complete recipes, 20 stories, a meal planner, shopping list, search and a full design system.`}
        path="/"
        keywords="free website template, free food magazine template, free restaurant website template, react restaurant template, open source recipe website, Pakistani food magazine, free recipe blog template, download website template"
        jsonLd={siteGraphJsonLd()}
      />

      {/* 01 — Atlas hero ------------------------------------------------ */}
      <section className="atlas-hero" aria-labelledby="atlas-hero-title">
        <svg className="atlas-hero__route" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 610C160 560 200 250 430 300s240 250 480 150 180-280 570-300" />
          <path d="M-20 720C190 700 270 430 500 460s260 120 430 30 230-180 520-240" />
          <circle cx="430" cy="300" r="5" />
          <circle cx="910" cy="450" r="5" />
          <circle cx="1345" cy="180" r="5" />
        </svg>

        <div className="atlas-hero__inner">
          <div className="atlas-hero__copy">
            <p className="index-tag index-tag--light">
              <span>01</span> The winter issue · 2026
            </p>
            <h1 id="atlas-hero-title">
              Every dish remembers{' '}
              <span>a place.</span>
            </h1>
            <p className="atlas-hero__deck">
              A Pakistani food magazine for people who cook: regional recipes written down properly, food stories
              carried between provinces, and a kitchen built for the middle of the week.
            </p>
            <div className="atlas-hero__actions">
              <Link className="button button--saffron" to="/recipes">
                Explore the recipe index <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link className="atlas-hero__text-link" to="/food-stories">
                Read the issue <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <dl className="atlas-hero__stats">
              <div>
                <dd>{recipes.length}</dd>
                <dt>Complete recipes</dt>
              </div>
              <div>
                <dd>{categories.length}</dd>
                <dt>Kitchens</dt>
              </div>
              <div>
                <dd>{latestArticles.length}</dd>
                <dt>Stories</dt>
              </div>
              <div>
                <dd>{collections.length}</dd>
                <dt>Collections</dt>
              </div>
            </dl>
          </div>

          <div className="atlas-hero__visual">
            <span className="atlas-hero__coords">31.5° N / 74.3° E</span>
            <figure className="atlas-hero__arch">
              <img
                src={images.hero}
                alt="A Pakistani table set with chicken karahi, beef biryani, naan and chutneys."
                width={832}
                height={1280}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>From the ZA’IKA kitchen, Lahore</figcaption>
            </figure>

            <div className="atlas-hero__cover-card">
              <p className="index-tag index-tag--light">
                <span>On the cover</span>
              </p>
              <strong>Chicken Biryani, Karachi style</strong>
              <span>Layered basmati · saffron · dum</span>
              <Link to="/recipe/chicken-biryani">
                Open the recipe <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <span className="atlas-hero__vertical">ZA’IKA · ذائقہ · Issue 01</span>
          </div>
        </div>

        <div className="atlas-hero__ticker" aria-label="Places we cook from">
          <span className="atlas-hero__ticker-label">A table set in</span>
          {cities.map((city) => (
            <span key={city} className="atlas-hero__city">
              {city}
            </span>
          ))}
          <span className="atlas-hero__ticker-note">and kitchens everywhere</span>
        </div>
      </section>

      {/* 02 — Regional table ----------------------------------------- */}
      <section className="region-atlas section" aria-labelledby="region-atlas-title">
        <div className="container region-atlas__inner">
          <header className="region-atlas__head">
            <div>
              <p className="index-tag">
                <span>02</span> The regions
              </p>
              <h2 id="region-atlas-title">
                Five kitchens. <span>One country.</span>
              </h2>
            </div>
            <div className="region-atlas__intro">
              <p>
                Regional Pakistani cooking is not one cuisine with variations. These are distinct foodways shaped by
                landscape, climate and history. Choose a kitchen and follow it to the table.
              </p>
              <Link className="text-link" to="/pakistani-food">
                The complete regional index <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </header>

          <div className="region-atlas__body">
            <div
              className="region-atlas__tabs"
              role="tablist"
              aria-label="Choose a regional kitchen"
              aria-orientation="vertical"
              onKeyDown={(event) => onRegionKey(event, activeRegion)}
            >
              {regionCategories.map((item, index) => (
                <button
                  key={item.slug}
                  id={`region-tab-${item.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={activeRegion === index}
                  aria-controls="region-panel"
                  tabIndex={activeRegion === index ? 0 : -1}
                  className={activeRegion === index ? 'is-active' : ''}
                  onClick={() => setActiveRegion(index)}
                >
                  <span className="region-atlas__tab-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="region-atlas__tab-name">
                    <strong>{item.title.replace(' Cuisine', '')}</strong>
                    <small lang="ur" dir="rtl">
                      {item.urdu}
                    </small>
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div
              className="region-atlas__panel"
              id="region-panel"
              role="tabpanel"
              aria-labelledby={`region-tab-${region.slug}`}
              tabIndex={0}
            >
              <figure className="region-atlas__media">
                <img src={region.image} alt={`${region.title.replace(' Cuisine', '')} cooking`} loading="lazy" />
                <figcaption>Kitchen 0{activeRegion + 1} · {region.title.replace(' Cuisine', '')}</figcaption>
              </figure>

              <div className="region-atlas__copy">
                <p className="index-tag">
                  <span>Region 0{activeRegion + 1}</span> · {regionRecipes.length} recipes
                </p>
                <h3>{region.title.replace(' Cuisine', '')}</h3>
                <p className="region-atlas__urdu" lang="ur" dir="rtl">
                  {region.urdu}
                </p>
                <p className="region-atlas__description">{region.description}</p>
                <Link className="button button--solid region-atlas__cta" to={`/pakistani-food/${region.slug}`}>
                  Cook this region <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="region-atlas__aside">
              <p className="index-tag">
                <span>From the kitchen</span>
              </p>
              <ul>
                {regionRecipes.slice(0, 3).map((recipe, index) => (
                  <li key={recipe.slug}>
                    <Link to={`/recipe/${recipe.slug}`}>
                      <span className="region-atlas__recipe-num">0{index + 1}</span>
                      <span>
                        <strong>{recipe.title}</strong>
                        <small>{formatMinutes(recipe.prepMinutes + recipe.cookMinutes)}</small>
                      </span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              {regionStory && (
                <Link className="region-atlas__story" to={`/blog/${regionStory.slug}`}>
                  <span className="index-tag">
                    <span>Read</span>
                  </span>
                  <strong>{regionStory.title}</strong>
                  <span>
                    {regionStory.readMinutes} min read <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* 03 — The spice cabinet ------------------------------------- */}
      <section className="pantry" aria-labelledby="pantry-title">
        <div className="pantry__pattern" aria-hidden="true" />
        <div className="container pantry__inner">
          <header className="pantry__head">
            <div>
              <p className="index-tag index-tag--light">
                <span>03</span> The pantry
              </p>
              <h2 id="pantry-title">
                Six things worth <span>knowing by name.</span>
              </h2>
            </div>
            <div className="pantry__intro">
              <p>
                A Pakistani kitchen is a set of small decisions: when the cumin goes in, how hard the chilli bites,
                what finishes the pot. Start with the ingredients, not the recipe.
              </p>
              <Link className="button button--saffron" to="/ingredient-guides">
                Open the ingredient guides <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </header>

          <div className="pantry__grid">
            {spices.map((spice, index) => (
              <Link
                className={`spice-tile spice-tile--${spiceTone[index]}`}
                to="/ingredient-guides"
                key={spice.id}
              >
                <span className="spice-tile__num">0{index + 1}</span>
                <span className="spice-tile__urdu" lang="ur" dir="rtl" aria-hidden="true">
                  {spice.urdu}
                </span>
                <span className="spice-tile__body">
                  <strong>{spice.name}</strong>
                  <span>{spiceNotes[spice.id] ?? spice.usedFor}</span>
                </span>
                <span className="spice-tile__arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <p className="pantry__foot">
            <span aria-hidden="true">◆</span> Ten more entries in the glossary, with buying notes and storage.
            <Link to="/ingredient-guides">Browse the pantry →</Link>
          </p>
        </div>
      </section>

      {/* 04 — Cook by the clock ------------------------------------- */}
      <section className="clock section" aria-labelledby="clock-title">
        <div className="container">
          <header className="clock__head">
            <div>
              <p className="index-tag">
                <span>04</span> Time to cook
              </p>
              <h2 id="clock-title">
                What can you cook <span>tonight?</span>
              </h2>
            </div>
            <p className="clock__intro">
              Four honest time brackets, four recipes each. Times include preparation and assume one cook, one stove
              and no small children hanging off the counter.
            </p>
          </header>

          <div className="clock__bar">
            <div
              className="clock__tabs"
              role="tablist"
              aria-label="Choose a cooking time"
              onKeyDown={(event) => onClockKey(event, clockSets.findIndex((item) => item.id === activeClock))}
            >
              {clockSets.map((item) => (
                <button
                  key={item.id}
                  id={`clock-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeClock === item.id}
                  aria-controls="clock-panel"
                  tabIndex={activeClock === item.id ? 0 : -1}
                  className={activeClock === item.id ? 'is-active' : ''}
                  onClick={() => setActiveClock(item.id)}
                >
                  <Clock3 size={13} aria-hidden="true" />
                  {item.label}
                </button>
              ))}
            </div>
            <p className="clock__note">{clock.note}</p>
          </div>

          <div
            className="clock__grid"
            id="clock-panel"
            role="tabpanel"
            aria-labelledby={`clock-tab-${activeClock}`}
            tabIndex={0}
          >
            {clockRecipes.map((recipe, index) => (
              <article className="clock-card" key={recipe.slug}>
                <Link className="clock-card__media" to={`/recipe/${recipe.slug}`} aria-label={`Read ${recipe.title}`}>
                  <img src={recipe.image} alt="" loading="lazy" />
                  <span className="clock-card__time">{formatMinutes(recipe.prepMinutes + recipe.cookMinutes)}</span>
                  <span className="clock-card__index">0{index + 1}</span>
                </Link>
                <div className="clock-card__body">
                  <p>
                    {recipe.cuisine} · {recipe.difficulty}
                  </p>
                  <h3>
                    <Link to={`/recipe/${recipe.slug}`}>{recipe.title}</Link>
                  </h3>
                  <Link className="clock-card__link" to={`/recipe/${recipe.slug}`}>
                    Cook this <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — The edit ---------------------------------------------- */}
      <section className="edit-band section" aria-labelledby="edit-title">
        <div className="container">
          <header className="edit-band__head">
            <div>
              <p className="index-tag">
                <span>05</span> The edit
              </p>
              <h2 id="edit-title">
                What we would cook <span>first.</span>
              </h2>
            </div>
            <div className="edit-band__note">
              <p>
                The recipes the editors return to when the week is long: a biryani worth the two hours, a saag that
                tastes like January, a dessert that ends the argument.
              </p>
              <Link className="text-link" to="/recipes/editors-picks">
                All editor’s picks <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </header>

          <div className="edit-band__grid">
            {editRecipes.slice(0, 3).map((recipe, index) => (
              <RecipeCard
                key={recipe.slug}
                recipe={recipe}
                variant={index === 0 ? 'feature' : 'default'}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 06 — The index --------------------------------------------- */}
      <section className="index-board" aria-labelledby="index-board-title">
        <div className="container index-board__inner">
          <header className="index-board__head">
            <div>
              <p className="index-tag">
                <span>06</span> The index
              </p>
              <h2 id="index-board-title">
                Every kitchen has <span>a way in.</span>
              </h2>
            </div>
            <p>
              Start with a region, a craving or the time you have. The index is organised the way people actually decide
              what to cook.
            </p>
          </header>

          <div className="index-board__body">
            <div className="index-board__categories">
              <p className="index-board__label">Sections</p>
              <ul>
                {homeCategories.map((category, index) => (
                  <li key={category.slug}>
                    <Link to={category.slug === 'pakistani-food' ? '/pakistani-food' : `/${category.slug}`}>
                      <span className="index-board__num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="index-board__title">{category.title}</span>
                      <span className="index-board__count">{getRecipesByCategory(category.slug).length}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link className="index-board__feature" to="/recipes/seasonal">
              <img src={images.collectionWinterComfort} alt="" loading="lazy" />
              <span>
                <span className="index-board__feature-kicker">Seasonal collection</span>
                <strong>The Winter Kitchen</strong>
                <span>Greens, ghee, slow meat and 12 collections for the table.</span>
              </span>
            </Link>

            <div className="index-board__popular">
              <p className="index-board__label">Most cooked this week</p>
              <ol>
                {popular.map((recipe, index) => (
                  <li key={recipe.slug}>
                    <Link to={`/recipe/${recipe.slug}`}>
                      <span className="index-board__rank">{String(index + 1).padStart(2, '0')}</span>
                      <img src={recipe.image} alt="" loading="lazy" />
                      <span className="index-board__popular-text">
                        <strong>{recipe.title}</strong>
                        <small>
                          {recipe.cuisine} · {formatMinutes(recipe.prepMinutes + recipe.cookMinutes)}
                        </small>
                      </span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — The journal ------------------------------------------- */}
      <section className="journal section" aria-labelledby="journal-title">
        <div className="container journal__inner">
          <header className="journal__head">
            <div>
              <p className="index-tag">
                <span>07</span> The journal
              </p>
              <h2 id="journal-title">
                Read before <span>you cook.</span>
              </h2>
            </div>
            <Link className="text-link" to="/food-stories">
              All stories <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </header>

          {storyLead && (
            <div className="journal__grid">
              <Link className="journal-lead" to={`/blog/${storyLead.slug}`}>
                <figure>
                  <img src={storyLead.image} alt="" loading="lazy" />
                  <figcaption>{storyLead.category}</figcaption>
                </figure>
                <div className="journal-lead__body">
                  <p>
                    {storyLead.category} · {storyLead.readMinutes} min read
                  </p>
                  <h3>{storyLead.title}</h3>
                  <span>{storyLead.dek}</span>
                  <em>Read the story →</em>
                </div>
              </Link>

              <div className="journal-list">
                {storyRest.map((article) => (
                  <Link key={article.slug} className="journal-item" to={`/blog/${article.slug}`}>
                    <img src={article.image} alt="" loading="lazy" />
                    <span>
                      <p>
                        {article.category} · {article.readMinutes} min
                      </p>
                      <strong>{article.title}</strong>
                      <small>{article.dek}</small>
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                ))}
                <div className="journal-list__foot">
                  <span>Eight contributors. One shared table.</span>
                  <Link className="text-link" to="/authors">
                    Meet the writers <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 08 — The letter -------------------------------------------- */}
      <section className="letter-band" aria-labelledby="letter-title">
        <span className="letter-band__urdu" lang="ur" dir="rtl" aria-hidden="true">
          خط
        </span>
        <div className="container letter-band__inner">
          <div className="letter-band__copy">
            <p className="index-tag index-tag--light">
              <span>08</span> The letter
            </p>
            <h2 id="letter-title">
              One good email a week. <span>No noise.</span>
            </h2>
            <p>
              New recipes, seasonal menus, ingredient notes and the occasional strong opinion about biryani. Written
              in Lahore, read wherever you cook.
            </p>
            <div className="letter-band__proof">
              <div className="avatar-stack" aria-hidden="true">
                {authors.slice(0, 4).map((author) =>
                  author.portrait ? <img key={author.id} src={author.portrait} alt="" loading="lazy" /> : null,
                )}
              </div>
              <span>Join the ZA’IKA table.</span>
            </div>
          </div>

          <div className="letter-band__form">
            <QuickSignup variant="card" buttonLabel="Join the letter" />
            <p>Free. Simulated locally. No email will ever be sent.</p>
          </div>
        </div>
      </section>
    </>
  );
}
