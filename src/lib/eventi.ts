// Eventi del sito, calcolati al build dal Foglio salvato in src/data.
import foglio from '../data/calendario-foglio.json';
import sedi from '../data/sedi.json';
import {
  eventiDaFoglio,
  dividiPerData,
  oggiARoma,
  TIPI,
} from '../../scripts/lib/calendario.mjs';

export interface Evento {
  id: string;
  data: string;
  titolo: string;
  sede: { nome: string; comune: string; indirizzo: string };
  orario: { testo: string; inizio: string | null; fine: string | null } | null;
  tipi: (keyof typeof TIPI)[];
  descrizione: string;
  link: string | null;
  ingresso: 'gratuito' | 'offerta' | 'soci' | 'contributo';
  annullato: boolean;
  progetto: string | null;
}

export const tutti: Evento[] = eventiDaFoglio(foglio.righe, sedi);
export const oggi: string = oggiARoma();
export const { prossimi, passati } = dividiPerData(tutti, oggi) as {
  prossimi: Evento[];
  passati: Evento[];
};
export const prossimo: Evento | undefined = prossimi.find((e) => !e.annullato);
export const aggiornatoIl: string = foglio.aggiornato;
export { TIPI };

const comeData = (iso: string) => new Date(`${iso}T12:00:00Z`);
const formato = (opzioni: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...opzioni });

const giornoSettimana = formato({ weekday: 'long' });
const giornoBreve = formato({ weekday: 'short' });
const meseLungo = formato({ month: 'long' });
const meseBreve = formato({ month: 'short' });
const dataEstesa = formato({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const meseAnno = formato({ month: 'long', year: 'numeric' });

const maiuscola = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const fmt = {
  giorno: (iso: string) => String(comeData(iso).getUTCDate()),
  settimana: (iso: string) => maiuscola(giornoSettimana.format(comeData(iso))),
  settimanaBreve: (iso: string) => giornoBreve.format(comeData(iso)).replace('.', ''),
  mese: (iso: string) => meseLungo.format(comeData(iso)),
  meseBreve: (iso: string) => meseBreve.format(comeData(iso)).replace('.', ''),
  estesa: (iso: string) => maiuscola(dataEstesa.format(comeData(iso))),
  meseAnno: (iso: string) => maiuscola(meseAnno.format(comeData(iso))),
  anno: (iso: string) => iso.slice(0, 4),
};

export function orarioTesto(evento: Evento): string {
  return evento.orario?.testo ?? 'Orario da definire';
}

export function dove(evento: Evento): string {
  const { nome, comune } = evento.sede;
  if (!nome) return comune;
  if (!comune || nome.includes(comune)) return nome;
  return `${nome}, ${comune}`;
}

/** Giorni da oggi alla data (0 = oggi). */
export function traGiorni(iso: string): number {
  const ms = comeData(iso).getTime() - comeData(oggi).getTime();
  return Math.round(ms / 86_400_000);
}

export function quando(iso: string): string {
  const n = traGiorni(iso);
  if (n === 0) return 'Stasera';
  if (n === 1) return 'Domani';
  if (n > 1 && n < 7) return `Tra ${n} giorni`;
  return fmt.settimana(iso);
}

export function linkMappa(evento: Evento): string | null {
  const q = [evento.sede.indirizzo, evento.sede.nome, evento.sede.comune].filter(Boolean).join(', ');
  if (!evento.sede.comune) return null;
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(q)}`;
}

export function comuniDi(eventi: Evento[]): string[] {
  return [...new Set(eventi.map((e) => e.sede.comune).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'it'),
  );
}

export function tipiDi(eventi: Evento[]): (keyof typeof TIPI)[] {
  const presenti = new Set(eventi.flatMap((e) => e.tipi));
  return (Object.keys(TIPI) as (keyof typeof TIPI)[]).filter((t) => presenti.has(t));
}

export interface Mese {
  chiave: string;
  titolo: string;
  settimane: ({ iso: string; eventi: Evento[] } | null)[][];
}

/** Griglia lunedì-domenica dei mesi indicati ("AAAA-MM"). */
export function griglieMesi(chiavi: string[], eventi: Evento[]): Mese[] {
  return chiavi.map((chiave) => {
    const [anno, mese] = chiave.split('-').map(Number);
    const giorni = new Date(Date.UTC(anno, mese, 0)).getUTCDate();
    const primo = (new Date(Date.UTC(anno, mese - 1, 1)).getUTCDay() + 6) % 7;
    const celle = [
      ...Array.from({ length: primo }, () => null),
      ...Array.from({ length: giorni }, (_, i) => {
        const iso = `${chiave}-${String(i + 1).padStart(2, '0')}`;
        return { iso, eventi: eventi.filter((e) => e.data === iso) };
      }),
    ];
    const settimane = Array.from({ length: Math.ceil(celle.length / 7) }, (_, i) => {
      const riga = celle.slice(i * 7, i * 7 + 7);
      return [...riga, ...Array.from({ length: 7 - riga.length }, () => null)];
    });
    return { chiave, titolo: fmt.meseAnno(`${chiave}-01`), settimane };
  });
}
