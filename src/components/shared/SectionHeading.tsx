import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; to: string };
  align?: 'left' | 'center';
  level?: 'h1' | 'h2' | 'h3';
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  level = 'h2',
}: SectionHeadingProps) {
  const Heading = level;
  return (
    <div className={`section-heading section-heading--${align}`}>
      <div className="section-heading__text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading className="section-heading__title">{title}</Heading>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
      {action && (
        <Link className="text-link section-heading__action" to={action.to}>
          {action.label}
          <span aria-hidden="true"> →</span>
        </Link>
      )}
    </div>
  );
}
