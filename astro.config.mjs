// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { oggiARoma } from './scripts/lib/calendario.mjs';
import { origineSicura, paginaDaIndicizzare } from './scripts/lib/seo.mjs';

// Indirizzo del sito, in due pezzi:
// - SITO_ORIGINE: il dominio (https://...), senza barra finale;
// - SITO_BASE: la cartella in cui sta il sito ('/' se è alla radice del dominio).
// Su GitHub Pages il workflow li passa da solo (vedi .github/workflows/deploy.yml):
// con il dominio collegato valgono https://valdungeon.org e '/'.
// I valori qui sotto servono solo per `npm run dev` e `npm run build` sul tuo computer.
const SITO_ORIGINE = origineSicura(process.env.SITO_ORIGINE || 'https://valdungeon.org');
const SITO_BASE = process.env.SITO_BASE || '/';

// Sito statico: `npm run build` produce la cartella dist/.
export default defineConfig({
  site: SITO_ORIGINE,
  base: SITO_BASE,
  trailingSlash: 'always',
  // La sitemap lascia fuori le serate passate (hanno noindex).
  integrations: [sitemap({ filter: (pagina) => paginaDaIndicizzare(pagina, oggiARoma()) })],
  build: { format: 'directory' },
});
