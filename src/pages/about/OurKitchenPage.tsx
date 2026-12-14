import { Seo } from '../../components/shared/Seo';
import { PageHero } from '../../components/shared/PageHero';
import { images } from '../../lib/media';

export function OurKitchenPage() {
  return (
    <>
      <Seo
        title="Our Kitchen · How ZA’IKA Cooks"
        description="How ZA’IKA develops, tests and writes recipes, and what you can expect from every recipe on the site."
        path="/our-kitchen"
        image={images.kneadingDough}
      />
      <PageHero
        eyebrow="Behind the recipes"
        title="Our Kitchen"
        urdu="ہمارا باورچی خانہ"
        description="How we write, test and photograph the food, and what we will never pretend to know."
        image={images.kneadingDough}
        imageAlt="Hands kneading dough on a floured wooden surface."
      />

      <section className="section container kitchen-standards" aria-labelledby="standards-title">
        <div className="kitchen-standards__intro">
          <p className="eyebrow">The method</p>
          <h2 id="standards-title" className="display-heading">
            Every recipe gets the same six checks.
          </h2>
          <p>
            This is a demonstration publication, but the recipe-writing principles are real ones. Here is what a ZA’IKA
            recipe is supposed to do.
          </p>
        </div>
        <ol className="kitchen-standards__list">
          <li>
            <span>01</span>
            <div>
              <h3>Tested in a home kitchen</h3>
              <p>
                Not in a restaurant with a commercial burner. Times and heat levels reflect ordinary equipment, and we
                say when a pressure cooker or a heavy pot changes things.
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Written in order</h3>
              <p>
                Ingredients are grouped the way they are used (masala, rice, finishing), and each step says what to
                look for, not only how long to wait.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Attributed by region</h3>
              <p>
                When a dish belongs to Sindh, Punjab, Khyber Pakhtunkhwa, Balochistan or Kashmir, we say so. Where it is
                contested, we say that too.
              </p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <h3>Honest about estimates</h3>
              <p>
                Nutrition figures are clearly labelled illustrative estimates. Ingredient costs are demo estimates in
                PKR, not current market prices. Ratings in this edition are seeded demo data.
              </p>
            </div>
          </li>
          <li>
            <span>05</span>
            <div>
              <h3>Useful for real cooking</h3>
              <p>
                Adjustable servings, a checklist, a timer and a printable card. The tools exist because cooks use them,
                not to fill a page.
              </p>
            </div>
          </li>
          <li>
            <span>06</span>
            <div>
              <h3>No fabricated authority</h3>
              <p>
                Contributor profiles in this edition are fictional and labelled. There are no invented awards,
                endorsements or professional credentials.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="section kitchen-equipment" aria-labelledby="equipment-title">
        <div className="container kitchen-equipment__inner">
          <div>
            <p className="eyebrow">The kit</p>
            <h2 id="equipment-title">What is actually in the kitchen.</h2>
            <p>
              We are wary of long equipment lists. Most of this magazine can be cooked with a heavy pot, a wide pan, a
              sharp knife, a wooden board, a couple of bowls, a tawa and a tarka pan. A pressure cooker is a genuine
              shortcut for haleem and paya. A kitchen scale improves baking more than any gadget.
            </p>
            <ul>
              <li>Heavy-bottomed pot with a tight lid · for rice, nihari, haleem</li>
              <li>Wide heavy pan or karahi · for karahi, bhuna, tarkas</li>
              <li>Flat tawa · for roti, paratha, puri</li>
              <li>Pressure cooker · optional, useful for legumes and bone-in meat</li>
              <li>Digital scale · non-negotiable for baking</li>
              <li>Sharp knife · the only real essential</li>
            </ul>
          </div>
          <figure className="kitchen-equipment__media">
            <img src={images.spiceMarket} alt="Spice sacks and brass scales in a bazaar." loading="lazy" />
            <figcaption>Shop small, shop often, and buy spices where the turnover is high.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section container kitchen-values" aria-labelledby="kitchen-values-title">
        <p className="eyebrow">What we will not do</p>
        <h2 id="kitchen-values-title" className="display-heading">
          No fake facts, no stolen pictures, no invented grandmothers.
        </h2>
        <div className="kitchen-values__grid">
          <p>
            Every visual asset in this publication was created specifically for ZA’IKA. We do not use stock photography,
            scraped images or other people’s food pictures.
          </p>
          <p>
            We do not invent a family history for a dish. Where we do not know, we say we do not know. Where a recipe is
            a modern convenience version, we label it as one.
          </p>
          <p>
            We do not make health claims beyond what is generally understood, and we do not pretend that a recipe can
            cure anything. If you have a medical condition, speak to a professional, not a food blog.
          </p>
          <p>
            Prices change. Seasons change. Your grandmother’s recipe is probably better than ours. Cook it, adjust it,
            and make it yours.
          </p>
        </div>
      </section>
    </>
  );
}
