import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { searchEverything, trendingSearches } from '../../lib/search';
import { useAppStore } from '../../store/useAppStore';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const recentSearches = useAppStore((state) => state.recentSearches);
  const addRecentSearch = useAppStore((state) => state.addRecentSearch);
  const clearRecentSearches = useAppStore((state) => state.clearRecentSearches);
  const navigate = useNavigate();

  const results = searchEverything(query, 8);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  const goToResult = (href: string, title: string) => {
    addRecentSearch(query.trim() || title);
    onClose();
    navigate(href);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query.trim());
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search ZA’IKA"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={panelRef}
            className="search-overlay__panel"
            initial={{ y: -24 }}
            animate={{ y: 0 }}
            exit={{ y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="search-overlay__head">
              <p className="eyebrow">Search the magazine</p>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close search">
                <X size={22} />
              </button>
            </div>
            <form className="search-overlay__form" onSubmit={submit} role="search">
              <Search size={22} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search recipes, ingredients, cuisines, stories…"
                aria-label="Search recipes, ingredients, cuisines, stories"
              />
              <button type="submit" className="button button--solid">
                Search
              </button>
            </form>

            <div className="search-overlay__body">
              {query.trim() ? (
                results.length > 0 ? (
                  <ul className="search-results">
                    {results.map((result) => (
                      <li key={`${result.type}-${result.href}`}>
                        <button type="button" onClick={() => goToResult(result.href, result.title)}>
                          {result.image ? (
                            <img src={result.image} alt="" />
                          ) : (
                            <span className="search-results__monogram">{result.title.charAt(0)}</span>
                          )}
                          <span className="search-results__text">
                            <strong>{result.title}</strong>
                            <small>
                              {result.type} · {result.snippet}
                            </small>
                          </span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="search-overlay__empty">
                    <p className="eyebrow">No results</p>
                    <p>
                      Nothing matched “{query}”. Try an ingredient like “besan”, a region like “Sindh”, or a dish like
                      “biryani”.
                    </p>
                  </div>
                )
              ) : (
                <div className="search-overlay__suggestions">
                  <div>
                    <p className="eyebrow">Trending</p>
                    <div className="search-chips">
                      {trendingSearches.map((term) => (
                        <button key={term} type="button" onClick={() => setQuery(term)} className="chip">
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="search-overlay__suggestions-head">
                        <p className="eyebrow">Recent</p>
                        <button type="button" className="text-button" onClick={clearRecentSearches}>
                          Clear
                        </button>
                      </div>
                      <div className="search-chips">
                        {recentSearches.map((term) => (
                          <button key={term} type="button" onClick={() => setQuery(term)} className="chip chip--muted">
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <p className="search-overlay__hint">
                    Tip: press <kbd>Esc</kbd> to close. Search works entirely in your browser.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
          <button type="button" className="search-overlay__backdrop" aria-label="Close search" onClick={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
