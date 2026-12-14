export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalPageData {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  ownershipStatement?: string;
}

export const legalPages: LegalPageData[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: '12 March 2026',
    intro:
      'ZA\'IKA is a purely local demonstration website. There is no account system, no backend and no tracking. This policy explains exactly what your browser stores and what it does not.',
    sections: [
      {
        heading: 'What we store',
        paragraphs: [
          'Everything you do here is stored on your own device. We do not receive it, and we cannot read it.',
        ],
        list: [
          'LocalStorage under the key “zaika-app”: your theme, saved recipes, checked ingredients, recent searches, meal plan, shopping list and simulated newsletter preferences.',
          'IndexedDB under the database “zaika-kitchen”: kitchen notes and any dish photos you attach to a recipe. Photos never leave your device.',
          'No cookies are set by ZA\'IKA itself.',
        ],
      },
      {
        heading: 'What we do not collect',
        paragraphs: [
          'No names, addresses, payment details, location data or behavioural analytics. The newsletter and contact forms are simulated: they do not send anything to a server. We do not sell or share personal data, because we do not hold any.',
        ],
      },
      {
        heading: 'Third-party requests',
        paragraphs: [
          'The site loads typefaces from Google Fonts. That request is made to Google\'s servers, which may receive your IP address and browser details under their own privacy policy. Nothing else is loaded from a third party. If you prefer, the fonts can be self-hosted, and the site works without them.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can delete everything by clearing site data for this domain in your browser settings. Saved recipes, notes and preferences will be removed. Because there is no server, there is nothing to delete elsewhere and no request to make.',
        ],
      },
      {
        heading: 'Children and changes',
        paragraphs: [
          'The site is not directed at children under 13 and collects nothing from anyone. If this policy changes, the date at the top will change with it.',
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    updated: '12 March 2026',
    intro:
      'These terms govern your use of ZA\'IKA. By browsing the site you accept them. It is a demonstration publication, and the terms reflect that.',
    sections: [
      {
        heading: 'The service',
        paragraphs: [
          'ZA\'IKA is provided as-is for personal, informational and educational use. It is a frontend demonstration: no orders, accounts, payments or real subscriptions exist. We may change or remove content at any time.',
        ],
      },
      {
        heading: 'Acceptable use',
        paragraphs: ['You may browse, print recipes for your own kitchen, and share links. You may not:'],
        list: [
          'Republish substantial parts of the text or images as your own.',
          'Scrape or bulk-copy the content, or use it to train automated systems without written permission.',
          'Attempt to disrupt the site or impersonate ZA\'IKA or its contributors.',
          'Use the site for anything unlawful.',
        ],
      },
      {
        heading: 'No warranty',
        paragraphs: [
          'The content is provided without warranties of any kind. Cooking involves real risks (heat, knives, allergens, raw meat, pressure cookers) and you are responsible for how you cook. We do not guarantee that a recipe will work with your equipment, ingredients or water.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the fullest extent permitted by law, ZA\'IKA and its creator are not liable for indirect or consequential loss arising from use of the site, including any loss related to cooking outcomes, allergies or reliance on nutritional and cost estimates. Nothing here is medical or professional advice.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'Text, recipes, design and original visual assets belong to ZA\'IKA and its creator. See the Copyright and Licensing pages for details. Third-party trademarks, if referenced, remain the property of their owners.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: [
          'These terms are governed by the laws of Pakistan, with courts in Lahore having jurisdiction. Because this is a demonstration, the provision is illustrative rather than a live commercial arrangement.',
        ],
      },
    ],
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    updated: '12 March 2026',
    intro:
      'ZA\'IKA does not use advertising or analytics cookies. It uses browser storage instead, which you control. Here is exactly what is stored.',
    sections: [
      {
        heading: 'Cookies',
        paragraphs: [
          'None. The site does not set HTTP cookies of its own. Third-party font requests from Google Fonts do not set a ZA\'IKA cookie, though Google\'s own policies may apply to that request.',
        ],
      },
      {
        heading: 'LocalStorage (key: zaika-app)',
        paragraphs: ['This is a persistent key-value store in your browser, not a cookie. It contains:'],
        list: [
          'theme: “light” or “dark”',
          'savedRecipes: an array of recipe slugs',
          'checkedIngredients: ingredient IDs per recipe',
          'recentSearches: the last six search terms',
          'mealPlan: recipe slugs by day and meal',
          'shoppingList: your grocery items',
          'newsletter: the simulated email and preferences',
        ],
      },
      {
        heading: 'IndexedDB (database: zaika-kitchen)',
        paragraphs: [
          'Kitchen notes, including optional photo blobs, are stored here so that images can persist without filling LocalStorage. Nothing is transmitted.',
        ],
      },
      {
        heading: 'How to delete it',
        paragraphs: [
          'Clear site data for this domain in your browser settings, or use the “Clear list” and “Delete” controls within the site. There is no server-side copy to delete.',
        ],
      },
    ],
  },
  {
    slug: 'copyright',
    title: 'Copyright',
    updated: '12 March 2026',
    intro:
      'ZA\'IKA is an independent Pakistani food publication. This page explains what is protected and what you may do with it.',
    sections: [
      {
        heading: 'Ownership',
        paragraphs: [
          '© 2026 ZA\'IKA. All rights reserved. The ZA\'IKA name, wordmark, editorial text, recipe writing, page design, layout and original visual assets are the property of ZA\'IKA and its creator, Jawad Iftikhar, unless stated otherwise.',
        ],
      },
      {
        heading: 'What you may do',
        paragraphs: ['For personal, non-commercial use you may:'],
        list: [
          'Read, bookmark and print recipes for your own kitchen.',
          'Share links to pages on this site.',
          'Quote a short passage with attribution and a link.',
          'Cook the recipes, obviously. That is what they are for.',
        ],
      },
      {
        heading: 'What you may not do',
        paragraphs: [
          'You may not republish recipes or text in full, redistribute our images, use the content in a competing product, or include it in training datasets without written permission. Recipe ingredient lists are facts and methods are procedures; the way they are expressed here is our work, and it is protected.',
        ],
      },
      {
        heading: 'Third-party materials',
        paragraphs: [
          'Typefaces: Fraunces, Instrument Sans and Noto Nastaliq Urdu, licensed under the SIL Open Font License. Icons: Lucide, under the ISC licence. We claim no ownership of third-party trademarks, brand names or logos referenced for identification.',
        ],
      },
      {
        heading: 'Requests',
        paragraphs: ['For permission to reuse something, contact the editorial team through the contact page.'],
      },
    ],
  },
  {
    slug: 'licensing',
    title: 'Licensing',
    updated: '14 December 2026',
    intro:
      'The text, code and visual assets of ZA\'IKA are licensed as described below. Where we do not own a thing, we do not claim it.',
    ownershipStatement:
      'All original food photography, editorial imagery, artwork, graphics, and visual assets created specifically for ZA\'IKA are commissioned for this publication and are claimed as website assets by Jawad Iftikhar, the creator and owner of ZA\'IKA. These visual assets are protected by applicable intellectual property laws. Unauthorized copying, reproduction, redistribution, or commercial reuse is prohibited without prior written permission from the rights holder.',
    sections: [
      {
        heading: 'Editorial text and recipes',
        paragraphs: [
          '© ZA\'IKA / Jawad Iftikhar. All rights reserved. You may print a recipe for personal use and quote briefly with attribution. Republishing in full, commercial reuse or inclusion in another publication requires written permission.',
        ],
      },
      {
        heading: 'Application code',
        paragraphs: [
          'The application source code is open source under the MIT License. You may download, fork, modify and use the code in personal or commercial projects. The repository is at github.com/jawadiftikhar-dev/zaika-food-magazine.',
          'The MIT licence covers the code only. The ZA\'IKA name, wordmark, editorial text, recipes, article copy and photography are not covered and remain the property of Jawad Iftikhar. Replace them with your own brand, content and licensed imagery before launching your own site.',
        ],
      },
      {
        heading: 'Visual assets',
        paragraphs: [
          'Original photography, editorial imagery, graphics and decorative artwork created for ZA\'IKA are website assets owned by Jawad Iftikhar, as stated above. No stock photography is used. The images are included in the repository to demonstrate the design; they are not licensed for reuse in another publication or commercial website without written permission.',
        ],
      },
      {
        heading: 'Open-source dependencies',
        paragraphs: ['ZA\'IKA is built with open-source software. Their licences remain with their authors:'],
        list: [
          'React and React DOM · MIT',
          'React Router · MIT',
          'Framer Motion · MIT',
          'Lucide icons · ISC',
          'Zustand · MIT',
          'React Hook Form · MIT',
          'Zod · MIT',
          'Vite · MIT',
          'TypeScript · Apache-2.0',
          'Fraunces, Instrument Sans, Noto Nastaliq Urdu · SIL Open Font License',
        ],
      },
    ],
  },
  {
    slug: 'editorial-policy',
    title: 'Editorial Policy',
    updated: '12 March 2026',
    intro:
      'How ZA\'IKA decides what to publish, how we handle corrections, and how commercial content is disclosed.',
    sections: [
      {
        heading: 'Independence',
        paragraphs: [
          'Editorial content is written in the ZA\'IKA kitchen. Advertisers and partners have no say over recipes, reviews, rankings or stories. Sponsored content is written as sponsored content and clearly labelled.',
        ],
      },
      {
        heading: 'Sourcing and accuracy',
        paragraphs: [
          'We prefer primary sources: cooks, families, markets, historical texts and our own tested cooking. Where a claim is uncertain or contested, we say so. We do not invent statistics, quotes, awards or expert credentials.',
        ],
      },
      {
        heading: 'Demo data disclosure',
        paragraphs: [
          'This edition is a demonstration. Contributor profiles are fictional and labelled. Recipe ratings are seeded demo data, not real reader reviews. Nutrition figures and ingredient costs are clearly labelled illustrative estimates, not verified analysis or current market prices.',
        ],
      },
      {
        heading: 'Corrections',
        paragraphs: [
          'If a recipe does not work or a fact is wrong, tell us through the contact page with the page URL and what happened. Corrections are made to the page, and significant ones are noted with an updated date.',
        ],
      },
      {
        heading: 'Sponsored content and affiliate disclosure',
        paragraphs: [
          'Any sponsored article, recipe or partnership is labelled at the top of the page and in any associated social post. Affiliate links, if ever used, are disclosed in the same paragraph as the recommendation. We do not accept payment for positive reviews, and a commercial relationship never determines a ranking. In this demonstration edition there are no affiliate links and no live sponsorships.',
        ],
      },
      {
        heading: 'Health and nutrition',
        paragraphs: [
          'We avoid medical claims. General nutrition guidance is not a substitute for professional advice. Recipes may contain allergens, which are noted where relevant, but the reader remains responsible for checking ingredients.',
        ],
      },
    ],
  },
  {
    slug: 'recipe-disclaimer',
    title: 'Recipe Disclaimer',
    updated: '12 March 2026',
    intro:
      'A recipe is a guide, not a guarantee. Cooking involves heat, sharp tools, raw ingredients and allergens. Please use your judgement.',
    sections: [
      {
        heading: 'Cooking safety',
        paragraphs: [
          'Stoves, ovens, pressure cookers and hot oil can cause serious injury. Keep children away from hot pans, never leave frying oil unattended, and check that chicken, meat and fish are cooked through (poultry to at least 75°C at the thickest part).',
        ],
      },
      {
        heading: 'Allergies',
        paragraphs: [
          'Our recipes commonly use wheat, dairy, eggs, nuts, mustard, sesame and legumes, and may use shellfish or fish. Ingredient names are not a substitute for reading labels on packaged products. If you have a severe allergy, check every ingredient and its processing environment.',
        ],
      },
      {
        heading: 'Nutrition estimates',
        paragraphs: [
          'Calorie, protein, carbohydrate, fat and fibre figures are illustrative estimates calculated from ingredient quantities. They are not laboratory analysis, they do not account for how you cook, and they should not be used for medical decisions. If you are managing a condition, speak to a qualified professional.',
        ],
      },
      {
        heading: 'Cost estimates',
        paragraphs: [
          'Ingredient and recipe costs are given in Pakistani Rupees as clearly labelled illustrative demo estimates. Food prices vary by city, season, quality and retailer, and are not current market prices. Nothing on this site is a price quote.',
        ],
      },
      {
        heading: 'Equipment and substitutions',
        paragraphs: [
          'We test with ordinary home equipment, but every stove and oven is different. Adjust times and heat. When substituting, know what the ingredient was doing: acid, fat, structure or colour. The recipe notes explain the roles where it matters.',
        ],
      },
    ],
  },
];

export const getLegalPage = (slug: string): LegalPageData | undefined =>
  legalPages.find((page) => page.slug === slug);
