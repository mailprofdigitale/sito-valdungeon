/**
 * Link interni al sito, sempre scritti come se il sito fosse alla radice ("/calendario/").
 * `percorso` aggiunge davanti la cartella del sito (es. "/sito-valdungeon" su GitHub Pages),
 * così i link restano giusti sia su GitHub Pages sia, più avanti, su un dominio proprio.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function percorso(p: string): string {
  return p.startsWith('/') ? `${BASE}${p}` : p;
}
