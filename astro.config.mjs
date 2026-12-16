// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { oggiARoma } from './scripts/lib/calendario.mjs';
import { paginaDaIndicizzare } from './scripts/lib/seo.mjs';

// Indirizzo del sito, in due pezzi:
// - SITO_ORIGINE: il dominio (https://...), senza barra finale;
// - SITO_BASE: la cartella in cui sta il sito ('/' se è alla radice del dominio).
// Su GitHub Pages il workflow li passa da solo (vedi .github/workflows/deploy.yml):
// oggi valgono https://mailprofdigitale.github.io e /sito-valdungeon;
// quando colleghi un dominio proprio a Pages diventano https://dominio e '/' senza toccare nulla.
// I valori qui sotto servono solo per `npm run dev` e `npm run build` sul tuo computer.
const SITO_ORIGINE = process.env.SITO_ORIGINE || 'https://mailprofdigitale.github.io';
const SITO_BASE = process.env.SITO_BASE || '/sito-valdungeon';

// Sito statico: `npm run build` produce la cartella dist/.
export default defineConfig({
  site: SITO_ORIGINE,
  base: SITO_BASE,
  trailingSlash: 'always',
  // La sitemap lascia fuori le serate passate (hanno noindex).
  integrations: [sitemap({ filter: (pagina) => paginaDaIndicizzare(pagina, oggiARoma()) })],
  build: { format: 'directory' },
});
