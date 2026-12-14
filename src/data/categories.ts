import type { Category } from '../types';
import { images } from '../lib/media';

export const categories: Category[] = [
  {
    slug: 'pakistani-food',
    title: 'Pakistani Food',
    urdu: 'پاکستانی کھانا',
    description:
      'The recipes, regions and rituals of Pakistani cooking: from the Punjabi tawa to the Sindhi rice pot and the Pashtun grill.',
    image: images.categoryPakistaniFood,
    kind: 'cuisine',
    index: 1,
  },
  {
    slug: 'punjabi',
    title: 'Punjabi Cuisine',
    urdu: 'پنجابی',
    description:
      'Wheat, ghee and slow-cooked gravies: the generous cooking of Lahore, Multan and the central plains.',
    image: images.categoryPunjabi,
    kind: 'region',
    parentSlug: 'pakistani-food',
    index: 2,
  },
  {
    slug: 'sindhi',
    title: 'Sindhi Cuisine',
    urdu: 'سنڌي',
    description:
      'Rice, fish, sorghum and sour notes: the robust home cooking of Sindh, from Hyderabad to the Indus delta.',
    image: images.categorySindhi,
    kind: 'region',
    parentSlug: 'pakistani-food',
    index: 3,
  },
  {
    slug: 'balochi',
    title: 'Balochi Cuisine',
    urdu: 'بلوچی',
    description:
      'Fire, sand and patience: long-roasted meats, flatbreads and the sparse, deeply flavoured cooking of Balochistan.',
    image: images.categoryBalochi,
    kind: 'region',
    parentSlug: 'pakistani-food',
    index: 4,
  },
  {
    slug: 'pashtun',
    title: 'Pashtun Cuisine',
    urdu: 'پشتون',
    description:
      'Charcoal grills, lamb, cornmeal breads and kebabs from Khyber Pakhtunkhwa, cooked with directness and restraint.',
    image: images.categoryPashtun,
    kind: 'region',
    parentSlug: 'pakistani-food',
    index: 5,
  },
  {
    slug: 'kashmiri',
    title: 'Kashmiri Cuisine',
    urdu: 'کشمیری',
    description:
      'Mountain cooking shaped by cold winters: mutton, saffron, dried chillies and deep, aromatic gravies.',
    image: images.categoryKashmiri,
    kind: 'region',
    parentSlug: 'pakistani-food',
    index: 6,
  },
  {
    slug: 'biryani',
    title: 'Biryani & Rice',
    urdu: 'بریانی',
    description:
      'Layered rice, saffron, whole spices and the endless regional arguments about the right way to make biryani.',
    image: images.categoryBiryani,
    kind: 'category',
    parentSlug: 'pakistani-food',
    index: 7,
  },
  {
    slug: 'curries',
    title: 'Curries & Karahi',
    urdu: 'کڑاہی',
    description:
      'Handi, karahi and slow-braised curries: the gravy work at the centre of the Pakistani table.',
    image: images.categoryCurries,
    kind: 'category',
    parentSlug: 'pakistani-food',
    index: 8,
  },
  {
    slug: 'bbq',
    title: 'BBQ & Grills',
    urdu: 'بار بی کیو',
    description:
      'Charcoal, kebab skewers and tikka marinades, with notes on translating the grill to a home kitchen.',
    image: images.categoryBbq,
    kind: 'category',
    parentSlug: 'pakistani-food',
    index: 9,
  },
  {
    slug: 'street-food',
    title: 'Street Food',
    urdu: 'اسٹریٹ فوڈ',
    description:
      'Samosas, chaat, pakoras and the Karachi evening: the food of the bazaar, made at home.',
    image: images.categoryStreetFood,
    kind: 'category',
    parentSlug: 'pakistani-food',
    index: 10,
  },
  {
    slug: 'traditional-desserts',
    title: 'Traditional Desserts',
    urdu: 'مٹھائی',
    description:
      'Kheer, gulab jamun, halwa and the sweet course of Eid, weddings and ordinary Sundays.',
    image: images.categoryTraditionalDesserts,
    kind: 'category',
    parentSlug: 'pakistani-food',
    index: 11,
  },
  {
    slug: 'breakfast',
    title: 'Breakfast',
    urdu: 'ناشتہ',
    description: 'Halwa puri, parathas, chana and eggs: the morning table, sweet and savoury.',
    image: images.categoryBreakfast,
    kind: 'category',
    index: 12,
  },
  {
    slug: 'lunch-dinner',
    title: 'Lunch & Dinner',
    urdu: 'دوپہر اور رات کا کھانا',
    description: 'Complete meals for the middle and end of the day, Pakistani and international.',
    image: images.categoryLunchDinner,
    kind: 'category',
    index: 13,
  },
  {
    slug: 'desserts',
    title: 'Desserts & Sweets',
    urdu: 'میٹھا',
    description: 'Traditional mithai, puddings, cakes and the occasional brownie.',
    image: images.categoryDesserts,
    kind: 'category',
    index: 14,
  },
  {
    slug: 'baking',
    title: 'Baking',
    urdu: 'بیکنگ',
    description: 'Tea cakes, breads, biscuits and pizza: measured, tested home baking.',
    image: images.categoryBaking,
    kind: 'category',
    index: 15,
  },
  {
    slug: 'healthy-food',
    title: 'Healthy Food',
    urdu: 'صحت بخش',
    description:
      'Balanced meals, bowls and vegetables, without unsupported health claims or joyless substitutions.',
    image: images.categoryHealthyFood,
    kind: 'category',
    index: 16,
  },
  {
    slug: 'drinks',
    title: 'Drinks',
    urdu: 'مشروبات',
    description: 'Chai, lassi, shakes and juices: what is poured alongside the food.',
    image: images.categoryDrinks,
    kind: 'category',
    index: 17,
  },
];

export const getCategory = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug);

export const regionCategories = categories.filter((category) => category.kind === 'region');
export const foodCategories = categories.filter((category) => category.kind === 'category');
