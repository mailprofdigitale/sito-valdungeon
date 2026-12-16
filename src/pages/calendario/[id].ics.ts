import type { APIRoute, GetStaticPaths } from 'astro';
import { tutti, prossimi } from '../../lib/eventi';
import { calendarioICS } from '../../../scripts/lib/ics.mjs';
import { SITO_URL } from '../../data/associazione';

// Un file .ics per ogni serata futura ("Aggiungi al calendario").
export const getStaticPaths: GetStaticPaths = () =>
  prossimi.map((evento) => ({ params: { id: evento.id } }));

export const GET: APIRoute = ({ params }) => {
  const evento = tutti.find((e) => e.id === params.id);
  if (!evento) return new Response('Serata non trovata', { status: 404 });
  return new Response(calendarioICS([evento], { sitoUrl: SITO_URL, nome: evento.titolo }), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
