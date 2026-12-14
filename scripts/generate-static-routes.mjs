import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const indexFile = path.join(dist, 'index.html');
if (!fs.existsSync(indexFile)) {
  throw new Error('dist/index.html is missing. Run the production build first.');
}

// GitHub Pages serves a 404 status for client-side routes unless a real
// directory/index.html exists. Generate the route entries from the sitemap so
// every public URL returns 200, while keeping 404.html for unknown routes.
const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
const base = (process.env.VITE_BASE || '/').replace(/\/$/, '');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

for (const url of urls) {
  let pathname;
  try {
    pathname = new URL(url).pathname;
  } catch {
    continue;
  }
  if (base && pathname.startsWith(base)) pathname = pathname.slice(base.length);
  const route = pathname.replace(/^\/+|\/+$/g, '');
  if (!route) continue;
  const target = path.join(dist, route);
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, 'index.html'), fs.readFileSync(indexFile));
}

fs.copyFileSync(indexFile, path.join(dist, '404.html'));
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log(`Generated ${urls.length} static route entries, 404.html and .nojekyll.`);
