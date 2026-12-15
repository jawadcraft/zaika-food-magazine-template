import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Code2,
  Download,
  GitBranch,
  Mail,
  MessageCircle,
  Palette,
  Search,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { images } from '../../lib/media';
import { CONTACT, GITHUB_DOWNLOAD_URL, GITHUB_URL, SITE_URL } from '../../lib/site';
import { recipes } from '../../data/recipes';
import { articles } from '../../data/articles';

const features = [
  {
    icon: UtensilsCrossed,
    title: `${recipes.length} complete recipes`,
    text: 'Every recipe has ingredients, tested-style steps, scaling, cost estimates, tips and a printable layout.',
  },
  {
    icon: BookOpen,
    title: `${articles.length} editorial stories`,
    text: 'Food culture, cooking guides and ingredient notes, with author pages and article layouts.',
  },
  {
    icon: Search,
    title: 'Search, filters and indexes',
    text: 'A browser-side search, grid/list recipe index, region and category pages, and seasonal collections.',
  },
  {
    icon: CalendarDays,
    title: 'Kitchen tools included',
    text: 'A seven-day meal planner, merged shopping list, serving scaler, cooking timer and unit converter.',
  },
  {
    icon: Palette,
    title: 'A real design system',
    text: 'CSS tokens, Fraunces and Instrument Sans, dark mode, Urdu script, arch photography and three megamenus.',
  },
  {
    icon: Smartphone,
    title: 'Responsive and accessible',
    text: 'Tested from 360px to 1920px, keyboard-friendly, reduced-motion aware, with visible focus states and AA contrast.',
  },
  {
    icon: Sparkles,
    title: 'SEO foundation',
    text: 'Unique titles and descriptions, canonical URLs, JSON-LD recipes, sitemap, robots.txt and a GitHub Pages fallback.',
  },
  {
    icon: ShoppingBasket,
    title: 'No backend required',
    text: 'Saved recipes, plans, lists and notes use localStorage and IndexedDB. Deploy it as static files anywhere.',
  },
];

const faqs = [
  {
    q: 'Is this website really free to download?',
    a: 'Yes. The complete source code is published on GitHub and can be downloaded as a zip or cloned. The code is licensed under the MIT License, so you can use it for a personal or commercial website.',
  },
  {
    q: 'Can I use the ZA’IKA name, recipes and photographs?',
    a: 'No. The ZA’IKA name, wordmark, editorial text and photography are demonstration assets owned by Jawad Iftikhar. Replace them with your own brand, copy and imagery before you publish your site. The code and layout are free to adapt under the MIT License.',
  },
  {
    q: 'What do I need to run it?',
    a: 'Node.js 20 or newer and npm. Run npm install, then npm run dev. Build with npm run build. There is no database, API key or paid service to configure.',
  },
  {
    q: 'Can I use it for a restaurant website?',
    a: 'Yes. The recipe pages, menus, food stories, search, planner and design system can be adapted for a restaurant, cafe, bakery, food blog or food magazine.',
  },
  {
    q: 'Does it work on GitHub Pages?',
    a: 'Yes. The repository includes a GitHub Actions workflow that builds and deploys the site to GitHub Pages, including a 404 fallback for client-side routes. If you publish at a project URL instead of a custom domain, set VITE_BASE to your repository path.',
  },
  {
    q: 'Can you customise it for me?',
    a: 'Yes. I am available for freelance work: custom design, content migration, integrations, performance, SEO and full builds. Contact me through jawadiftikhar.com, email or WhatsApp.',
  },
];

export function FreeTemplatePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        name: 'ZA’IKA — Free Pakistani Food Magazine Website Template',
        description:
          'A free open-source food magazine and restaurant website template built with React, TypeScript and Vite. Includes 67 recipes, 20 stories, search, filters, meal planner and shopping list.',
        url: `${SITE_URL}free-website-template`,
        codeRepository: GITHUB_URL,
        license: 'https://opensource.org/licenses/MIT',
        programmingLanguage: ['TypeScript', 'CSS', 'HTML'],
        runtimePlatform: 'React 19, Vite 8',
        author: { '@type': 'Person', name: 'Jawad Iftikhar', url: CONTACT.website },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: GITHUB_DOWNLOAD_URL,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
      {
        '@type': 'ProfessionalService',
        name: 'Jawad Iftikhar — Web Design & Development',
        description:
          'Custom website design and development, including premium frontends, content platforms and full integrations.',
        url: CONTACT.website,
        email: CONTACT.email,
        telephone: '+923076987496',
        sameAs: [CONTACT.projects, GITHUB_URL],
        founder: { '@type': 'Person', name: 'Jawad Iftikhar' },
        areaServed: 'Worldwide',
      },
    ],
  };

  return (
    <>
      <Seo
        title="Free Food Magazine Website Template (React + Vite) — ZA’IKA"
        description="Download ZA’IKA free: a complete Pakistani food magazine and restaurant website template built with React, TypeScript and Vite. 67 recipes, 20 stories, meal planner, search, SEO, dark mode and a full design system. Fork it and make it yours."
        path="/free-website-template"
        image={images.templatePreview}
        keywords="free website template, free food magazine template, free restaurant website template, react restaurant template, open source recipe website, free recipe blog template, Vite React template, Pakistani food website template, download website template"
        jsonLd={schema}
      />

      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Free Website Template' }]} />
      </div>

      <PageHero
        eyebrow="Free download · Open source"
        title="A free food magazine website, ready to make yours."
        description="ZA’IKA is a complete React + TypeScript food publication template: recipes, stories, categories, search, a meal planner, a shopping list and a full design system. Download the code, fork it, replace the content and launch your own site. No backend, no subscriptions, no licence fee for the code."
        tone="compact"
      >
        <div className="template-actions">
          <a className="button button--solid" href={GITHUB_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
            Download the code <Download size={15} aria-hidden="true" />
          </a>
          <a className="button button--outline" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            View on GitHub <GitBranch size={15} aria-hidden="true" />
          </a>
        </div>
        <p className="template-hero-note">MIT-licensed code · React 19 · TypeScript · Vite · No backend</p>
      </PageHero>

      <div className="container">
        <figure className="template-preview">
          <img
            src={images.templatePreview}
            alt="Screenshot of the ZA’IKA food magazine website template homepage."
            width={1200}
            height={833}
            loading="eager"
          />
          <figcaption>
            The included homepage: a complete editorial system, not a one-page mockup.
          </figcaption>
        </figure>
      </div>

      <section className="template-section container" aria-labelledby="template-inside-title">
        <header className="template-section__head">
          <div>
            <p className="eyebrow">What is inside</p>
            <h2 id="template-inside-title">A complete publication, not a starter screen.</h2>
          </div>
          <p>
            Every page, state and tool is already built. Use the whole magazine or pull out the parts you need.
            The content is replaceable; the structure, responsive behaviour and design system are ready.
          </p>
        </header>
        <div className="template-features">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article className="template-feature" key={feature.title}>
                <span className="template-feature__icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="template-stack" aria-labelledby="template-stack-title">
        <div className="container template-stack__inner">
          <div>
            <p className="eyebrow">The stack</p>
            <h2 id="template-stack-title">Modern, quick, and easy to change.</h2>
            <p>
              No CMS lock-in, no page builder, no hidden API bill. The stack is deliberately small: React and
              TypeScript for the interface, vanilla CSS with tokens for the visual system, and browser storage for
              anything personal.
            </p>
          </div>
          <ul className="template-stack__list">
            <li>React 19</li>
            <li>TypeScript</li>
            <li>Vite 8</li>
            <li>React Router 7</li>
            <li>CSS custom properties</li>
            <li>Framer Motion</li>
            <li>Zustand</li>
            <li>React Hook Form</li>
            <li>Zod</li>
            <li>Lucide</li>
            <li>LocalStorage + IndexedDB</li>
            <li>GitHub Pages ready</li>
          </ul>
        </div>
      </section>

      <section className="template-section container" aria-labelledby="template-use-title">
        <header className="template-section__head">
          <div>
            <p className="eyebrow">Who it is for</p>
            <h2 id="template-use-title">One template, four useful starting points.</h2>
          </div>
          <p>
            The content architecture is flexible enough for a food business, a publication, a personal recipe
            archive or a portfolio piece. Replace the brand and make it your own.
          </p>
        </header>
        <div className="template-uses">
          <article>
            <span>01</span>
            <h3>Restaurant or cafe</h3>
            <p>Menus, dishes, chef stories and a practical guide to what is on the table.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Recipe blog</h3>
            <p>Tested recipes, categories, search, saves, scaling and a weekly newsletter.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Food magazine</h3>
            <p>Editorial stories, contributor profiles, guides and long-form food culture.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Portfolio or demo</h3>
            <p>A polished frontend case study with real interactions, accessible states and SEO.</p>
          </article>
        </div>
      </section>

      <section className="template-run" aria-labelledby="template-run-title">
        <div className="container template-run__inner">
          <div>
            <p className="eyebrow">Get started</p>
            <h2 id="template-run-title">Run it in four commands.</h2>
            <p>
              Clone the repository, install the dependencies and start Vite. The full setup, deployment notes and
              customisation guide are in the README.
            </p>
            <a className="button button--saffron" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              Open the repository <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <pre className="template-code" aria-label="Installation commands">
            <code>
              git clone {GITHUB_URL}.git{'\n'}
              cd zaika-food-magazine-template{'\n'}
              npm install{'\n'}
              npm run dev
            </code>
          </pre>
        </div>
      </section>

      <section className="template-section container" aria-labelledby="template-licence-title">
        <header className="template-section__head">
          <div>
            <p className="eyebrow">Before you launch</p>
            <h2 id="template-licence-title">Use the code. Replace the brand.</h2>
          </div>
          <p>
            The code is MIT-licensed. The ZA’IKA name, editorial text, recipes and photography are demonstration
            assets and remain the property of Jawad Iftikhar. Replace them with your own content and imagery before
            publishing.
          </p>
        </header>
        <div className="template-licence">
          <div>
            <h3><Code2 size={16} aria-hidden="true" /> Free for personal and commercial projects</h3>
            <p>Fork, modify, restyle and deploy the code. Attribution is appreciated but not required by the licence.</p>
          </div>
          <div>
            <h3><Palette size={16} aria-hidden="true" /> Visual assets are excluded</h3>
            <p>Commission or license your own photography. The included images are here to demonstrate the layout.</p>
          </div>
          <div>
            <h3><GitBranch size={16} aria-hidden="true" /> Keep the credits honest</h3>
            <p>Do not present ZA’IKA or Jawad Iftikhar’s work as another designer’s original portfolio piece.</p>
          </div>
        </div>
      </section>

      <section className="template-hire" aria-labelledby="template-hire-title">
        <div className="container template-hire__inner">
          <div>
            <p className="eyebrow">Work with the developer</p>
            <h2 id="template-hire-title">Want this customised — or a website built from scratch?</h2>
            <p>
              I’m Jawad Iftikhar, the designer and developer behind ZA’IKA. I build premium, responsive websites
              with careful design systems, real integrations and clean frontend code. If you want this template
              adapted for your brand, integrated with your tools or designed from the ground up, I’m available for
              freelance work.
            </p>
            <div className="template-hire__actions">
              <a className="button button--saffron" href={CONTACT.hire} target="_blank" rel="noopener noreferrer">
                Hire me <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="button button--outline" href={CONTACT.projects} target="_blank" rel="noopener noreferrer">
                See my projects <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className="template-contact">
            <p className="eyebrow">Start a conversation</p>
            <a href={`mailto:${CONTACT.email}`}>
              <Mail size={16} aria-hidden="true" />
              {CONTACT.email}
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" />
              {CONTACT.phone}
            </a>
            <a href={CONTACT.hire} target="_blank" rel="noopener noreferrer">
              <ArrowUpRight size={16} aria-hidden="true" />
              jawadiftikhar.com
            </a>
            <Link to="/contact">
              <ArrowRight size={16} aria-hidden="true" />
              Use the ZA’IKA contact form
            </Link>
          </aside>
        </div>
      </section>

      <section className="template-section container template-faq" aria-labelledby="template-faq-title">
        <header className="template-section__head">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="template-faq-title">Before you download.</h2>
          </div>
          <p>Short answers to the things people usually ask before forking a template.</p>
        </header>
        <div className="template-faq__list">
          {faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
        <div className="template-cta">
          <p>Ready to make it yours?</p>
          <a className="button button--solid" href={GITHUB_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
            Download ZA’IKA free <Download size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
