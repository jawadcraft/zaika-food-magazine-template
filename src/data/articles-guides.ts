import type { Article } from '../types';
import { images } from '../lib/media';

export const guideArticles: Article[] = [
  {
    id: 'perfect-basmati-rice',
    slug: 'how-to-cook-perfect-basmati-rice',
    title: 'How to Cook Perfect Basmati Rice',
    dek: 'Soaking, par-boiling and the one measurement that matters more than any timer.',
    category: 'Cooking Tips',
    authorId: 'amina-raza',
    publishedAt: '2026-01-04',
    readMinutes: 6,
    image: images.basmatiRiceGuide,
    tags: ['rice', 'basmati', 'technique', 'biryani'],
    seo: {
      title: 'How to Cook Perfect Basmati Rice',
      description:
        'A practical guide to soaking, par-boiling and finishing basmati rice for biryani, pulao and plain rice.',
    },
    sections: [
      {
        paragraphs: [
          'Basmati is not a difficult rice, but it is an unforgiving one. It gives you two chances: the soak and the boil. After that, you are only managing the steam. The good news is that the rules are simple and the same whether you are making plain rice, pulao or the rice layer of a biryani.',
          'Start with the rice itself. Aged basmati absorbs less water, stays more separate and smells of toasted grain. If you buy a fresh-crop bag, use slightly less water and expect a cooked grain that is a little more fragile.',
        ],
      },
      {
        heading: '1. Rinse, then soak',
        paragraphs: [
          'Rinse the rice in cold water three or four times, until the water runs almost clear. This removes surface starch, which is the main cause of gluey rice. Then soak it in fresh water for 20 to 30 minutes. The soak hydrates the grain so it cooks evenly and, more importantly, shortens the boiling stage, giving you more control.',
        ],
        list: [
          'Short-grain varieties need less soaking; basmati benefits from the full 30 minutes.',
          'Do not soak for hours on a hot day; the rice can begin to ferment.',
        ],
      },
      {
        heading: '2. Boil plenty of water',
        paragraphs: [
          'For plain rice, use a wide pot of generously salted water, about four times the volume of the rice. Add the drained rice and boil until the grains are tender on the outside but still have a chalky core. Drain immediately and let the steam settle for two minutes. Then return the rice to the warm, dry pot, cover it, and let it finish off the heat for five minutes.',
          'For pulao and biryani, the measurement approach is better: one part rice to one and a half parts stock, brought to a boil, covered, and cooked on very low heat for twelve minutes. Both methods work; do not mix them.',
        ],
      },
      {
        heading: '3. The mistakes worth avoiding',
        paragraphs: [
          'Stirring rice while it cooks breaks the grains. Lifting the lid repeatedly releases the steam that is doing the cooking. And very high heat at the end scorches the bottom, even in a good pot.',
        ],
        list: [
          'Too much water: sticky rice.',
          'Too little salt: flat rice, no matter how good the biryani masala is.',
          'Skipping the rest: rice straight from the pot is always wetter than rice rested for five minutes.',
        ],
      },
    ],
  },
  {
    id: 'understanding-pakistani-spices',
    slug: 'understanding-pakistani-spices',
    title: 'Understanding Pakistani Spices',
    dek: 'A working guide to the jars on the shelf: what each one does, and which ones to buy whole.',
    category: 'Ingredient Guides',
    authorId: 'amina-raza',
    publishedAt: '2026-01-08',
    readMinutes: 8,
    image: images.understandingSpices,
    tags: ['spices', 'masala', 'ingredients'],
    seo: {
      title: 'Understanding Pakistani Spices',
      description:
        'A practical guide to the core spices in Pakistani cooking, what they do and how to store them.',
    },
    sections: [
      {
        paragraphs: [
          'A Pakistani spice cupboard is not a collection of exotica; it is a small working set used constantly. Most dishes are built from six or seven spices, with the rest used for specific things. If you are starting out, these are the ones worth buying first.',
        ],
      },
      {
        heading: 'The core set',
        paragraphs: ['These carry ninety per cent of the cooking.'],
        list: [
          'Haldi (turmeric): colour, earthiness, preservative. Use less than you think.',
          'Lal mirch (red chili): heat and colour. Buy a brand you know, because heat varies wildly.',
          'Zeera (cumin): warmth and a slightly smoky note. Best bought whole and crushed.',
          'Dhania (coriander seed): citrusy and mild; the quiet body of many masalas.',
          'Garam masala: a finishing blend, added late. Too much makes food taste muddy.',
          'Kali mirch (black pepper): sharpness. Freshly ground is worth it.',
          'Sabut garam masala (whole spices): bay, cardamom, cloves, cinnamon. Fried at the start, or steeped in rice water.',
        ],
      },
      {
        heading: 'Buy whole where you can',
        paragraphs: [
          'Ground spices lose their aroma within months. Whole seeds keep for a year or more. Cumin, coriander, black pepper and dried chili are worth grinding yourself, even with a cheap coffee grinder. Whole spices used in rice and braises are pulled out before serving, so their job is to perfume rather than to be eaten.',
          'Store everything in airtight jars, away from the stove. Light and heat are the enemies. Label the jars with dates if you are the sort of household that keeps things too long, which is most of us.',
        ],
      },
      {
        heading: 'Two blends worth understanding',
        paragraphs: [
          'Garam masala is not a single recipe. Some blends are dominated by cinnamon and cardamom; others lean on cloves and black pepper. A homemade blend, toasted and ground fresh, will be brighter than a packet, but a good packet is fine.',
          'Biryani masala is garam masala plus cumin, coriander, dried red chili, and often dried plums or sour elements. Using it in a simple chicken curry is not cheating; think of it as a shortcut to a particular flavour profile.',
        ],
      },
    ],
  },
  {
    id: 'secrets-of-karahi',
    slug: 'the-secrets-of-traditional-karahi',
    title: 'The Secrets of Traditional Karahi',
    dek: 'Why the pan, the heat and the tomato all matter more than the spice list.',
    category: 'Cooking Tips',
    authorId: 'bilal-hussain',
    publishedAt: '2026-01-12',
    readMinutes: 5,
    image: images.karahiSecrets,
    tags: ['karahi', 'technique', 'chicken', 'mutton'],
    seo: {
      title: 'The Secrets of Traditional Karahi',
      description: 'How to cook a proper Pakistani karahi: pan shape, heat control, tomatoes and finishing.',
    },
    sections: [
      {
        paragraphs: [
          'Karahi has a reputation for being easy because it has few ingredients. It is not easy; it is short. There is less room to hide. The classic restaurant karahi is cooked in a wide, shallow metal pan over a fierce flame, and the whole dish takes twelve minutes. At home, the pan and the heat are what you can actually control.',
        ],
      },
      {
        heading: 'Use the widest pan you have',
        paragraphs: [
          'Surface area is the whole game. A wide pan lets the tomato water evaporate quickly, so you get a concentrated, glossy gravy. In a narrow pot, the same ingredients stew in their own liquid for twice as long and taste flatter. A large skillet or wok works better than a small deep pot.',
        ],
      },
      {
        heading: 'Cook the chicken first, the tomatoes second',
        paragraphs: [
          'Brown the chicken in hot oil before adding anything wet. Then add the tomatoes and leave them alone for a while. They need to collapse, darken, and release their oil. If you add yogurt at this stage, you are making a different dish.',
        ],
        list: [
          'No water. Ever.',
          'Salt early enough to draw moisture from the tomatoes.',
          'Green chili goes in early for heat, more at the end for fragrance.',
          'Ginger is added twice: crushed at the start, julienned at the finish.',
        ],
      },
      {
        heading: 'The finish',
        paragraphs: [
          'A good karahi is glossy, not oily, and the chicken should be coated rather than swimming. Taste for salt and acid. A squeeze of lemon at the end is often more useful than another spoon of chili. Serve it directly from the pan, with naan.',
        ],
      },
    ],
  },
  {
    id: 'restaurant-gravy',
    slug: 'how-to-prepare-restaurant-style-gravy',
    title: 'How to Prepare a Restaurant-Style Gravy',
    dek: 'The base masala behind creamy curries, and how to build it without a litre of cream.',
    category: 'Cooking Tips',
    authorId: 'usman-tariq',
    publishedAt: '2026-01-16',
    readMinutes: 7,
    image: images.restaurantGravy,
    tags: ['gravy', 'curry', 'technique'],
    seo: {
      title: 'How to Prepare Restaurant-Style Gravy',
      description:
        'A practical guide to building a Pakistani restaurant-style curry base with onion, tomato and yogurt.',
    },
    sections: [
      {
        paragraphs: [
          'The creamy, orange-red gravy of a Pakistani restaurant is not a secret spice mix. It is a base masala cooked down properly, then finished with dairy and an aromatic touch at the end. Once you understand the base, you can make a handi, a butter chicken or a chicken korma from the same foundation.',
        ],
      },
      {
        heading: 'The base',
        paragraphs: [
          'Fry sliced onion until genuinely golden, then ginger garlic paste. Add tomato and cook until it loses its raw smell and the oil separates. Cool it slightly and blend until smooth. This blended masala, sometimes called bhuna masala, is the mother sauce.',
        ],
        list: [
          'Onion to tomato, roughly one to two by weight.',
          'Cook the tomato for at least 15 minutes longer than feels necessary.',
          'Blend with a little water to avoid a grainy texture.',
        ],
      },
      {
        heading: 'The finishing layers',
        paragraphs: [
          'Reheat the blended masala, add your protein, and cook it through. Then finish with whisked yogurt, cream or both, off the boil, so they do not split. A final pinch of kasuri methi, a spoon of butter and some fresh coriander is what makes the gravy taste "restaurant".',
          'The reason restaurant curries taste richer is often not cream but fat and salt. Home cooks usually underdo both. Increase carefully, tasting as you go.',
        ],
      },
      {
        heading: 'A formula worth remembering',
        paragraphs: [
          'For 500 g of protein: 2 onions, 4 tomatoes, 1 tbsp ginger garlic, 1 tsp chili, 1 tsp garam masala, 100 g yogurt, 2 tbsp cream, 2 tbsp butter. Cook the base well, then the protein, then the finish. It is a starting point, not a law.',
        ],
      },
    ],
  },
  {
    id: 'guide-to-desi-ghee',
    slug: 'a-guide-to-desi-ghee',
    title: 'A Guide to Desi Ghee',
    dek: 'What it is, how it is made, how it tastes, and where it is worth the expense.',
    category: 'Ingredient Guides',
    authorId: 'amina-raza',
    publishedAt: '2026-01-20',
    readMinutes: 6,
    image: images.desiGheeGuide,
    tags: ['ghee', 'fat', 'ingredients'],
    seo: {
      title: 'A Guide to Desi Ghee',
      description: 'What desi ghee is, how it is used in Pakistani cooking and how to store it.',
    },
    sections: [
      {
        paragraphs: [
          'Ghee is clarified butter, cooked longer than ordinary clarified butter until the milk solids brown and the fat takes on a nutty, almost toffee-like aroma. In Pakistani homes it is used for finishing, for frying parathas, and for anything that needs to taste celebratory.',
        ],
      },
      {
        heading: 'How it is made',
        paragraphs: [
          'Butter is melted gently and simmered until the water has evaporated and the milk solids have toasted and sunk. What remains is strained golden fat. The brown bits are flavour, not waste, which is why proper ghee tastes so much richer than neutral oil.',
          'Commercial brands vary hugely. Read the label: pure ghee should have one ingredient. Some products blend vegetable fat with a little butter and still call themselves ghee.',
        ],
      },
      {
        heading: 'When to use it',
        paragraphs: [
          'Use ghee where it will be tasted: halwa, saag, paratha, biryani layers, a spoon over dal. For a neutral high-heat fry, ordinary oil is cheaper and perfectly good. A mix of ghee and oil is what many home kitchens actually do.',
        ],
        list: [
          'Halwa and mithai: essential.',
          'Saag and dal tarka: a teaspoon goes a long way.',
          'Baking: use butter, not ghee, unless the recipe says otherwise.',
        ],
      },
      {
        heading: 'Storage',
        paragraphs: [
          'Keeps for months in a cool cupboard, or longer in the fridge. Always use a dry spoon; water is the enemy and will make it spoil at the point of contact.',
        ],
      },
    ],
  },
  {
    id: 'tempering-tarka',
    slug: 'tempering-101-tarka',
    title: 'Tempering 101: The Tarka',
    dek: 'The thirty-second finish that changes a pot of dal from fine to memorable.',
    category: 'Kitchen Guides',
    authorId: 'usman-tariq',
    publishedAt: '2026-01-24',
    readMinutes: 4,
    image: images.tarkaGuide,
    tags: ['tarka', 'technique', 'dal', 'spices'],
    seo: {
      title: 'Tempering 101: The Tarka',
      description: 'How to make a proper Pakistani tarka with cumin, garlic and dried chili.',
    },
    sections: [
      {
        paragraphs: [
          'Tarka (or tadka) is hot fat poured over a finished dish with aromatics fried in it. It is a small thing that makes a large difference, especially for dal, raita and saag.',
        ],
      },
      {
        heading: 'The order matters',
        paragraphs: [
          'Whole spices go first because they take longer: cumin seeds, dried red chilies, cloves. Then garlic or onion, sliced. Ground spices go in last, off the heat, because they burn in seconds.',
        ],
        list: [
          'Heat the ghee or oil until it shimmers.',
          'Add whole spices and wait for them to sizzle and pop.',
          'Add garlic and fry until golden, not brown.',
          'Remove from the heat before adding ground chili or turmeric.',
        ],
      },
      {
        heading: 'Pour it on immediately',
        paragraphs: [
          'A tarka is meant to be poured over the dish while it is still spitting. Use a pan with a handle and stand back. Do not stir it in completely; leave a little on top for the person who gets the first spoon.',
        ],
      },
      {
        heading: 'Variations',
        paragraphs: [
          'For dal: cumin, garlic, dried chili. For raita: cumin dusted in a dry pan, no fat needed. For fish: mustard seeds and curry leaves. For halwa: almonds and raisins fried in ghee. The principle is the same in each case.',
        ],
      },
    ],
  },
  {
    id: 'how-to-marinate-chicken',
    slug: 'how-to-marinate-chicken',
    title: 'How to Marinate Chicken',
    dek: 'Acid, salt, time and temperature: the four variables behind a better grill.',
    category: 'Cooking Tips',
    authorId: 'bilal-hussain',
    publishedAt: '2026-01-28',
    readMinutes: 5,
    image: images.marinateChicken,
    tags: ['chicken', 'marinade', 'grill', 'tikka'],
    seo: {
      title: 'How to Marinate Chicken',
      description: 'A practical guide to chicken marinades for tikka, kebabs and grilled dishes.',
    },
    sections: [
      {
        paragraphs: [
          'A marinade does three jobs: it seasons the meat, it tenderises the surface, and it adds colour. It does not, despite folklore, penetrate deeply into a piece of chicken. That is why thinner cuts and longer, salted rests matter more than a long list of ingredients.',
        ],
      },
      {
        heading: 'Salt first',
        paragraphs: [
          'Salt the chicken 30 minutes before anything else, or add salt as part of the yogurt marinade. Salt moves into the meat; the rest of the marinade mostly stays on the surface. Yogurt is mild enough to tenderise without turning the chicken mushy, which is why it is the base of so many Pakistani marinades.',
        ],
      },
      {
        heading: 'Acid and enzymes',
        paragraphs: [
          'Lemon juice, vinegar and yogurt are acids. Too much acid, too long, makes the surface chalky. For chicken pieces, 4 hours in yogurt is useful; 24 hours is too much. Ginger and garlic are also tenderising, which is why ginger garlic paste is part of almost every marinade.',
        ],
        list: [
          'Bone-in pieces: 6 to 12 hours in the fridge.',
          'Boneless thigh: 2 to 4 hours.',
          'Breast: 1 to 2 hours.',
          'Anything with a lot of lemon: no more than 2 hours.',
        ],
      },
      {
        heading: 'Temperature',
        paragraphs: [
          'Marinate in the fridge, not on the counter. Take the chicken out 20 minutes before grilling so it cooks evenly. And pat off excess marinade before it hits a hot grill, or it will steam instead of char.',
        ],
      },
    ],
  },
  {
    id: 'kneading-and-resting-dough',
    slug: 'kneading-and-resting-dough',
    title: 'Kneading and Resting Dough',
    dek: 'What gluten actually does, and why rest is a shortcut to better roti, naan and paratha.',
    category: 'Kitchen Guides',
    authorId: 'sana-mirza',
    publishedAt: '2026-02-01',
    readMinutes: 5,
    image: images.kneadingDough,
    tags: ['dough', 'baking', 'roti', 'technique'],
    seo: {
      title: 'Kneading and Resting Dough',
      description: 'The role of kneading and resting in roti, naan, paratha and bread doughs.',
    },
    sections: [
      {
        paragraphs: [
          'Flour and water make a dough; time and pressure make it good. Kneading develops gluten, the elastic network that lets bread hold gas and roti puff. Resting lets the gluten relax so the dough can be rolled thin without shrinking back.',
        ],
      },
      {
        heading: 'Kneading, briefly',
        paragraphs: [
          'For roti and paratha, a short knead of 5 minutes is enough; the rest will do the rest. For naan or pizza, knead for 6 to 8 minutes, or use a no-knead method with a long cold rest. The dough should feel soft and slightly tacky, not dry.',
        ],
      },
      {
        heading: 'Rest is not optional',
        paragraphs: [
          'Twenty minutes is the minimum for roti. Overnight in the fridge is better for bread. Cover the dough so it does not form a skin. If the dough fights the rolling pin, it has not rested enough.',
        ],
        list: [
          'Roti: 20 to 30 minutes at room temperature.',
          'Naan/pizza: 1 to 24 hours, in the fridge if long.',
          'Puri: 20 minutes, then fry immediately.',
          'Pastry: chill, always.',
        ],
      },
      {
        heading: 'When it goes wrong',
        paragraphs: [
          'Dry and crumbly usually means too little water. Sticky and unrollable means too much water or too little rest. Tough paratha means too much kneading or too little fat in the dough. Adjust one thing at a time.',
        ],
      },
    ],
  },
  {
    id: 'knife-skills',
    slug: 'knife-skills-for-the-home-kitchen',
    title: 'Knife Skills for the Home Kitchen',
    dek: 'Five habits that make chopping faster, safer and quieter.',
    category: 'Kitchen Guides',
    authorId: 'usman-tariq',
    publishedAt: '2026-02-04',
    readMinutes: 5,
    image: images.knifeSkills,
    tags: ['knife', 'technique', 'kitchen'],
    seo: {
      title: 'Knife Skills for the Home Kitchen',
      description: 'Practical knife habits for safer, faster prep in a home kitchen.',
    },
    sections: [
      {
        paragraphs: [
          'You do not need a collection of knives. One sharp chef\'s knife, one small paring knife and a board that does not slide will cover almost everything in this magazine.',
        ],
      },
      {
        heading: 'Five habits',
        paragraphs: [],
        list: [
          'Keep the knife sharp. A dull knife slips and is more dangerous than a sharp one.',
          'Curl the fingers of your guiding hand; use the knuckles as a guide.',
          'Let the knife do the work. Do not force it through the onion.',
          'Cut flat sides first so the vegetable sits still.',
          'Clean and dry the knife immediately. Never leave it in the sink.',
        ],
      },
      {
        heading: 'The cuts that matter most',
        paragraphs: [
          'For Pakistani cooking you mostly need: thin onion slices, fine ginger julienne, chopped coriander, slit green chilies and even cubes of potato or meat. Evenness matters more than speed, because uneven pieces cook unevenly.',
        ],
      },
      {
        heading: 'The board',
        paragraphs: [
          'Use separate boards for raw meat and everything else, or wash between. A wooden board is gentler on the blade; a plastic board is easier to sanitise for meat. Both are fine if they are clean and stable.',
        ],
      },
    ],
  },
  {
    id: 'balancing-a-curry',
    slug: 'how-to-balance-a-curry',
    title: 'How to Balance a Curry',
    dek: 'Salt, acid, fat and heat: a five-minute fix for a dish that tastes flat.',
    category: 'Cooking Tips',
    authorId: 'amina-raza',
    publishedAt: '2026-02-08',
    readMinutes: 5,
    image: images.balanceCurry,
    tags: ['curry', 'seasoning', 'technique'],
    seo: {
      title: 'How to Balance a Curry',
      description: 'How to fix a curry that tastes flat, too spicy or too heavy, using salt, acid, fat and heat.',
    },
    sections: [
      {
        paragraphs: [
          'Most "boring" curries are not under-spiced. They are under-salted, or missing acid, or need a little more fat. Taste in this order and you will fix ninety per cent of problems without adding another spoon of chili.',
        ],
      },
      {
        heading: 'First: salt',
        paragraphs: [
          'Add a pinch of salt, stir, wait a minute, taste again. Salt makes existing flavours louder; it does not add a new one. A curry that tastes "flat" often just needs salt.',
        ],
      },
      {
        heading: 'Second: acid',
        paragraphs: [
          'Lemon, yogurt, tomato, amchoor or tamarind. Acid cuts richness and brightens the whole dish. This is why lemon is served with nihari and why biryani is often served with raita on the side.',
        ],
        list: [
          'A squeeze of lemon for a meat curry.',
          'A spoon of yogurt for a chili-heavy dish.',
          'Amchoor for dry dishes and kebabs.',
        ],
      },
      {
        heading: 'Third: fat and heat',
        paragraphs: [
          'A tiny bit of ghee or butter at the end rounds out the edges. For heat, remember that chili is a flavour as well as a burn: fresh green chili tastes different from red powder. Add the one that is missing, not the one you like most.',
          'Finally: give it five minutes off the heat. Curry often tastes different once it stops cooking.',
        ],
      },
    ],
  },
];
