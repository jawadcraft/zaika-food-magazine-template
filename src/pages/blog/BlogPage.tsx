import { useMemo, useState } from 'react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { ArticleCard, ArticleGrid } from '../../components/editorial/ArticleCard';
import { EmptyState } from '../../components/shared/EmptyState';
import { articles, latestArticles } from '../../data/articles';
import type { ArticleCategory } from '../../types';
import { images } from '../../lib/media';

const filters: ('All' | ArticleCategory)[] = [
  'All',
  'Food Stories',
  'Cooking Tips',
  'Ingredient Guides',
  'Kitchen Guides',
  'Food Culture',
];

export function BlogPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const featured = latestArticles[0];

  const filtered = useMemo(
    () => (filter === 'All' ? articles : articles.filter((article) => article.category === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        title="The Journal · Food Stories, Tips & Guides"
        description="Long reads on Pakistani food culture, practical cooking guides, ingredient notes and kitchen technique from ZA’IKA."
        path="/blog"
        image={images.chaiRitual}
      />
      <PageHero
        eyebrow="The journal"
        title="Read before you cook"
        description="Food culture, technique, ingredient notes and the occasional argument about biryani. Written for people who spend time in the kitchen."
        image={images.chaiRitual}
        imageAlt="Chai being poured at a roadside dhaba."
      />

      {featured && (
        <section className="section container blog-featured" aria-labelledby="blog-featured-title">
          <h2 id="blog-featured-title" className="eyebrow">
            This week’s long read
          </h2>
          <ArticleCard article={featured} variant="wide" />
        </section>
      )}

      <section className="section container" aria-labelledby="blog-all-title">
        <div className="blog-filter-head">
          <h2 id="blog-all-title" className="section-title">
            All stories
          </h2>
          <div className="blog-filters" role="group" aria-label="Filter stories by category">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? 'is-active' : ''}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <EmptyState title="Nothing here yet" text="Try another category." />
        ) : (
          <ArticleGrid articles={filtered} />
        )}
      </section>
    </>
  );
}
