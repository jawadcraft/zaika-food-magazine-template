import type { Collection } from '../types';
import { images } from '../lib/media';

export const collections: Collection[] = [
  {
    slug: 'ramadan-iftar',
    title: 'The Ramadan Table',
    description:
      'Iftar dishes that balance comfort and nourishment: pakoras, fruit chaat, lentil soup, sherbet and a slow-cooked curry for later.',
    image: images.collectionRamadanIftar,
    season: 'Ramadan',
    recipeSlugs: ['pakora', 'dahi-bhalla', 'chana-masala', 'sheer-khurma', 'chicken-pulao', 'rice-kheer'],
  },
  {
    slug: 'eid-feasting',
    title: 'Eid, Set Out Properly',
    description:
      'The long table: biryani, kebabs, salan and something sweet for the people who arrive without warning.',
    image: images.collectionEidFeasting,
    season: 'Eid',
    recipeSlugs: ['beef-biryani', 'seekh-kebab', 'chicken-handi', 'ras-malai', 'gulab-jamun', 'zarda'],
  },
  {
    slug: 'winter-comfort',
    title: 'Winter, Slowly',
    description:
      'Ghee, greens, brassicas and slow meat: the food of cold mornings and early dark.',
    image: images.collectionWinterComfort,
    season: 'Winter',
    recipeSlugs: ['sarson-ka-saag', 'makki-ki-roti', 'beef-nihari', 'mutton-paya', 'gajar-ka-halwa', 'saag-gosht'],
  },
  {
    slug: 'summer-kitchen',
    title: 'The Summer Kitchen',
    description:
      'Lighter plates, cooling drinks and quick cooking for when the stove is the last place you want to be.',
    image: images.collectionSummerKitchen,
    season: 'Summer',
    recipeSlugs: ['chickpea-salad', 'cucumber-raita', 'grilled-chicken-bowl', 'mango-lassi', 'overnight-oats', 'baked-fish-tikka'],
  },
  {
    slug: 'wedding-season',
    title: 'Wedding Season',
    description:
      'The dishes that arrive on enormous platters: biryani, nihari, korma-style handi and kheer.',
    image: images.collectionWeddingSeason,
    season: 'Winter & spring',
    recipeSlugs: ['sindhi-biryani', 'beef-nihari', 'chicken-handi', 'shahi-tukray', 'rice-kheer', 'seekh-kebab'],
  },
  {
    slug: 'weeknight-30',
    title: 'Weeknight 30',
    description: 'Dinner in half an hour, with ingredients you probably already have.',
    image: images.collectionWeeknight30,
    recipeSlugs: ['chicken-karahi', 'daal-chawal', 'chana-masala', 'spaghetti-aglio-e-olio', 'masala-omelette', 'palak-dal'],
  },
  {
    slug: 'budget-feasts',
    title: 'Rs. 500 Feasts',
    description: 'Filling, generous cooking where cost is part of the design, not an afterthought.',
    image: images.collectionBudgetFeasts,
    recipeSlugs: ['daal-chawal', 'chana-masala', 'aloo-gosht', 'pakora', 'aloo-paratha', 'chana-breakfast'],
  },
  {
    slug: 'desi-breakfast',
    title: 'The Desi Breakfast',
    description: 'The morning spread, from halwa puri to Anda Paratha and a proper pot of chai.',
    image: images.collectionDesiBreakfast,
    recipeSlugs: ['halwa-puri', 'anda-paratha', 'aloo-paratha', 'masala-omelette', 'anda-bhurji', 'chana-breakfast'],
  },
  {
    slug: 'chai-time',
    title: 'Chai Time',
    description: 'Tea and something small to go with it: biscuits, pakoras, cake, samosas.',
    image: images.collectionChaiTime,
    recipeSlugs: ['pakistani-tea-cake', 'butter-cookies', 'pakora', 'samosa', 'chocolate-chip-cookies', 'masala-chai'],
  },
  {
    slug: 'biryani-index',
    title: 'The Biryani Index',
    description: 'Every biryani we have cooked, from Sindhi to Karachi chicken, with notes on what changes.',
    image: images.collectionBiryaniIndex,
    recipeSlugs: ['chicken-biryani', 'beef-biryani', 'sindhi-biryani', 'chicken-pulao'],
  },
  {
    slug: 'vegetarian-table',
    title: 'The Vegetarian Table',
    description: 'Meatless dishes with enough weight to carry the meal on their own.',
    image: images.collectionVegetarianTable,
    recipeSlugs: ['chana-masala', 'daal-chawal', 'palak-dal', 'chickpea-salad', 'aloo-paratha', 'pakora'],
  },
  {
    slug: 'beginners-kitchen',
    title: 'First Kitchen',
    description: 'The recipes to learn first: a pot of dal, a proper omelette, rice you can trust, one good cake.',
    image: images.collectionBeginnersKitchen,
    recipeSlugs: ['daal-chawal', 'masala-omelette', 'chicken-pulao', 'pakistani-tea-cake', 'chana-masala', 'cucumber-raita'],
  },
];

export const getCollection = (slug: string): Collection | undefined =>
  collections.find((collection) => collection.slug === slug);
