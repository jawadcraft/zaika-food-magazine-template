import { useState, type FormEvent } from 'react';
import { useAppStore } from '../../store/useAppStore';

interface NewsletterProps {
  variant?: 'band' | 'panel' | 'compact';
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterSignup({ variant = 'band' }: NewsletterProps) {
  const subscribed = useAppStore((state) => state.newsletter.subscribed);
  const subscribe = useAppStore((state) => state.subscribeNewsletter);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribe(email.trim(), ['Weekly recipes']);
  };

  return (
    <section className={`newsletter newsletter--${variant}`} aria-labelledby={`newsletter-${variant}-title`}>
      <div className="newsletter__copy">
        <p className="eyebrow">The ZA’IKA Letter</p>
        <h2 id={`newsletter-${variant}-title`} className="newsletter__title">
          Recipes, stories and the odd strong opinion, once a week.
        </h2>
        <p className="newsletter__text">
          Pakistani cooking, regional notes, seasonal collections and the recipes we are testing in the kitchen. No spam,
          and you can leave whenever you like.
        </p>
      </div>
      <div className="newsletter__form-wrap">
        {subscribed ? (
          <div className="newsletter__confirmation" role="status">
            <p className="newsletter__confirmation-title">You are on the list.</p>
            <p>
              This is a demonstration: no real email will be sent. Your subscription is stored in this browser only.
            </p>
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={onSubmit} noValidate>
            <label className="field-label" htmlFor={`newsletter-email-${variant}`}>
              Email address
            </label>
            <div className="newsletter__row">
              <input
                id={`newsletter-email-${variant}`}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `newsletter-error-${variant}` : undefined}
              />
              <button className="button button--solid" type="submit">
                Subscribe
              </button>
            </div>
            {error && (
              <p className="field-error" id={`newsletter-error-${variant}`} role="alert">
                {error}
              </p>
            )}
            <p className="newsletter__fineprint">Simulated locally. No emails are delivered.</p>
          </form>
        )}
      </div>
    </section>
  );
}
