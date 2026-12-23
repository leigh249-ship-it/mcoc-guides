import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Old addresses of merged pages.
  redirects: {
    '/champions/magneto-red': '/champions/magneto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
