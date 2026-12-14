import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';

const contactSchema = z.object({
  name: z.string().min(2, 'Please tell us your name.'),
  email: z.string().email('That email address does not look right.'),
  subject: z.string().min(1, 'Choose a subject.'),
  message: z.string().min(20, 'A little more detail, please: at least 20 characters.'),
});

type ContactValues = z.infer<typeof contactSchema>;

const subjects = [
  'General question',
  'Recipe help or an error',
  'Story or ingredient guide',
  'Partnership or advertising',
  'Press',
  'Careers',
  'Something else',
];

export function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ContactValues>({
    defaultValues: { name: '', email: '', subject: subjects[0], message: '' },
  });
  const [ticket, setTicket] = useState<{ name: string; subject: string } | null>(null);

  const onSubmit = async (values: ContactValues) => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactValues;
        setError(field, { message: issue.message });
      }
      return;
    }
    // Simulated submission: nothing leaves the browser.
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    setTicket({ name: parsed.data.name, subject: parsed.data.subject });
    reset({ name: '', email: '', subject: subjects[0], message: '' });
  };

  return (
    <>
      <Seo
        title="Contact ZA’IKA"
        description="Get in touch with the ZA’IKA editorial team about recipes, corrections, partnerships or press."
        path="/contact"
      />
      <PageHero
        eyebrow="Say hello"
        title="Contact"
        urdu="رابطہ"
        description="Questions, corrections, recipe problems, partnership ideas or a strong opinion about biryani. All of it is welcome."
        tone="compact"
      />

      <div className="container contact">
        <div className="contact__form-wrap">
          <p className="eyebrow">The form</p>
          <h2 className="section-title">Write to the kitchen</h2>
          {ticket ? (
            <div className="contact__confirmation" role="status">
              <CheckCircle2 size={28} aria-hidden="true" />
              <h3>Thank you, {ticket.name}.</h3>
              <p>
                Your message about “{ticket.subject}” has been received by the demo form. This site has no backend, so
                nothing was actually sent, and no email will follow.
              </p>
              <button type="button" className="button button--outline" onClick={() => setTicket(null)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="contact-form__row">
                <div className="field">
                  <label className="field-label" htmlFor="contact-name">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    {...register('name')}
                  />
                  {errors.name && <p className="field-error">{errors.name.message}</p>}
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="contact-email">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                  />
                  {errors.email && <p className="field-error">{errors.email.message}</p>}
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-subject">
                  Subject
                </label>
                <select id="contact-subject" {...register('subject')}>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject && <p className="field-error">{errors.subject.message}</p>}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={7}
                  aria-invalid={Boolean(errors.message)}
                  {...register('message')}
                />
                {errors.message && <p className="field-error">{errors.message.message}</p>}
                <p className="field-hint">Please include the recipe name and what happened if you are reporting a problem.</p>
              </div>
              <div className="contact-form__foot">
                <button type="submit" className="button button--solid" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </button>
                <p>This is a simulated form. Messages are not delivered anywhere.</p>
              </div>
            </form>
          )}
        </div>

        <aside className="contact__aside">
          <div>
            <p className="eyebrow">Editorial</p>
            <p>
              <Mail size={14} aria-hidden="true" /> editorial@zaika.example
            </p>
            <p className="contact__aside-note">A demonstration address. It does not receive email.</p>
          </div>
          <div>
            <p className="eyebrow">The magazine</p>
            <p>
              <MapPin size={14} aria-hidden="true" /> Lahore, Pakistan
            </p>
            <p className="contact__aside-note">We do not have a public office address in this demo edition.</p>
          </div>
          <div>
            <p className="eyebrow">Response time</p>
            <p>We aim to reply within a few days. Recipe corrections get priority.</p>
          </div>
          <div>
            <p className="eyebrow">Before you write</p>
            <p>
              Check the recipe’s notes and FAQs first: most questions about rice, yogurt splitting and timing are
              answered there.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
