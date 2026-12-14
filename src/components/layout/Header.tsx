import { useEffect, useRef, useState, type RefObject } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  ChefHat,
  ChevronDown,
  Clock3,
  Menu,
  Moon,
  Search,
  ShoppingBasket,
  Sun,
} from 'lucide-react';
import { MobileMenu } from '../navigation/MobileMenu';
import { SearchOverlay } from '../navigation/SearchOverlay';
import { recipeMenu, regionalMenu } from '../../data/navigation';
import { categories, regionCategories } from '../../data/categories';
import { getRecipe, getRecipesByCategory } from '../../data/recipes';
import { useAppStore } from '../../store/useAppStore';
import { images } from '../../lib/media';

type MegaId = 'magazine' | 'regions' | 'kitchen';

const magazineRead = [
  { label: 'Food Stories', to: '/food-stories' },
  { label: 'Food Culture', to: '/food-culture' },
  { label: 'Cooking Tips', to: '/cooking-tips' },
  { label: 'Ingredient Guides', to: '/ingredient-guides' },
  { label: 'Kitchen Guides', to: '/kitchen-guides' },
  { label: 'Authors', to: '/authors' },
];

const kitchenTools = [
  {
    label: 'Meal Planner',
    to: '/meal-planner',
    text: 'Seven days, four slots, one calm week.',
    icon: CalendarDays,
  },
  {
    label: 'Shopping List',
    to: '/shopping-list',
    text: 'Ingredients merged by unit and aisle.',
    icon: ShoppingBasket,
  },
  {
    label: 'Cooking School',
    to: '/cooking-tips',
    text: 'Technique, timing and the tarka.',
    icon: ChefHat,
  },
  {
    label: 'Saved Recipes',
    to: '/saved',
    text: 'Your local kitchen notebook.',
    icon: BookmarkCheck,
  },
];

const quickSlugs = ['chicken-karahi', 'daal-chawal', 'masala-omelette'];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMega, setOpenMega] = useState<MegaId | null>(null);
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const savedCount = useAppStore((state) => state.savedRecipes.length);
  const location = useLocation();

  const magazineTrigger = useRef<HTMLButtonElement>(null);
  const regionsTrigger = useRef<HTMLButtonElement>(null);
  const kitchenTrigger = useRef<HTMLButtonElement>(null);
  const triggers: Record<MegaId, RefObject<HTMLButtonElement | null>> = {
    magazine: magazineTrigger,
    regions: regionsTrigger,
    kitchen: kitchenTrigger,
  };

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setOpenMega(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMega) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.header-bar__nav') && !target.closest('.mega-panel')) {
        setOpenMega(null);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const trigger = triggers[openMega];
        setOpenMega(null);
        trigger.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMega]);

  const toggleMega = (id: MegaId) => setOpenMega((current) => (current === id ? null : id));
  const closeMega = () => setOpenMega(null);

  const onRegions = location.pathname.startsWith('/pakistani-food');
  const onKitchen = [
    '/shopping-list',
    '/cooking-tips',
    '/ingredient-guides',
    '/kitchen-guides',
    '/saved',
  ].some((path) => location.pathname.startsWith(path));

  const quickRecipes = quickSlugs
    .map((slug) => getRecipe(slug))
    .filter((recipe): recipe is NonNullable<typeof recipe> => Boolean(recipe));

  return (
    <header className="site-header">
      <div className="header-bar">
        <Link className="header-bar__brand" to="/" aria-label="ZA'IKA home">
          <span className="header-bar__mark" aria-hidden="true">
            Z
          </span>
          <span className="header-bar__word">ZA’IKA</span>
        </Link>

        <nav className="header-bar__nav" aria-label="Primary navigation">
          <ul>
            <li>
              <button
                ref={magazineTrigger}
                type="button"
                className={`header-bar__link header-bar__trigger ${openMega === 'magazine' ? 'is-open' : ''}`}
                aria-expanded={openMega === 'magazine'}
                aria-haspopup="true"
                aria-controls="mega-magazine"
                onClick={() => toggleMega('magazine')}
              >
                Explore
                <ChevronDown size={12} aria-hidden="true" />
              </button>
            </li>
            <li>
              <NavLink className="header-bar__link" to="/recipes">
                Recipes
              </NavLink>
            </li>
            <li>
              <button
                ref={regionsTrigger}
                type="button"
                className={`header-bar__link header-bar__trigger ${openMega === 'regions' ? 'is-open' : ''} ${onRegions ? 'is-section' : ''}`}
                aria-expanded={openMega === 'regions'}
                aria-haspopup="true"
                aria-controls="mega-regions"
                onClick={() => toggleMega('regions')}
              >
                Regions
                <ChevronDown size={12} aria-hidden="true" />
              </button>
            </li>
            <li>
              <NavLink className="header-bar__link" to="/food-stories">
                Stories
              </NavLink>
            </li>
            <li>
              <button
                ref={kitchenTrigger}
                type="button"
                className={`header-bar__link header-bar__trigger ${openMega === 'kitchen' ? 'is-open' : ''} ${onKitchen ? 'is-section' : ''}`}
                aria-expanded={openMega === 'kitchen'}
                aria-haspopup="true"
                aria-controls="mega-kitchen"
                onClick={() => toggleMega('kitchen')}
              >
                Kitchen
                <ChevronDown size={12} aria-hidden="true" />
              </button>
            </li>
            <li>
              <NavLink className="header-bar__link" to="/meal-planner">
                Meal Planner
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-bar__actions">
          <button type="button" className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Search size={18} />
          </button>
          <Link className="icon-button header-bar__saved" to="/saved" aria-label={`Saved recipes (${savedCount})`}>
            <Bookmark size={18} />
            {savedCount > 0 && <span className="header-bar__badge">{savedCount}</span>}
          </Link>
          <button
            type="button"
            className="icon-button header-bar__theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} reading theme`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link className="header-bar__cta" to="/newsletter">
            Join the Table
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="icon-button header-bar__menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={19} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMega && (
          <motion.div
            key={openMega}
            className={`mega-panel mega-panel--${openMega}`}
            id={`mega-${openMega}`}
            initial={{ opacity: 0, y: -7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {openMega === 'magazine' && (
              <div className="mega-panel__inner mega-magazine">
                <div className="mega-magazine__intro">
                  <p className="eyebrow">The magazine</p>
                  <h2>Read the issue.</h2>
                  <p>
                    Long reads, regional histories and the kitchen notes behind the recipes. Start with the story,
                    then cook the dish.
                  </p>
                  <Link to="/food-stories" className="mega-text-link" onClick={closeMega}>
                    All stories <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  <Link to="/free-website-template" className="mega-template-link" onClick={closeMega}>
                    Free website template <ArrowUpRight size={12} aria-hidden="true" />
                  </Link>
                </div>

                <div className="mega-magazine__lists">
                  <div className="mega-list">
                    <p className="mega-list__title">Cook</p>
                    <ul>
                      {recipeMenu.slice(0, 5).map((link) => (
                        <li key={link.to}>
                          <Link to={link.to} onClick={closeMega}>
                            {link.label} <span aria-hidden="true">↗</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-list">
                    <p className="mega-list__title">Read</p>
                    <ul>
                      {magazineRead.map((link) => (
                        <li key={link.to}>
                          <Link to={link.to} onClick={closeMega}>
                            {link.label} <span aria-hidden="true">↗</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link className="mega-feature" to="/recipes/seasonal" onClick={closeMega}>
                  <img src={images.historyRegionalPakistaniCuisine} alt="" loading="lazy" />
                  <span className="mega-feature__body">
                    <span className="mega-feature__kicker">Issue 01 · Winter 2026</span>
                    <strong>The Winter Table</strong>
                    <span>Greens, ghee, slow meat and 12 seasonal collections.</span>
                    <span className="mega-feature__cta">Open the collection →</span>
                  </span>
                </Link>
              </div>
            )}

            {openMega === 'regions' && (
              <div className="mega-panel__inner mega-regions">
                <div className="mega-regions__intro">
                  <p className="eyebrow">The regions</p>
                  <h2>One country.<br />Five kitchens.</h2>
                  <p>
                    The wheat plains of Punjab, the rice and fish of Sindh, the fire of Balochistan, the grills of
                    Khyber Pakhtunkhwa and the cold valleys of Kashmir.
                  </p>
                  <Link to="/pakistani-food" className="mega-text-link" onClick={closeMega}>
                    The regional index <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>

                <div className="mega-regions__map" aria-hidden="true">
                  <span>31.5° N</span>
                  <span>74.3° E</span>
                  <svg viewBox="0 0 460 220" preserveAspectRatio="none">
                    <path d="M10 180C90 160 90 60 190 82s80 92 160 44 60-76 100-86" />
                    <circle cx="25" cy="174" r="4" />
                    <circle cx="174" cy="84" r="4" />
                    <circle cx="340" cy="122" r="4" />
                    <circle cx="448" cy="42" r="4" />
                  </svg>
                </div>

                <ul className="mega-regions__list">
                  {regionCategories.map((region, index) => (
                    <li key={region.slug}>
                      <Link to={`/pakistani-food/${region.slug}`} onClick={closeMega}>
                        <span className="mega-regions__num">{String(index + 1).padStart(2, '0')}</span>
                        <span className="mega-regions__name">
                          <strong>{region.title.replace(' Cuisine', '')}</strong>
                          <small lang="ur" dir="rtl">
                            {region.urdu}
                          </small>
                        </span>
                        <span className="mega-regions__count">
                          {getRecipesByCategory(region.slug).length} recipes
                        </span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mega-regions__side">
                  <p className="mega-list__title">By dish</p>
                  <ul>
                    {regionalMenu.slice(5, 10).map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} onClick={closeMega}>
                          {link.label} <span aria-hidden="true">↗</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/recipes" className="mega-regions__all" onClick={closeMega}>
                    Browse all {categories.length} sections →
                  </Link>
                </div>
              </div>
            )}

            {openMega === 'kitchen' && (
              <div className="mega-panel__inner mega-kitchen">
                <div className="mega-kitchen__intro">
                  <p className="eyebrow">The kitchen</p>
                  <h2>Tools for the middle of the week.</h2>
                  <p>
                    Plan the week, merge the shopping list, learn the technique. Everything is stored in this browser
                    and built for an ordinary stove.
                  </p>
                  <Link to="/our-kitchen" className="mega-text-link" onClick={closeMega}>
                    How we test <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>

                <div className="mega-kitchen__tools">
                  {kitchenTools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link key={tool.to} to={tool.to} className="mega-tool" onClick={closeMega}>
                        <span className="mega-tool__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <strong>{tool.label}</strong>
                        <small>{tool.text}</small>
                        <span className="mega-tool__arrow" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className="mega-kitchen__quick">
                  <p className="mega-list__title">
                    <Clock3 size={13} aria-hidden="true" /> Tonight, quickly
                  </p>
                  <ul>
                    {quickRecipes.map((recipe) => (
                      <li key={recipe.slug}>
                        <Link to={`/recipe/${recipe.slug}`} onClick={closeMega}>
                          <span>
                            <strong>{recipe.title}</strong>
                            <small>{recipe.prepMinutes + recipe.cookMinutes} minutes</small>
                          </span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/recipes/quick-meals" className="mega-regions__all" onClick={closeMega}>
                    All quick meals →
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
