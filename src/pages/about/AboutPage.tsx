import { Link } from 'react-router-dom';
import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { Divider } from '../../components/shared/Divider';
import { images } from '../../lib/media';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About ZA’IKA"
        description="ZA’IKA is a premium Pakistani food publication: regional recipes, culinary heritage, editorial standards and a practical kitchen."
        path="/about"
        image={images.historyRegionalPakistaniCuisine}
      />
      <PageHero
        eyebrow="The publication"
        title="About ZA’IKA"
        urdu="ذائقہ"
        description="A Pakistani food magazine for people who cook, and for anyone who wants to understand what is on the table."
        image={images.historyRegionalPakistaniCuisine}
        imageAlt="An archival table of Pakistani spices, brass utensils and a map of the Indus region."
      />

      <section className="section container prose-layout" aria-labelledby="about-story-title">
        <div className="prose-layout__aside">
          <p className="eyebrow">01 · The story</p>
          <h2 id="about-story-title">It began with a recipe book that was never finished.</h2>
        </div>
        <div className="prose-layout__body">
          <p>
            ZA’IKA (ذائقہ, "taste") is a Pakistani food publication made for the way people actually cook: in home
            kitchens, with ingredients from the local bazaar, on stoves that run a little hot, for families with
            opinions. The name is Urdu, but the audience is anyone curious about the food of Pakistan.
          </p>
          <p>
            The magazine is organised around three ideas: that regional Pakistani food is not one cuisine, that a
            recipe is only useful if it is specific, and that food writing should be as careful with facts as it is
            generous with flavour. Read more in <Link className="inline-link" to="/our-kitchen">Our Kitchen</Link>.
          </p>
        </div>
      </section>

      <div className="container">
        <Divider />
      </div>

      <section className="section container about-mission" aria-labelledby="about-mission-title">
        <div>
          <p className="eyebrow">02 · The mission</p>
          <h2 id="about-mission-title" className="display-heading">
            Make good Pakistani food easier to cook, and harder to flatten.
          </h2>
        </div>
        <div className="about-mission__text">
          <p>
            There is no shortage of Pakistani recipes online. There is a shortage of precise ones: quantities that have
            been tested, times that reflect a real stove, regional attribution, and an honest account of where a dish
            comes from and how it varies.
          </p>
          <p>
            We also believe that food culture deserves serious writing. A biryani is a history lesson, a family
            argument, a set of techniques and a lunch. We try to treat it as all of those things.
          </p>
          <ul className="about-mission__values">
            <li>
              <strong>Specific over generic.</strong> A recipe should tell you what to do, not what to feel.
            </li>
            <li>
              <strong>Region before nation.</strong> Sindhi cooking is not Punjabi cooking with a different name.
            </li>
            <li>
              <strong>Honest about estimates.</strong> Nutrition, cost and ratings are labelled as estimates or demo
              data, never presented as market truth.
            </li>
            <li>
              <strong>No invented authority.</strong> Contributor profiles in this edition are clearly fictional.
            </li>
          </ul>
        </div>
      </section>

      <section className="section container about-philosophy" aria-labelledby="about-philosophy-title">
        <div className="about-philosophy__media">
          <img src={images.spiceMarket} alt="Open sacks of spices in a Pakistani market." loading="lazy" />
        </div>
        <div className="about-philosophy__text">
          <p className="eyebrow">03 · Culinary philosophy</p>
          <h2 id="about-philosophy-title">The spice is a grammar, not a costume.</h2>
          <p>
            Pakistani food is often described from the outside as “spicy”, which is a little like describing Italian
            food as “red”. The real character is in the balance: sour tomato against rich meat, yogurt against chili,
            whole spice against slow heat, sweet against salt.
          </p>
          <p>
            Our recipes try to explain that balance rather than just list ingredients. Where a dish has a regional
            variant, we say so. Where a restaurant version is different, we say that too.
          </p>
        </div>
      </section>

      <section className="section container about-heritage" aria-labelledby="about-heritage-title">
        <div className="about-heritage__text">
          <p className="eyebrow">04 · Heritage & standards</p>
          <h2 id="about-heritage-title">Cooking with attribution.</h2>
          <p>
            Pakistani cooking carries influences from the Indus valley, Central Asia, Persia, the Arab world, the
            Indian subcontinent and, more recently, the Americas. We try to name those influences without making any
            one household feel like a footnote.
          </p>
          <p>
            Our editorial standards are simple: recipes are written and tested in a home kitchen, quantities are given
            in metric and household measures, and claims are kept to what we can actually support. We do not publish
            unsupported medical claims, invented reviews or fake endorsements. See our{' '}
            <Link className="inline-link" to="/editorial-policy">
              editorial policy
            </Link>{' '}
            and{' '}
            <Link className="inline-link" to="/recipe-disclaimer">
              recipe disclaimer
            </Link>
            .
          </p>
        </div>
        <div className="about-heritage__media">
          <img src={images.chai} alt="A cup of chai with cardamom and a teapot on a wooden table." loading="lazy" />
        </div>
      </section>

      <section className="section container about-cta">
        <div>
          <p className="eyebrow">05 · Come in</p>
          <h2 className="display-heading">The kitchen is open.</h2>
          <p>Start with a recipe, read a story, or plan the week.</p>
        </div>
        <div className="about-cta__links">
          <Link className="button button--solid" to="/recipes">
            Browse recipes
          </Link>
          <Link className="button button--outline" to="/contact">
            Contact the magazine
          </Link>
        </div>
      </section>
    </>
  );
}
