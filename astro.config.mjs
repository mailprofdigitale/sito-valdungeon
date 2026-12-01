// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sito statico: `npm run build` produce la cartella dist/ da copiare sul VPS.
export default defineConfig({
  site: 'https://valdungeon.org',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
