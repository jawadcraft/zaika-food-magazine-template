import { useState } from 'react';
import { Check, Link2, Printer, Share2 } from 'lucide-react';
import { SaveButton } from '../shared/Rating';

export function RecipeActions({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // The user may cancel the share sheet; fall back to copying.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="recipe-actions">
      <SaveButton slug={slug} />
      <button type="button" className="icon-button" onClick={() => window.print()} aria-label="Print recipe">
        <Printer size={17} />
      </button>
      <button type="button" className="icon-button" onClick={share} aria-label="Share recipe">
        {copied ? <Check size={17} /> : <Share2 size={17} />}
      </button>
      <a className="icon-button recipe-actions__link" href="#recipe-card" aria-label="Jump to recipe card">
        <Link2 size={17} />
      </a>
      {copied && (
        <span className="recipe-actions__copied" role="status">
          Link copied
        </span>
      )}
    </div>
  );
}
