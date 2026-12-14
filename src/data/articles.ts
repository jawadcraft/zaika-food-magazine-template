import type { Article, ArticleCategory } from '../types';
import { guideArticles } from './articles-guides';
import { cultureArticles } from './articles-culture';

export const articles: Article[] = [...guideArticles, ...cultureArticles];

export const getArticle = (slug: string): Article | undefined =>
  articles.find((article) => article.slug === slug);

export const articlesByCategory = (category: ArticleCategory): Article[] =>
  articles.filter((article) => article.category === category);

export const latestArticles = [...articles].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);
