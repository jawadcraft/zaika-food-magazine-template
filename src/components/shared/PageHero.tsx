import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  urdu?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  tone?: 'default' | 'image-left' | 'compact';
}

export function PageHero({
  eyebrow,
  title,
  urdu,
  description,
  image,
  imageAlt = '',
  children,
  tone = 'default',
}: PageHeroProps) {
  return (
    <header className={`page-hero page-hero--${tone}${image ? '' : ' page-hero--no-media'}`}>
      <div className="page-hero__text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {urdu && (
          <p className="page-hero__urdu" lang="ur" dir="rtl">
            {urdu}
          </p>
        )}
        {description && <p className="page-hero__description">{description}</p>}
        {children}
      </div>
      {image && (
        <div className="page-hero__media">
          <img src={image} alt={imageAlt} />
          <span className="page-hero__frame" aria-hidden="true" />
        </div>
      )}
    </header>
  );
}
