import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/home/HomePage';
import { RecipesPage } from './pages/recipes/RecipesPage';
import { RecipePage } from './pages/recipes/RecipePage';
import { PakistaniFoodPage } from './pages/categories/PakistaniFoodPage';
import { CategoryPage } from './pages/categories/CategoryPage';
import { MealPlannerPage } from './pages/meal-planner/MealPlannerPage';
import { ShoppingListPage } from './pages/shopping-list/ShoppingListPage';
import { BlogPage } from './pages/blog/BlogPage';
import { BlogPostPage } from './pages/blog/BlogPostPage';
import { ArticleIndexPage } from './pages/blog/ArticleIndexPage';
import { AuthorsPage } from './pages/authors/AuthorsPage';
import { AuthorPage } from './pages/authors/AuthorPage';
import { AboutPage } from './pages/about/AboutPage';
import { OurKitchenPage } from './pages/about/OurKitchenPage';
import { ContactPage } from './pages/contact/ContactPage';
import { InfoPage } from './pages/info/InfoPage';
import { NewsletterPage, NewsletterPreferencesPage, NewsletterSuccessPage } from './pages/newsletter/NewsletterPages';
import { FreeTemplatePage } from './pages/template/FreeTemplatePage';
import { SearchPage } from './pages/search/SearchPage';
import { SavedRecipesPage } from './pages/saved/SavedRecipesPage';
import { LegalPage } from './pages/legal/LegalPage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { images } from './lib/media';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="recipes" element={<RecipesPage />} />
        <Route path="recipes/popular" element={<RecipesPage />} />
        <Route path="recipes/latest" element={<RecipesPage />} />
        <Route path="recipes/editors-picks" element={<RecipesPage />} />
        <Route path="recipes/quick-meals" element={<RecipesPage />} />
        <Route path="recipes/budget-friendly" element={<RecipesPage />} />
        <Route path="recipes/healthy" element={<RecipesPage />} />
        <Route path="recipes/vegetarian" element={<RecipesPage />} />
        <Route path="recipes/seasonal" element={<RecipesPage />} />
        <Route path="recipe/:slug" element={<RecipePage />} />

        <Route path="pakistani-food" element={<PakistaniFoodPage />} />
        <Route path="pakistani-food/:slug" element={<CategoryPage />} />
        <Route path="breakfast" element={<CategoryPage />} />
        <Route path="lunch-dinner" element={<CategoryPage />} />
        <Route path="desserts" element={<CategoryPage />} />
        <Route path="baking" element={<CategoryPage />} />
        <Route path="healthy-food" element={<CategoryPage />} />
        <Route path="drinks" element={<CategoryPage />} />

        <Route path="meal-planner" element={<MealPlannerPage />} />
        <Route path="shopping-list" element={<ShoppingListPage />} />

        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route
          path="food-stories"
          element={
            <ArticleIndexPage
              category="Food Stories"
              title="Food Stories"
              eyebrow="The magazine"
              description="Dishes with a history: biryani, Eid tables, Karachi street food and the people who cook them."
              image={images.storyBehindPakistaniBiryani}
              path="/food-stories"
            />
          }
        />
        <Route
          path="cooking-tips"
          element={
            <ArticleIndexPage
              category="Cooking Tips"
              title="Cooking Tips"
              eyebrow="The kitchen"
              description="Technique that actually changes the result: rice, karahi, marinades and balance."
              image={images.karahiSecrets}
              path="/cooking-tips"
              recipeCategory="curries"
            />
          }
        />
        <Route
          path="ingredient-guides"
          element={
            <ArticleIndexPage
              category="Ingredient Guides"
              title="Ingredient Guides"
              eyebrow="The pantry"
              description="What each ingredient does, how to buy it and how to keep it."
              image={images.understandingSpices}
              path="/ingredient-guides"
              recipeCategory="pakistani-food"
            />
          }
        />
        <Route
          path="kitchen-guides"
          element={
            <ArticleIndexPage
              category="Kitchen Guides"
              title="Kitchen Guides"
              eyebrow="The kitchen"
              description="Dough, knives, tempering and the small habits that make cooking easier."
              image={images.kneadingDough}
              path="/kitchen-guides"
              recipeCategory="baking"
            />
          }
        />
        <Route
          path="food-culture"
          element={
            <ArticleIndexPage
              category="Food Culture"
              title="Food Culture"
              eyebrow="The magazine"
              description="Regional histories, seasonal rituals and the social life of the Pakistani table."
              image={images.chaiRitual}
              path="/food-culture"
            />
          }
        />

        <Route path="authors" element={<AuthorsPage />} />
        <Route path="authors/:slug" element={<AuthorPage />} />

        <Route path="about" element={<AboutPage />} />
        <Route path="our-kitchen" element={<OurKitchenPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="write-for-us" element={<InfoPage page="write-for-us" />} />
        <Route path="submit-recipe" element={<InfoPage page="submit-recipe" />} />
        <Route path="advertise" element={<InfoPage page="advertise" />} />
        <Route path="partnerships" element={<InfoPage page="partnerships" />} />
        <Route path="careers" element={<InfoPage page="careers" />} />

        <Route path="newsletter" element={<NewsletterPage />} />
        <Route path="newsletter/success" element={<NewsletterSuccessPage />} />
        <Route path="newsletter/preferences" element={<NewsletterPreferencesPage />} />

        <Route path="free-website-template" element={<FreeTemplatePage />} />

        <Route path="search" element={<SearchPage />} />
        <Route path="saved" element={<SavedRecipesPage />} />

        <Route path="privacy-policy" element={<LegalPage />} />
        <Route path="terms-and-conditions" element={<LegalPage />} />
        <Route path="cookie-policy" element={<LegalPage />} />
        <Route path="copyright" element={<LegalPage />} />
        <Route path="licensing" element={<LegalPage />} />
        <Route path="editorial-policy" element={<LegalPage />} />
        <Route path="recipe-disclaimer" element={<LegalPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
