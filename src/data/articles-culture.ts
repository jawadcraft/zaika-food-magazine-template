import type { Article } from '../types';
import { images } from '../lib/media';

export const cultureArticles: Article[] = [
  {
    id: 'story-behind-biryani',
    slug: 'the-story-behind-pakistani-biryani',
    title: 'The Story Behind Pakistani Biryani',
    dek: 'How a Persian rice dish became the most argued-about plate in Pakistan.',
    category: 'Food Stories',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-01-06',
    readMinutes: 8,
    image: images.storyBehindPakistaniBiryani,
    tags: ['biryani', 'history', 'Sindh', 'culture'],
    seo: {
      title: 'The Story Behind Pakistani Biryani',
      description: 'A short history of biryani in Pakistan, from Persian roots to Sindhi and Karachi styles.',
    },
    sections: [
      {
        paragraphs: [
          'Biryani arrived in the subcontinent with Persian and Central Asian cooking traditions, where rice was cooked with meat in layered, aromatic pots. The word itself is usually traced to the Persian birinj, rice. What happened next was regional: each court, each city and eventually each household made it its own.',
          'In Sindh, the dish took on tomato, dried plums and a sour heat. In Punjab, yogurt and potato became common. Karachi, a port city of many migrations, developed a style that is often spicier and more layered than either. The "authentic" biryani is a moving target, and that is the point.',
        ],
      },
      {
        heading: 'Why it became a national dish',
        paragraphs: [
          'Biryani is celebration food that can also be cooked in bulk. It appears at weddings, at Eid, at funerals and on ordinary Fridays. Its flexibility is the reason: the same method can stretch from a small pot for four to a degh for four hundred.',
        ],
      },
      {
        heading: 'The great potato question',
        paragraphs: [
          'Potato in biryani is a serious matter in many households. Some consider it an essential layer; others consider it evidence of a fraudulent biryani. It comes from a practical place: potatoes fill out an expensive dish. That it also tastes good is a happy accident.',
        ],
      },
      {
        heading: 'Cook it and decide for yourself',
        paragraphs: [
          'Our own biryani is Karachi-leaning, with yogurt, saffron and a lot of fried onion. Try the Sindhi version next, then a beef biryani. The differences are the interesting part.',
        ],
      },
    ],
  },
  {
    id: 'regional-pakistani-cuisine-history',
    slug: 'the-history-of-regional-pakistani-cuisine',
    title: 'The History of Regional Pakistani Cuisine',
    dek: 'A brief tour of the influences that shaped Punjabi, Sindhi, Balochi, Pashtun and Kashmiri cooking.',
    category: 'Food Culture',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-01-10',
    readMinutes: 9,
    image: images.historyRegionalPakistaniCuisine,
    tags: ['history', 'regions', 'culture'],
    seo: {
      title: 'The History of Regional Pakistani Cuisine',
      description: 'How geography, trade and migration shaped the regional cuisines of Pakistan.',
    },
    sections: [
      {
        paragraphs: [
          'Pakistan is not one cuisine. It is at least five regional traditions, connected by rice, wheat, dairy and a shared vocabulary of spice, but shaped by very different landscapes: the irrigated plains of Punjab, the river deltas of Sindh, the arid mountains of Balochistan, the passes of Khyber Pakhtunkhwa and the valleys of Kashmir.',
        ],
      },
      {
        heading: 'Punjab: wheat and irrigation',
        paragraphs: [
          'Punjab has the subcontinent\'s most intensive wheat farming and a long tradition of dairy. Roti, paratha, lassi, ghee and generous gravies follow from that. The cooking is often richer and saucier than elsewhere, though this is a generalisation with many exceptions.',
        ],
      },
      {
        heading: 'Sindh: rice, river and sea',
        paragraphs: [
          'Sindh grows excellent rice and has a coastline. Fish, sorghum, lentils and sour flavours appear again and again. Sindhi cooking often uses more tamarind and dried fruit than Punjabi cooking, and its biryani is a distinct thing.',
        ],
      },
      {
        heading: 'Balochistan and Khyber Pakhtunkhwa: fire and restraint',
        paragraphs: [
          'In Balochistan, sajji and long-roasted meats reflect a landscape where fuel and water are precious. In KP, lamb, cornmeal breads and grilled kebabs dominate, with dairy and dried fruit in the northern valleys. The seasoning is often simpler than in Punjab; the cooking method does the work.',
        ],
      },
      {
        heading: 'Kashmir: cold and saffron',
        paragraphs: [
          'Kashmiri cooking is shaped by winter. Dried vegetables, mutton, saffron and deep red chili appear in dishes built for cold weather. The wazwan tradition, a ceremonial multi-course meal, is one of the most elaborate culinary systems in the region.',
        ],
      },
    ],
  },
  {
    id: 'winter-comfort-foods',
    slug: 'pakistani-winter-comfort-foods',
    title: 'Pakistani Winter Comfort Foods',
    dek: 'Saag, gajar halwa, paya and the slow food of short days.',
    category: 'Food Culture',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-01-14',
    readMinutes: 6,
    image: images.pakistaniWinterComfortFoods,
    tags: ['winter', 'comfort food', 'culture'],
    seo: {
      title: 'Pakistani Winter Comfort Foods',
      description: 'The dishes of the Pakistani winter: saag, halwa, paya, nihari and seasonal vegetables.',
    },
    sections: [
      {
        paragraphs: [
          'Winter in Pakistan is short and sharp, and the food that goes with it is slow. Mustard greens, carrots, cauliflower, oranges and sugarcane arrive in the markets, and the kitchen shifts from quick stirs to long simmers.',
        ],
      },
      {
        heading: 'The winter table',
        paragraphs: [],
        list: [
          'Sarson ka saag with makki ki roti and white butter.',
          'Gajar ka halwa, made with the red winter carrots.',
          'Paya and nihari, eaten for breakfast as much as dinner.',
          'Gajar, mooli and shaljam (carrot, radish, turnip) pickles.',
          'Methi chicken and aloo palak.',
          'Kheer, served warm rather than cold.',
        ],
      },
      {
        heading: 'Why the food changes',
        paragraphs: [
          'Seasonality is the obvious answer: the vegetables that grow in winter are the ones that taste best in winter. But there is also a practical logic to the long cook. A pot of paya on the stove warms the kitchen as much as it feeds the family, and the cheapest cuts become the most rewarding when given time.',
        ],
      },
      {
        heading: 'What to cook first',
        paragraphs: [
          'If you have never cooked a winter dish, start with gajar ka halwa. It is forgiving, smells wonderful, and the result is unmistakable. Then make saag, which needs more patience but rewards it.',
        ],
      },
    ],
  },
  {
    id: 'eid-food-across-pakistan',
    slug: 'traditional-eid-food-across-pakistan',
    title: 'Traditional Eid Food Across Pakistan',
    dek: 'What is served on the two Eids, and why the menus differ so much between households.',
    category: 'Food Stories',
    authorId: 'amina-raza',
    publishedAt: '2026-01-22',
    readMinutes: 6,
    image: images.traditionalEidFood,
    tags: ['Eid', 'traditions', 'culture'],
    seo: {
      title: 'Traditional Eid Food Across Pakistan',
      description: 'Eid food traditions in Pakistan: sheer khurma, biryani, kebabs and regional Eid menus.',
    },
    sections: [
      {
        paragraphs: [
          'Eid ul-Fitr begins with something sweet: sheer khurma in many households, or vermicelli in milk, or dates and tea. Eid ul-Adha is a different affair altogether, built around the meat of the sacrifice, distributed to family, neighbours and the poor, and cooked in enormous quantities.',
        ],
      },
      {
        heading: 'Eid ul-Fitr',
        paragraphs: [
          'The morning starts with sheer khurma and dates. Later there is biryani or pulao, kebabs, and something sweet for visitors. Menus vary by region and by household, but the day is built around feeding unexpected guests, which is why the cooking is done in bulk.',
        ],
      },
      {
        heading: 'Eid ul-Adha',
        paragraphs: [
          'The meat arrives first, and the cooking follows for days: nihari, paya, haleem, kebabs, karahi. Many families have a fixed order of dishes for each day. It is a time of long tables and a fridge that will not close.',
        ],
        list: ['Day one: fresh karahi or simple grilled meat.', 'Day two: nihari or haleem.', 'Day three: paya or kebabs, and sharing with neighbours.'],
      },
      {
        heading: 'The point beyond the menu',
        paragraphs: [
          'The food is the structure around which other things happen: the early morning prayer, the visits, the giving. Even a modest Eid table carries that meaning.',
        ],
      },
    ],
  },
  {
    id: 'the-chai-ritual',
    slug: 'the-chai-ritual',
    title: 'The Chai Ritual',
    dek: 'Why tea in Pakistan is a rhythm rather than a drink.',
    category: 'Food Culture',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-01-26',
    readMinutes: 5,
    image: images.chaiRitual,
    tags: ['chai', 'tea', 'culture'],
    seo: {
      title: 'The Chai Ritual',
      description: 'The place of chai in Pakistani life, from morning tea to the dhaba cup.',
    },
    sections: [
      {
        paragraphs: [
          'Chai is not a beverage in Pakistan; it is a punctuation mark. There is the morning chai, the chai after lunch, the chai at four o\'clock, and the chai that accompanies bad news. Offices run on it. Weddings are delayed by it. Arguments about how to make it are never fully resolved.',
        ],
      },
      {
        heading: 'How it is made',
        paragraphs: [
          'The default is boiled with milk, not steeped in water and diluted. Water, tea leaves, sugar and milk go into the pot together, or in stages, and are boiled until the colour is right. Cardamom and ginger are common; cinnamon and cloves less so, except in winter. Everyone believes their method is the correct one.',
        ],
      },
      {
        heading: 'Beyond the cup',
        paragraphs: [
          'Chai accompanies pakora, biscuits, cake, samosa, rusk and gossip. It is also one of the few rituals that crosses class lines: the dhaba glass, the office cup, the delicate china at a mehndi. What changes is the setting and the quality of the leaves, not the centrality.',
        ],
      },
      {
        heading: 'The dhaba cup',
        paragraphs: [
          'A roadside dhaba chai, boiled over a wood fire with plenty of sugar, is a different drink from a home cup: stronger, smokier, and served in glass small enough to burn your fingers. It is worth ordering at least once on a long drive.',
        ],
      },
    ],
  },
  {
    id: 'karachi-street-food',
    slug: 'the-street-food-of-karachi',
    title: 'The Street Food of Karachi',
    dek: 'Samosas, bun kebabs, gola, nihari and the food of a city that never stops eating.',
    category: 'Food Stories',
    authorId: 'zoya-ahmed',
    publishedAt: '2026-01-30',
    readMinutes: 7,
    image: images.streetFoodKarachi,
    tags: ['Karachi', 'street food', 'culture'],
    seo: {
      title: 'The Street Food of Karachi',
      description: 'A tour of Karachi street food: samosas, bun kabab, nihari, chaat, gola and more.',
    },
    sections: [
      {
        paragraphs: [
          'Karachi is the great street-food city of Pakistan, a port with millions of people and an appetite that runs from dawn to well past midnight. The scene is dense, competitive and democratic: a good cart draws a crowd regardless of neighbourhood.',
        ],
      },
      {
        heading: 'What to eat',
        paragraphs: [],
        list: [
          'Samosas and pakoras, hot from the oil, with mint chutney.',
          'Bun kabab: a soft bun, a fried lentil or beef patty, egg, onion, chutney.',
          'Nihari and paya in the early morning, with naan.',
          'Chaat and dahi bhalla, assembled cold and covered in sev.',
          'Grilled kebabs and tikka, especially in the evening.',
          'Gola (crushed ice with syrup), falooda and kulfi when it is hot.',
          'Chai, always chai.',
        ],
      },
      {
        heading: 'How to eat it well',
        paragraphs: [
          'Go where the queue is. Eat what is busy, since high turnover means fresher food. Carry tissue. And be sensible about water and raw salads if your stomach is not used to the city, which is a matter of familiarity rather than cleanliness.',
        ],
      },
      {
        heading: 'The cooks behind it',
        paragraphs: [
          'Most of the street food is made by families who have run the same stall for decades. The recipes are practical: cheap, fast and built to be eaten standing up. That is also why they are hard to replicate exactly at home: the equipment and the scale are part of the taste.',
        ],
      },
    ],
  },
  {
    id: 'wheat-and-the-punjabi-table',
    slug: 'wheat-and-the-punjabi-table',
    title: 'Wheat and the Punjabi Table',
    dek: 'How one grain shaped bread, breakfast and hospitality across the plains.',
    category: 'Food Culture',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-02-03',
    readMinutes: 6,
    image: images.wheatPunjabiTable,
    tags: ['wheat', 'Punjab', 'bread', 'culture'],
    seo: {
      title: 'Wheat and the Punjabi Table',
      description: 'The role of wheat and bread in Punjabi food culture, from roti to halwa puri.',
    },
    sections: [
      {
        paragraphs: [
          'Wheat is the grain of Punjab, and the Punjabi table is built around bread. Roti at every meal, paratha for breakfast, puri for celebration, naan for the dhaba. Rice exists and is loved, but wheat is the default in a way that is hard to overstate.',
        ],
      },
      {
        heading: 'The many forms of atta',
        paragraphs: [
          'Whole wheat atta makes roti and paratha. Maida, the refined flour, makes puri, naan, samosa pastry and cakes. The difference matters: roti made with maida is soft but not the same thing at all.',
        ],
        list: ['Roti: thin, cooked on a tawa, puffed over the flame.', 'Paratha: layered with ghee and pan-fried.', 'Puri: small, fried, hollow.', 'Halwa puri: the Sunday breakfast.'],
      },
      {
        heading: 'Hospitality',
        paragraphs: [
          'Bread is central to hospitality. A guest is offered something: roti, puri, a slice of cake with chai. Refusing entirely is unusual; accepting something is part of the social contract. This is true across Pakistan, not only Punjab, but the wheat-based version is particularly dense in the plains.',
        ],
      },
      {
        heading: 'A word on homemade roti',
        paragraphs: [
          'It takes practice, and the first ones will be uneven. The dough should be soft, rested, and cooked on a properly hot tawa. A puffed roti is a small daily triumph.',
        ],
      },
    ],
  },
  {
    id: 'ramadan-iftar-traditions',
    slug: 'ramadan-iftar-traditions-in-pakistan',
    title: 'Ramadan Iftar Traditions in Pakistan',
    dek: 'Dates, pakoras, fruit chaat, sherbet and the sound of the sunset cannon.',
    category: 'Food Culture',
    authorId: 'amina-raza',
    publishedAt: '2026-02-06',
    readMinutes: 6,
    image: images.ramadanIftar,
    tags: ['Ramadan', 'iftar', 'traditions'],
    seo: {
      title: 'Ramadan Iftar Traditions in Pakistan',
      description: 'The food and rituals of a Pakistani iftar table, from dates and pakoras to sherbet.',
    },
    sections: [
      {
        paragraphs: [
          'Iftar is the evening meal that breaks the fast, and in Pakistan it has developed a recognisable menu and choreography. The table is set before sunset; the family gathers; the cannon or the azaan signals the moment; dates and water come first.',
        ],
      },
      {
        heading: 'The classic table',
        paragraphs: [],
        list: [
          'Dates and water or sherbet.',
          'Pakora, samosa, dahi bhalla.',
          'Fruit chaat with chaat masala.',
          'Chana or chickpea curry.',
          'Rooh afza or lemonade.',
          'Something warm and substantial later in the evening: biryani, pulao or curry.',
        ],
      },
      {
        heading: 'Sehri',
        paragraphs: [
          'The pre-dawn meal is a different mood: sleepy, quieter, often built around paratha, eggs, and leftovers from the night before. Many households prepare sehri food with more care than iftar, precisely because it has to carry the day.',
        ],
      },
      {
        heading: 'Cooking during Ramadan',
        paragraphs: [
          'Home cooks often cook double and share. Mosques distribute food, and neighbourhoods organise iftar for anyone who needs it. The cooking is a large part of the point, and fatigue is a real part of it too. Simple food, prepared well, is a perfectly good iftar.',
        ],
      },
    ],
  },
  {
    id: 'spice-trade',
    slug: 'the-spice-trade-and-the-pakistani-kitchen',
    title: 'The Spice Trade and the Pakistani Kitchen',
    dek: 'How centuries of trade routes ended up in your masala box.',
    category: 'Ingredient Guides',
    authorId: 'mariam-siddiqui',
    publishedAt: '2026-02-10',
    readMinutes: 7,
    image: images.spiceTrade,
    tags: ['spices', 'history', 'trade'],
    seo: {
      title: 'The Spice Trade and the Pakistani Kitchen',
      description: 'A short history of the spice trade and its influence on Pakistani cooking.',
    },
    sections: [
      {
        paragraphs: [
          'The spices in a Pakistani kitchen came from many places: black pepper from the Malabar coast, cumin and coriander from Central Asia and the Mediterranean, cardamom from the hills of South India, saffron from Kashmir and Iran, chili from the Americas. The food is the result of a very long conversation.',
        ],
      },
      {
        heading: 'Chili is not ancient',
        paragraphs: [
          'Red chili arrived from the Americas in the post-Columbian trade and became central to South Asian cooking only over the following centuries. Long pepper, black pepper and mustard oil did the earlier work. The Pakistani love of lal mirch is real, but it is also comparatively recent.',
        ],
      },
      {
        heading: 'Trade routes and the bazaar',
        paragraphs: [
          'The Silk Road, the Indian Ocean routes and the Mughal court all moved spices and technique. A bazaar spice stall is a history lesson laid out in sacks: cinnamon from Sri Lanka, cardamom from Kerala, cloves from Indonesia and Zanzibar, saffron from Iran and Kashmir.',
        ],
      },
      {
        heading: 'Buying today',
        paragraphs: [
          'Freshness matters more than origin for most home cooking. Buy small quantities from a busy shop, smell before buying, and grind what you can. The romance of the spice trade is best enjoyed alongside a working bag of good cumin.',
        ],
      },
    ],
  },
  {
    id: 'women-cooks-family-recipes',
    slug: 'women-cooks-and-family-recipes',
    title: 'Women, Cooks and Family Recipes',
    dek: 'How recipes travel in families, and what gets lost when they are not written down.',
    category: 'Food Culture',
    authorId: 'zoya-ahmed',
    publishedAt: '2026-02-12',
    readMinutes: 7,
    image: images.womenCooks,
    tags: ['family', 'tradition', 'culture'],
    seo: {
      title: 'Women, Cooks and Family Recipes',
      description: 'How family recipes are passed down in Pakistani households, and why writing them down matters.',
    },
    sections: [
      {
        paragraphs: [
          'Most of the recipes in this magazine exist because someone in a family cooked them repeatedly and someone else watched. The transmission is usually oral: a handful of this, cook until the oil comes up, taste it. Measurements are approximations, and the best versions are often unrepeatable.',
        ],
      },
      {
        heading: 'The recipe as memory',
        paragraphs: [
          'A grandmother\'s biryani is not only a list of ingredients. It is a particular pot, a particular heat, the way she layered the rice. When she stops cooking, the recipe often stops with her unless someone has taken notes or stood in the kitchen long enough to absorb it.',
        ],
      },
      {
        heading: 'Writing it down',
        paragraphs: [
          'There is a case for writing family recipes down, not as a museum piece but as a working document. Record quantities, even approximate ones. Note the pan, the heat, the time of year. Photograph the process, not just the plate. Cook it with the person who knows it, and take notes in the moment.',
        ],
      },
      {
        heading: 'Credit where it is due',
        paragraphs: [
          'Home cooking is labour, usually by women, usually unpaid. Naming the person behind a recipe is a small correction to the habit of treating dishes as anonymous. Where a recipe in this magazine has a family origin, we say so.',
        ],
      },
    ],
  },
];
