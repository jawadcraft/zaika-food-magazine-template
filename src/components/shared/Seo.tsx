import { usePageMeta } from '../../hooks/usePageMeta';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string;
  jsonLd?: Record<string, unknown>;
}

export function Seo({ title, description, path, image, type, keywords, jsonLd }: SeoProps) {
  usePageMeta({ title, description, canonicalPath: path, image, type, keywords, jsonLd });
  return null;
}
