import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  text: string;
  action?: { label: string; to: string };
  children?: ReactNode;
}

export function EmptyState({ title, text, action, children }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-state__mark" aria-hidden="true">
        ❖
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action && (
        <Link className="button button--outline" to={action.to}>
          {action.label}
        </Link>
      )}
      {children}
    </div>
  );
}
