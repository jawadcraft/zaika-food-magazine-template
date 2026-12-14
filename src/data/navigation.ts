export interface NavLink {
  label: string;
  to: string;
  note?: string;
}

export const primaryNav: NavLink[] = [
  { label: 'Recipes', to: '/recipes', note: 'The complete index' },
  { label: 'Pakistani Food', to: '/pakistani-food', note: 'Regions and classics' },
  { label: 'Stories', to: '/food-stories', note: 'Culture and technique' },
  { label: 'Kitchen', to: '/cooking-tips', note: 'Guides and tips' },
  { label: 'Meal Planner', to: '/meal-planner', note: 'Plan the week' },
];

export const recipeMenu: NavLink[] = [
  { label: 'All Recipes', to: '/recipes' },
  { label: 'Popular', to: '/recipes/popular' },
  { label: 'Latest', to: '/recipes/latest' },
  { label: "Editor’s Picks", to: '/recipes/editors-picks' },
  { label: 'Quick Meals', to: '/recipes/quick-meals' },
  { label: 'Budget Friendly', to: '/recipes/budget-friendly' },
  { label: 'Healthy', to: '/recipes/healthy' },
  { label: 'Vegetarian', to: '/recipes/vegetarian' },
  { label: 'Seasonal', to: '/recipes/seasonal' },
];

export const categoryMenu: NavLink[] = [
  { label: 'Pakistani Food', to: '/pakistani-food' },
  { label: 'Breakfast', to: '/breakfast' },
  { label: 'Lunch & Dinner', to: '/lunch-dinner' },
  { label: 'Desserts', to: '/desserts' },
  { label: 'Baking', to: '/baking' },
  { label: 'Healthy Food', to: '/healthy-food' },
  { label: 'Drinks', to: '/drinks' },
];

export const regionalMenu: NavLink[] = [
  { label: 'Punjabi', to: '/pakistani-food/punjabi' },
  { label: 'Sindhi', to: '/pakistani-food/sindhi' },
  { label: 'Balochi', to: '/pakistani-food/balochi' },
  { label: 'Pashtun', to: '/pakistani-food/pashtun' },
  { label: 'Kashmiri', to: '/pakistani-food/kashmiri' },
  { label: 'Biryani', to: '/pakistani-food/biryani' },
  { label: 'Curries & Karahi', to: '/pakistani-food/curries' },
  { label: 'BBQ & Grills', to: '/pakistani-food/bbq' },
  { label: 'Street Food', to: '/pakistani-food/street-food' },
  { label: 'Traditional Desserts', to: '/pakistani-food/traditional-desserts' },
];

export const utilityNav: NavLink[] = [
  { label: 'Saved Recipes', to: '/saved' },
  { label: 'Shopping List', to: '/shopping-list' },
  { label: 'Search', to: '/search' },
  { label: 'Newsletter', to: '/newsletter' },
  { label: 'Free Website Template', to: '/free-website-template' },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'The Magazine',
    links: [
      { label: 'All Recipes', to: '/recipes' },
      { label: 'Pakistani Food', to: '/pakistani-food' },
      { label: 'Food Stories', to: '/food-stories' },
      { label: 'Ingredient Guides', to: '/ingredient-guides' },
      { label: 'Food Culture', to: '/food-culture' },
      { label: 'Authors', to: '/authors' },
    ],
  },
  {
    title: 'The Kitchen',
    links: [
      { label: 'Meal Planner', to: '/meal-planner' },
      { label: 'Shopping List', to: '/shopping-list' },
      { label: 'Cooking Tips', to: '/cooking-tips' },
      { label: 'Kitchen Guides', to: '/kitchen-guides' },
      { label: 'Saved Recipes', to: '/saved' },
      { label: 'Our Kitchen', to: '/our-kitchen' },
    ],
  },
  {
    title: 'ZA\'IKA',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Free Website Template', to: '/free-website-template' },
      { label: 'Write For Us', to: '/write-for-us' },
      { label: 'Submit a Recipe', to: '/submit-recipe' },
      { label: 'Advertise', to: '/advertise' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
      { label: 'Cookie Policy', to: '/cookie-policy' },
      { label: 'Copyright', to: '/copyright' },
      { label: 'Licensing', to: '/licensing' },
      { label: 'Editorial Policy', to: '/editorial-policy' },
      { label: 'Recipe Disclaimer', to: '/recipe-disclaimer' },
    ],
  },
];

export const announcementMessages = [
  'Ramadan issue: 18 iftar recipes, a sherbet guide and a slow-cooked haleem',
  'New: the ZA\'IKA biryani index, from Sindhi to Karachi chicken',
  'Winter kitchen: Sarson ka Saag, Makki ki Roti and Gajar ka Halwa',
];
