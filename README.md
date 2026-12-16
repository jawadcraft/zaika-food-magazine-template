# ZA’IKA — Free Pakistani Food Magazine Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/zaika-food-magazine-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/zaika-food-magazine-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/zaika.html](https://docs.jawadiftikhar.com/docs/zaika.html) - setup, customisation, deployment and connecting real data.

A complete, open-source food magazine and restaurant website template built with **React 19,
TypeScript and Vite**. ZA’IKA includes 67 recipes, 20 editorial stories, regional category pages,
search, filters, a meal planner, a shopping list, saved recipes and a full responsive design
system. No backend, no CMS subscription and no paid service required.

[![Deploy to GitHub Pages](https://github.com/jawadcraft/zaika-food-magazine-template/actions/workflows/deploy.yml/badge.svg)](https://github.com/jawadcraft/zaika-food-magazine-template/actions/workflows/deploy.yml)
[![MIT License](https://img.shields.io/badge/code-MIT-3B1F2E.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-3B1F2E.svg)](https://react.dev)
[![Vite 8](https://img.shields.io/badge/Vite-8-E0A33B.svg)](https://vite.dev)

**[Live demo](https://zaika.jawadiftikhar.com/)** ·
**[Download the ZIP](https://github.com/jawadcraft/zaika-food-magazine-template)** ·
**[View on GitHub](https://github.com/jawadcraft/zaika-food-magazine-template)**

![ZA’IKA homepage](docs/screenshots/home.webp)

## Looking for a free restaurant or food website template?

ZA’IKA is a finished frontend, not a one-page starter. You can download it, fork it, replace the
brand and content, and use it for a restaurant, cafe, bakery, recipe blog, food magazine or
portfolio. The code is MIT-licensed and free for personal and commercial projects.

- **67 complete recipes** with ingredients, steps, tips, costs, scaling and print layouts
- **20 food stories and guides** across culture, cooking, ingredients and kitchen technique
- **17 categories** covering five Pakistani regions, biryani, curries, BBQ, street food and desserts
- **Search and discovery**: instant browser search, filters, sorting, grid/list views and saved recipes
- **Kitchen tools**: seven-day meal planner, merged shopping list, serving scaler, timer and unit converter
- **Full design system**: tokens, Fraunces + Instrument Sans, dark mode, Urdu script, three megamenus
- **Responsive and accessible**: 360px–1920px, keyboard-friendly, reduced-motion aware, AA contrast
- **SEO foundation**: unique metadata, canonical URLs, Open Graph, Twitter cards, JSON-LD, sitemap,
  robots.txt and a GitHub Pages SPA fallback
- **116 unique photographs** included as demonstration assets

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop homepage](docs/screenshots/home.webp) | ![Mobile homepage](docs/screenshots/mobile.webp) |

The free-template landing page:

![Free website template page](docs/screenshots/template.webp)

## Stack

- React 19 + TypeScript + Vite 8
- React Router DOM 7
- Vanilla CSS with custom properties (no Tailwind, Bootstrap or UI framework)
- Framer Motion for menus and overlays
- Zustand with `localStorage` persistence
- IndexedDB for kitchen notes and photos
- React Hook Form + Zod
- Lucide React
- Fraunces, Instrument Sans and Noto Nastaliq Urdu

## Quick start

```bash
git clone https://github.com/jawadcraft/zaika-food-magazine-template.git
cd zaika-food-magazine-template
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

```bash
npm run build     # typecheck + production build
npm run preview   # preview the production build
```

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`. It builds the site at the domain root,
generates static route entries for every sitemap URL, adds a `404.html` fallback for unknown
client-side routes, and publishes `dist/` to GitHub Pages on every push to `main`. The route
entries make direct links return a 200 status instead of a GitHub Pages 404.

This site is live at **https://zaika.jawadiftikhar.com/** through GitHub Pages. The custom domain
is stored in `public/CNAME`, and a DNS `CNAME` record for `zaika` points to
`jawadcraft.github.io`.

1. Fork this repository, or create your own repository from the code.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. Pick how you want to publish:
   - **Project URL** (`https://<your-username>.github.io/<your-repository-name>/`): set
     `VITE_BASE` to `/<your-repository-name>/` in `.github/workflows/deploy.yml` and delete
     `public/CNAME`.
   - **Custom domain** (`https://your-domain.example/`): keep `VITE_BASE: /`, replace the domain
     in `public/CNAME`, point a DNS `CNAME` record at `<your-username>.github.io`, then enter the
     domain in **Settings → Pages** and enable **Enforce HTTPS** once the certificate is issued.
4. Push to `main`. The workflow publishes the site. If you use a custom domain, also update the
   absolute URLs listed under [Customise it](#customise-it).

For another static host, build with `VITE_BASE=/`, run
`node scripts/generate-static-routes.mjs`, and serve `dist/` with a catch-all rewrite to
`index.html`.

## Customise it

- **Brand and palette:** `src/styles/tokens.css`
- **Typography:** `src/assets/fonts/`, `src/styles/tokens.css` and `index.html`
- **Homepage sections:** `src/pages/home/HomePage.tsx` and `src/styles/pages-home.css`
- **Navigation and megamenus:** `src/components/layout/Header.tsx`
- **Content:** `src/data/recipes/`, `src/data/articles-*.ts`, `src/data/authors.ts`
- **Images:** `public/assets/images/` and `src/lib/media.ts`
- **SEO:** `src/hooks/usePageMeta.ts`, `src/lib/seo.ts`, `index.html`, `public/sitemap.xml`
- **Deployment base and domain:** `public/CNAME` and `VITE_BASE` in the GitHub Actions workflow

If you fork the project, update the GitHub owner/repository constants and `SITE_URL` in
`src/lib/site.ts`, the canonical and Open Graph URLs in `index.html`, the URLs in
`public/sitemap.xml` and `public/robots.txt`, and `public/CNAME` plus `VITE_BASE` in the workflow.

Replace the ZA’IKA name, editorial copy, recipes and photography before launching your own
publication. The included content is a demonstration.

## SEO after launch

The template ships with unique page metadata, canonical URLs, Open Graph and Twitter tags,
Recipe/Article/FAQ/SoftwareSourceCode JSON-LD, a sitemap, robots.txt and static route entries so
deep links return a 200 response on GitHub Pages.

Ranking still depends on your content and authority. After deploying:

1. Verify the site in **Google Search Console** and **Bing Webmaster Tools**.
2. Submit `https://your-domain.example/sitemap.xml`.
3. Replace the demo title, description, social image and organisation details with your own.
4. Publish genuinely useful pages: recipes, guides, menus and original photography.
5. Earn links from directories, local business profiles, food communities and publications.

No tool can guarantee a position in search results; these are the technical foundations and a
sound content structure to build on.

## License

The **application source code is MIT-licensed** — see [LICENSE](LICENSE). You can use it in
personal and commercial projects, modify it and deploy it.

The **ZA’IKA name, wordmark, editorial text, recipes, article copy and all photographs** are
demonstration assets owned by Jawad Iftikhar and are **not** covered by the MIT licence — see
[ASSETS-LICENSE.md](ASSETS-LICENSE.md). Replace them with your own brand, content and licensed
imagery before publishing. If you want to license the visuals or commission a custom build, get in
touch.

## Hire the developer

I’m **Jawad Iftikhar**, the designer and developer behind ZA’IKA. I build premium websites with
custom design systems, real integrations, SEO and careful frontend engineering. If you want this
template adapted for your brand, connected to your tools, or a completely new website designed
and built from scratch, I’m available for freelance work.

- **Hire me / contact:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)
- **All projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

Whether you need a full custom website, a premium redesign, integrations, performance work or a
complete build from a Figma file, send a message with a short brief and timeline.

## Project structure

```
src/
  components/     shared layout, recipe, editorial and navigation components
  data/           recipes, articles, authors, categories, collections, legal content
  hooks/          page metadata and scroll behaviour
  lib/            media registry, search, SEO helpers, formatting
  pages/          every route, including the free-template landing page
  store/          persisted app state
  styles/         design tokens, shared components and page styles
public/
  assets/images/  116 unique photographs used by the demo
  CNAME           custom domain for GitHub Pages
  sitemap.xml
  robots.txt
.github/
  workflows/deploy.yml
```

## Credits

Design and development by [Jawad Iftikhar](https://www.jawadiftikhar.com). Built with React,
Vite, Framer Motion, Lucide, Zustand, React Hook Form and Zod. The fonts are self-hosted and
licensed under the SIL Open Font License — see [FONT-LICENSES.md](FONT-LICENSES.md). Lucide is
ISC-licensed.

The recipes, contributors and editorial content in this repository are a demonstration
publication. Ratings, nutrition figures and PKR costs are illustrative estimates, not laboratory
or market data.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of ZA'IKA and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
