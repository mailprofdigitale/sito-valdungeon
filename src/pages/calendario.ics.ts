import type { APIRoute } from 'astro';
import { prossimi, passati } from '../lib/eventi';
import { calendarioICS } from '../../scripts/lib/ics.mjs';
import { SITO_URL } from '../data/associazione';

// Calendario completo a cui abbonarsi: le date future e gli ultimi tre mesi.
const treMesiFa = new Date(Date.now() - 92 * 86_400_000).toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  const eventi = [...passati.filter((e) => e.data >= treMesiFa).reverse(), ...prossimi];
  return new Response(calendarioICS(eventi, { sitoUrl: SITO_URL, nome: 'Serate ValDungeon' }), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
