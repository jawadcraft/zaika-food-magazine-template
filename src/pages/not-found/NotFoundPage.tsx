import { Link } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { recipes } from '../../data/recipes';

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="That page is not in this issue of ZA’IKA."
        path="/404"
      />
      <section className="not-found container">
        <p className="eyebrow">404 · Off the menu</p>
        <h1>This page is not in the issue.</h1>
        <p>
          It may have been moved, or the link may be misspelled. The kitchen is still open: start with the recipe index
          or one of the most-cooked dishes.
        </p>
        <div className="not-found__actions">
          <Link className="button button--solid" to="/recipes">
            Browse {recipes.length} recipes
          </Link>
          <Link className="button button--outline" to="/">
            Back to the homepage
          </Link>
        </div>
        <div className="not-found__suggestions">
          <p className="eyebrow">Try</p>
          <ul>
            <li>
              <Link to="/pakistani-food">Pakistani Food</Link>
            </li>
            <li>
              <Link to="/meal-planner">Meal Planner</Link>
            </li>
            <li>
              <Link to="/shopping-list">Shopping List</Link>
            </li>
            <li>
              <Link to="/search">Search</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
