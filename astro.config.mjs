import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const site = 'https://mcoc-guides.leigh249.workers.dev';

// Writes sitemap.xml from the built pages, leaving out redirects and the 404 page.
const sitemap = {
  name: 'sitemap',
  hooks: {
    'astro:build:done': ({ dir, pages }) => {
      const urls = pages
        .map((p) => p.pathname)
        .filter((path) => {
          const file = new URL(path + 'index.html', dir);
          return existsSync(file) && !readFileSync(file, 'utf8').includes('http-equiv="refresh"');
        })
        .map((path) => `  <url><loc>${encodeURI(`${site}/${path}`)}</loc></url>`)
        .sort();
      writeFileSync(
        new URL('sitemap.xml', dir),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      );
    },
  },
};

export default defineConfig({
  site,
  // Astro 7 drops the spaces between inline elements by default, which runs words together. This keeps them.
  compressHTML: true,
  integrations: [sitemap],
  // Old addresses of merged pages.
  redirects: {
    '/champions/magneto-red': '/champions/magneto',
    // No tier lists yet; the page is parked at src/pages/_tier-lists.astro.
    '/tier-lists': '/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
