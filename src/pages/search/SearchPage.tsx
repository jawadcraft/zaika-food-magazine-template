import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { EmptyState } from '../../components/shared/EmptyState';
import { searchEverything, trendingSearches } from '../../lib/search';
import { useAppStore } from '../../store/useAppStore';
import type { SearchHit } from '../../types';

const typeLabels: Record<SearchHit['type'], string> = {
  recipe: 'Recipes',
  article: 'Stories',
  author: 'Authors',
  category: 'Categories',
};

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + query.length)}</mark>
      {text.slice(index + query.length)}
    </>
  );
}

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [query, setQuery] = useState(initial);
  const [type, setType] = useState<'all' | SearchHit['type']>('all');
  const recentSearches = useAppStore((state) => state.recentSearches);
  const addRecentSearch = useAppStore((state) => state.addRecentSearch);
  const clearRecentSearches = useAppStore((state) => state.clearRecentSearches);

  useEffect(() => {
    setQuery(params.get('q') ?? '');
  }, [params]);

  const submitted = params.get('q') ?? '';
  const allResults = submitted ? searchEverything(submitted, 60) : [];
  const results = type === 'all' ? allResults : allResults.filter((hit) => hit.type === type);
  const counts = allResults.reduce<Record<string, number>>((acc, hit) => {
    acc[hit.type] = (acc[hit.type] ?? 0) + 1;
    return acc;
  }, {});

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    addRecentSearch(trimmed);
    setParams({ q: trimmed });
  };

  const choose = (term: string) => {
    setQuery(term);
    addRecentSearch(term);
    setParams({ q: term });
  };

  return (
    <>
      <Seo
        title={submitted ? `Search: ${submitted}` : 'Search'}
        description="Search ZA’IKA recipes, ingredients, cuisines, food stories, authors and categories."
        path="/search"
      />
      <PageHero
        eyebrow="Find something"
        title="Search ZA’IKA"
        description="Recipes, ingredients, cuisines, stories, authors and categories. Everything runs in your browser against the local dataset."
        tone="compact"
      />

      <div className="container search-page">
        <form className="search-page__form" onSubmit={submit} role="search">
          <label className="visually-hidden" htmlFor="search-page-input">
            Search
          </label>
          <SearchIcon size={20} aria-hidden="true" />
          <input
            id="search-page-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="biryani, besan, Sindh, chai…"
          />
          {query && (
            <button type="button" className="icon-button" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
          <button type="submit" className="button button--solid">
            Search
          </button>
        </form>

        {!submitted && (
          <div className="search-page__idle">
            <div>
              <p className="eyebrow">Trending</p>
              <div className="search-chips">
                {trendingSearches.map((term) => (
                  <button key={term} type="button" className="chip" onClick={() => choose(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
            {recentSearches.length > 0 && (
              <div>
                <div className="search-page__recent-head">
                  <p className="eyebrow">Recent searches</p>
                  <button type="button" className="text-button" onClick={clearRecentSearches}>
                    Clear
                  </button>
                </div>
                <div className="search-chips">
                  {recentSearches.map((term) => (
                    <button key={term} type="button" className="chip chip--muted" onClick={() => choose(term)}>
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p className="search-page__hint">
              Try a dish name, an ingredient in Urdu transliteration (“zeera”), a region, or an author.
            </p>
          </div>
        )}

        {submitted && (
          <>
            <div className="search-page__summary">
              <p>
                {allResults.length} result{allResults.length === 1 ? '' : 's'} for “{submitted}”
              </p>
              <div className="search-page__types" role="group" aria-label="Filter results by type">
                <button type="button" className={type === 'all' ? 'is-active' : ''} aria-pressed={type === 'all'} onClick={() => setType('all')}>
                  All ({allResults.length})
                </button>
                {(Object.keys(typeLabels) as SearchHit['type'][]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={type === key ? 'is-active' : ''}
                    aria-pressed={type === key}
                    onClick={() => setType(key)}
                  >
                    {typeLabels[key]} ({counts[key] ?? 0})
                  </button>
                ))}
              </div>
            </div>

            {results.length === 0 ? (
              <EmptyState
                title="No results"
                text={`Nothing matched “${submitted}”${type !== 'all' ? ` in ${typeLabels[type]}` : ''}. Try a shorter word or a different spelling.`}
                action={{ label: 'Browse all recipes', to: '/recipes' }}
              />
            ) : (
              <ul className="search-page__results">
                {results.map((hit) => (
                  <li key={`${hit.type}-${hit.href}`}>
                    <Link to={hit.href} className="search-result">
                      {hit.image ? (
                        <img src={hit.image} alt="" loading="lazy" />
                      ) : (
                        <span className="search-result__monogram" aria-hidden="true">
                          {hit.title.charAt(0)}
                        </span>
                      )}
                      <span className="search-result__text">
                        <span className="search-result__type">{hit.type}</span>
                        <strong>
                          <Highlight text={hit.title} query={submitted} />
                        </strong>
                        <small>
                          <Highlight text={hit.snippet} query={submitted} />
                        </small>
                      </span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  );
}
