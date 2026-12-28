// Piccoli aiuti per la SEO, usati dal layout e dalla sitemap.

/** Accorcia una description a fine parola, entro `massimo` caratteri (Google ne mostra circa 155). */
export function riassunto(testo, massimo = 155) {
  const pulito = testo.replace(/\s+/g, ' ').trim();
  if (pulito.length <= massimo) return pulito;
  const taglio = pulito.slice(0, massimo - 1);
  const ultimoSpazio = taglio.lastIndexOf(' ');
  return `${taglio.slice(0, ultimoSpazio > 0 ? ultimoSpazio : taglio.length).replace(/[\s,;:.–-]+$/, '')}…`;
}

/**
 * Indirizzo del sito sempre in https, tranne quando si prova in locale.
 * GitHub Pages comunica http://dominio finché "Enforce HTTPS" non è attivo, e quell'indirizzo
 * finirebbe in canonical, sitemap e anteprime dei link.
 */
export function origineSicura(origine) {
  return origine.replace(/^http:\/\/(?!localhost\b|127\.0\.0\.1\b)/i, 'https://');
}

/**
 * false per le schede delle serate già passate: hanno noindex, quindi non vanno nella sitemap.
 * Il sito si ripubblica ogni mattina, così una serata esce dalla sitemap il giorno dopo.
 */
export function paginaDaIndicizzare(indirizzo, oggiISO) {
  const data = new URL(indirizzo).pathname.match(/\/calendario\/(\d{4}-\d{2}-\d{2})-/)?.[1];
  return !data || data >= oggiISO;
}
