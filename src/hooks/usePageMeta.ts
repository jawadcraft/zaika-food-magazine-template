import { useEffect } from 'react';

interface MetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

/** Client-side document metadata, canonical URL, social cards and JSON-LD. */
export function usePageMeta({ title, description, canonicalPath, image, type = 'website', keywords, jsonLd }: MetaOptions) {
  useEffect(() => {
    const site = 'ZA\'IKA';
    const normalize = (value: string) => value.replace(/[’‘]/g, "'").replace(/'/g, '').toLowerCase();
    const fullTitle = normalize(title).includes('zaika') ? title : `${title} — ${site}`;
    document.title = fullTitle;

    const origin = window.location.origin;
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const rawPath = canonicalPath ?? (base && window.location.pathname.startsWith(base) ? window.location.pathname.slice(base.length) : window.location.pathname);
    const route = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
    const canonical = `${origin}${base}${route}`;
    const rawImage = image ?? '/assets/images/categories/pakistani-food.webp';
    const imagePath = rawImage.startsWith('http') || (base && rawImage.startsWith(base)) ? rawImage : `${base}${rawImage.startsWith('/') ? rawImage : `/${rawImage}`}`;
    const socialImage = rawImage.startsWith('http') ? rawImage : `${origin}${imagePath}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords ?? 'Pakistani recipes, Pakistani food magazine, free food website template, free React restaurant template, recipe website, food blog template');
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', socialImage);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', site);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImage);
    upsertLink('canonical', canonical);

    const scriptId = 'zaika-jsonld';
    document.getElementById(scriptId)?.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = scriptId;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [title, description, canonicalPath, image, type, keywords, jsonLd]);
}
