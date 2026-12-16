// robots.txt generato al build, così l'indirizzo della sitemap segue il dominio del sito
// (oggi GitHub Pages, domani il dominio proprio) senza toccare nulla.
// Nota: i motori di ricerca leggono robots.txt solo alla radice del dominio,
// quindi conta davvero quando il sito avrà un dominio suo.
import type { APIRoute } from 'astro';
import { SITO_URL } from '../data/associazione';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', SITO_URL).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
