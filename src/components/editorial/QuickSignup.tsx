import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface QuickSignupProps {
  variant?: 'hero' | 'card';
  buttonLabel?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function QuickSignup({ variant = 'hero', buttonLabel = 'Join Us' }: QuickSignupProps) {
  const subscribed = useAppStore((state) => state.newsletter.subscribed);
  const subscribe = useAppStore((state) => state.subscribeNewsletter);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!emailPattern.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    subscribe(email.trim(), ['Weekly recipes']);
  };

  if (subscribed) {
    return (
      <p className={`quick-signup quick-signup--${variant} quick-signup--done`} role="status">
        <Check size={15} aria-hidden="true" />
        You’re on the list. Look out for the next letter.
      </p>
    );
  }

  return (
    <form className={`quick-signup quick-signup--${variant}`} onSubmit={onSubmit} noValidate>
      <label className="visually-hidden" htmlFor={`quick-signup-${variant}`}>
        Email address
      </label>
      <span className="quick-signup__icon" aria-hidden="true">
        <Mail size={15} />
      </span>
      <input
        id={`quick-signup-${variant}`}
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Enter your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `quick-signup-error-${variant}` : undefined}
      />
      <button type="submit" className="quick-signup__button">
        {buttonLabel}
        <span aria-hidden="true">→</span>
      </button>
      {error && (
        <p className="quick-signup__error" id={`quick-signup-error-${variant}`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
