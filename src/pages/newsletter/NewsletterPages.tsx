import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { CheckCircle2, Mail } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { useAppStore } from '../../store/useAppStore';

const emailSchema = z.string().email('Please enter a valid email address.');

const preferenceOptions = [
  {
    id: 'Weekly recipes',
    title: 'Weekly recipes',
    description: 'The recipes published that week, with notes from the kitchen.',
  },
  {
    id: 'Pakistani food collections',
    title: 'Pakistani food collections',
    description: 'Regional indexes, seasonal menus and the biryani arguments.',
  },
  {
    id: 'Dessert recipes',
    title: 'Dessert recipes',
    description: 'Kheer, halwa, cakes and the occasional brownie.',
  },
  {
    id: 'Seasonal recommendations',
    title: 'Seasonal recommendations',
    description: 'What to cook for Ramadan, Eid, winter and summer.',
  },
  {
    id: 'Cooking tips',
    title: 'Cooking tips',
    description: 'Technique notes, ingredient guides and things we learned the hard way.',
  },
];

export function NewsletterPage() {
  const navigate = useNavigate();
  const subscribe = useAppStore((state) => state.subscribeNewsletter);
  const [email, setEmail] = useState('');
  const [preferences, setPreferences] = useState<string[]>(['Weekly recipes', 'Pakistani food collections']);
  const [error, setError] = useState('');

  const toggle = (value: string) =>
    setPreferences((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = emailSchema.safeParse(email.trim());
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    if (preferences.length === 0) {
      setError('Choose at least one kind of letter.');
      return;
    }
    setError('');
    subscribe(email.trim(), preferences);
    navigate('/newsletter/success');
  };

  return (
    <>
      <Seo
        title="Newsletter · The ZA’IKA Letter"
        description="Subscribe to the ZA’IKA Letter for weekly recipes, Pakistani food collections, desserts, seasonal recommendations and cooking tips."
        path="/newsletter"
      />
      <PageHero
        eyebrow="The letter"
        title="Subscribe to ZA’IKA"
        urdu="ذائقہ کا خط"
        description="One considered email a week: recipes worth cooking, a story or guide, and whatever is in season."
        tone="compact"
      />
      <div className="container newsletter-page">
        <div className="newsletter-page__copy">
          <p className="eyebrow">What you get</p>
          <h2 className="display-heading">A letter from the kitchen, not a funnel.</h2>
          <ul>
            <li>New recipes, with the notes that did not fit on the recipe page.</li>
            <li>Seasonal collections for Ramadan, Eid and the winter kitchen.</li>
            <li>Occasional dessert dispatches and ingredient guides.</li>
            <li>No daily drip. One letter a week, and you can leave whenever you like.</li>
          </ul>
          <p className="newsletter-page__note">
            <Mail size={14} aria-hidden="true" /> This is a demonstration. Your subscription is stored in this browser
            only, and no email will ever be sent.
          </p>
        </div>
        <form className="newsletter-page__form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="newsletter-page-email">
              Email address
            </label>
            <input
              id="newsletter-page-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'newsletter-page-error' : undefined}
            />
          </div>
          <fieldset className="newsletter-page__preferences">
            <legend className="field-label">What would you like to receive?</legend>
            {preferenceOptions.map((option) => (
              <label key={option.id} className="newsletter-page__preference">
                <input
                  type="checkbox"
                  checked={preferences.includes(option.id)}
                  onChange={() => toggle(option.id)}
                />
                <span>
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>
              </label>
            ))}
          </fieldset>
          {error && (
            <p className="field-error" id="newsletter-page-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button button--solid">
            Subscribe (simulated)
          </button>
        </form>
      </div>
    </>
  );
}

export function NewsletterSuccessPage() {
  const newsletter = useAppStore((state) => state.newsletter);
  return (
    <>
      <Seo title="You are subscribed" description="Confirmation for the ZA’IKA newsletter demo." path="/newsletter/success" />
      <div className="container newsletter-success">
        <CheckCircle2 size={40} aria-hidden="true" />
        <p className="eyebrow">The letter</p>
        <h1>{newsletter.subscribed ? 'You are on the list.' : 'Nothing to confirm yet.'}</h1>
        {newsletter.subscribed ? (
          <>
            <p>
              Saved for <strong>{newsletter.email}</strong> with {newsletter.preferences.length} preference
              {newsletter.preferences.length === 1 ? '' : 's'}: {newsletter.preferences.join(', ')}.
            </p>
            <p className="newsletter-success__note">
              This is a demonstration: no confirmation email has been sent, and no future email will be. Your
              subscription lives in this browser’s local storage and disappears if you clear it.
            </p>
            <div className="newsletter-success__actions">
              <Link className="button button--solid" to="/newsletter/preferences">
                Edit preferences
              </Link>
              <Link className="button button--outline" to="/recipes">
                Browse recipes
              </Link>
            </div>
          </>
        ) : (
          <>
            <p>No subscription was found in this browser.</p>
            <Link className="button button--solid" to="/newsletter">
              Go to the newsletter page
            </Link>
          </>
        )}
      </div>
    </>
  );
}

export function NewsletterPreferencesPage() {
  const newsletter = useAppStore((state) => state.newsletter);
  const update = useAppStore((state) => state.updateNewsletterPreferences);
  const [preferences, setPreferences] = useState<string[]>(newsletter.preferences);
  const [saved, setSaved] = useState(false);

  const toggle = (value: string) =>
    setPreferences((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));

  return (
    <>
      <Seo title="Newsletter preferences" description="Manage your ZA’IKA newsletter preferences." path="/newsletter/preferences" />
      <div className="container newsletter-preferences">
        <p className="eyebrow">The letter</p>
        <h1>Your preferences</h1>
        {newsletter.subscribed ? (
          <p>
            For <strong>{newsletter.email}</strong>. Changes are saved locally in this browser.
          </p>
        ) : (
          <p>
            You are not subscribed yet. You can still set preferences, but they will only be stored once you{' '}
            <Link className="inline-link" to="/newsletter">
              subscribe
            </Link>
            .
          </p>
        )}
        <fieldset className="newsletter-page__preferences">
          <legend className="field-label">What would you like to receive?</legend>
          {preferenceOptions.map((option) => (
            <label key={option.id} className="newsletter-page__preference">
              <input type="checkbox" checked={preferences.includes(option.id)} onChange={() => toggle(option.id)} />
              <span>
                <strong>{option.title}</strong>
                <small>{option.description}</small>
              </span>
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          className="button button--solid"
          onClick={() => {
            update(preferences);
            setSaved(true);
          }}
        >
          Save preferences
        </button>
        {saved && (
          <p role="status" className="newsletter-preferences__status">
            Preferences saved in this browser. No email will be sent.
          </p>
        )}
      </div>
    </>
  );
}
