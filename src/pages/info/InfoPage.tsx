import { Link } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';

type InfoSlug = 'write-for-us' | 'submit-recipe' | 'advertise' | 'partnerships' | 'careers';

interface InfoContent {
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  cta: { label: string; to: string; note?: string };
}

const content: Record<InfoSlug, InfoContent> = {
  'write-for-us': {
    eyebrow: 'Contribute',
    title: 'Write For Us',
    description: 'Pitch a story about Pakistani food, cooking or food culture to ZA\'IKA.',
    intro:
      'We publish food writing with a point of view: reported stories, practical guides, ingredient histories and recipes with a real reason to exist. Pitches are welcome from anywhere; familiarity with the food is more important than a particular résumé.',
    sections: [
      {
        heading: 'What we are looking for',
        paragraphs: [],
        list: [
          'A specific story, not a general topic. “The last wood-fired naan bakery in Multan” beats “Pakistani bread”.',
          'Practical guides that explain a technique properly, with evidence from your own kitchen.',
          'Regional food writing with named places and named dishes, written with respect.',
          'Recipes that have been cooked at least twice, with exact quantities.',
        ],
      },
      {
        heading: 'What we do not publish',
        paragraphs: [
          'Unsupported medical or nutrition claims, invented personal histories, listicles without a point of view, or AI-generated articles passed off as original reporting. We also do not publish content that treats Pakistani cooking as a monolith or a novelty.',
        ],
      },
      {
        heading: 'How to pitch',
        paragraphs: [
          'Send a short pitch (150 to 250 words) with the idea, why you are the person to write it, and what you would report or cook. Include two writing samples and the region or cuisine you know best. We reply to every pitch, though not always quickly.',
          'This is a demonstration page: there is no live inbox behind the button. The guidance is real; the submission route is not.',
        ],
      },
    ],
    cta: { label: 'Use the contact form', to: '/contact', note: 'Choose “Story or ingredient guide”.' },
  },
  'submit-recipe': {
    eyebrow: 'Contribute',
    title: 'Submit a Recipe',
    description: 'Send a recipe to the ZA’IKA kitchen for consideration.',
    intro:
      'We consider family recipes, regional specialties and modern Pakistani cooking. The best submissions read the way a good recipe reads: clear, specific, and honest about where it came from.',
    sections: [
      {
        heading: 'What to send',
        paragraphs: [],
        list: [
          'The dish name in English, and an Urdu or Sindhi name if you have one.',
          'The region or household it comes from, and anything you know about its history.',
          'Exact ingredient quantities, including the size of the pan and the number of servings.',
          'Step-by-step instructions that include visual cues, not only timings.',
          'A short note on what usually goes wrong, and how you fix it.',
          'Photos of the finished dish if you have them. They must be yours.',
        ],
      },
      {
        heading: 'How the recipe is tested',
        paragraphs: [
          'Recipes that pass the first read are tested in the ZA\'IKA kitchen, adjusted, and tested again. You will be credited as the source. We may edit for clarity and standard measures, and we will always show you the final method before publication.',
        ],
      },
      {
        heading: 'Rights',
        paragraphs: [
          'You keep the copyright of your recipe text and photographs. By submitting, you confirm that the recipe and images are yours to share and that you consent to ZA\'IKA editing and publishing them with attribution. We do not accept recipes copied from other publications.',
        ],
      },
    ],
    cta: { label: 'Use the contact form', to: '/contact', note: 'Choose “Recipe help or an error” and paste the recipe.' },
  },
  advertise: {
    eyebrow: 'Commercial',
    title: 'Advertise',
    description: 'Reach home cooks and food readers with ZA\'IKA.',
    intro:
      'ZA\'IKA is read by people who cook: home cooks, students, food writers and families. Advertising in this demonstration edition is simulated; no inventory is actually sold.',
    sections: [
      {
        heading: 'Audience',
        paragraphs: [
          'Readers interested in Pakistani cuisine, recipe technique, food culture and kitchen tools, primarily in Pakistan and the wider South Asian diaspora.',
        ],
      },
      {
        heading: 'Formats',
        paragraphs: [],
        list: [
          'Display placements within the magazine pages.',
          'Sponsored recipe or guide, clearly labelled as sponsored.',
          'Newsletter features, simulated in this edition.',
          'Seasonal collection partnerships for Ramadan, Eid and wedding season.',
        ],
      },
      {
        heading: 'Our disclosure policy',
        paragraphs: [
          'All sponsored content is labelled. We do not accept payment for a positive review, and we do not hide commercial relationships. Products we would not use are not recommended, however much they cost.',
          'Rates, audience numbers and a media kit are invented in this demo edition; contact us for a conversation.',
        ],
      },
    ],
    cta: { label: 'Contact the team', to: '/contact', note: 'Choose “Partnership or advertising”.' },
  },
  partnerships: {
    eyebrow: 'Commercial',
    title: 'Partnerships',
    description: 'Work with ZA\'IKA on editorial, educational and community projects.',
    intro:
      'We partner with food businesses, publishers, schools and community kitchens on projects that respect the reader: recipe development, editorial series, events and ingredient education.',
    sections: [
      {
        heading: 'What we like',
        paragraphs: [],
        list: [
          'Ingredient education with a real producer, not a vague “collab”.',
          'Recipe development for a product that genuinely belongs in Pakistani cooking.',
          'Community cooking projects and food-literacy work.',
          'Editorial series with a clear point of view and an honest budget.',
        ],
      },
      {
        heading: 'What we decline',
        paragraphs: [
          'Anything that requires us to hide the commercial relationship, make unsupported health claims, or recommend a product we would not cook with. Sponsored content is always labelled.',
        ],
      },
      {
        heading: 'Get in touch',
        paragraphs: [
          'Tell us the idea, the audience, the timeline and the budget. Vague briefs get vague answers. This is a demonstration page; the form is simulated.',
        ],
      },
    ],
    cta: { label: 'Start a conversation', to: '/contact', note: 'Choose “Partnership or advertising”.' },
  },
  careers: {
    eyebrow: 'The magazine',
    title: 'Careers',
    description: 'Ways to work with the ZA\'IKA kitchen.',
    intro:
      'ZA\'IKA is a small editorial kitchen: writing, recipe development, photography direction and web. In this demonstration edition there are no real vacancies; the roles below describe the shape of the team.',
    sections: [
      {
        heading: 'Roles that exist in a publication like this',
        paragraphs: [],
        list: [
          'Recipe developer & tester · home kitchen, metric measures, meticulous notes.',
          'Editorial writer · food culture, history and reported stories.',
          'Photography director · original food photography and styling.',
          'Frontend engineer · React, TypeScript, accessible design systems.',
          'Community & partnerships · relationships with cooks, producers and shops.',
        ],
      },
      {
        heading: 'How to apply',
        paragraphs: [
          'If you would like to work with the team in future, send a short note, a CV and something you have made: a recipe, a story, a photograph, a site. Tell us what you would want to work on.',
          'We value people who cook, who read, and who can say clearly what they do not know. This demo page has no live hiring process.',
        ],
      },
    ],
    cta: { label: 'Write to the kitchen', to: '/contact', note: 'Choose “Careers”.' },
  },
};

export function InfoPage({ page }: { page: InfoSlug }) {
  const data = content[page];
  return (
    <>
      <Seo title={data.title} description={data.description} path={`/${page}`} />
      <PageHero eyebrow={data.eyebrow} title={data.title} description={data.intro} tone="compact" />
      <div className="container info-page">
        <div className="info-page__body">
          {data.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <aside className="info-page__aside">
          <p className="eyebrow">Next step</p>
          <p>{data.cta.note}</p>
          <Link className="button button--solid" to={data.cta.to}>
            {data.cta.label}
          </Link>
          <div className="info-page__related">
            <p className="eyebrow">Also useful</p>
            <Link className="text-link" to="/about">
              About ZA’IKA →
            </Link>
            <Link className="text-link" to="/editorial-policy">
              Editorial policy →
            </Link>
            <Link className="text-link" to="/advertise">
              Advertise →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
