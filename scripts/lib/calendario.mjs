// Trasforma le righe del Google Foglio "Calendario impegni ValDungeon" negli
// eventi del sito. Funzioni pure: nessun accesso a rete o disco, così i test
// le provano direttamente e lo stesso codice gira nel build di Astro.

export const TIPI = Object.freeze({
  'game-night': 'Game night',
  gdr: 'Gioco di ruolo',
  biblioteca: 'Biblioteca',
  festival: 'Festival e fiere',
  scuola: 'Scuola e formazione',
  privato: 'Evento privato',
});

// Nomi del menu a tendina "Tipo" proposto per il Foglio.
const TIPO_DA_ETICHETTA = Object.freeze({
  'game night': 'game-night',
  'gioco di ruolo': 'gdr',
  'festival o fiera': 'festival',
  biblioteca: 'biblioteca',
  'scuola o formazione': 'scuola',
  'evento privato': 'privato',
});

/** Colonna "Ingresso" del Foglio: vuota = gratuito; un testo che non conosciamo non va mai spacciato per gratis. */
export function parseIngresso(testo) {
  const pulito = (testo ?? '').trim().toLowerCase();
  if (VUOTI.test(pulito) || /^(ingresso )?(gratis|gratuit[oa]|liber[oa])$/.test(pulito)) return 'gratuito';
  if (/^(solo |per i )?soci$/.test(pulito)) return 'soci';
  return /^(a )?offerta( libera)?$/.test(pulito) ? 'offerta' : 'contributo';
}

const VUOTI = /^[\s\-*?]*$/;
const SI = /^(true|vero|s[iì]|x|1)$/i;

// La colonna "Pubblica" si usa dal 2027: le serate prima di questa data hanno la cella vuota e restano online.
// La data è fissa apposta: una serata nascosta non deve comparire da sola quando diventa passata.
const PUBBLICA_DAL = '2027-01-01';

export function slugify(testo) {
  return testo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Solo link http(s) assoluti: niente javascript: o altri schemi dal Foglio. */
export function linkSicuro(testo) {
  try {
    const url = new URL(testo);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

/** "20/2/2026" o "09/02/2024" → "2026-02-20"; null se non è una data valida. */
export function parseData(testo) {
  const m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(testo ?? '');
  if (!m) return null;
  const [giorno, mese, anno] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(anno, mese - 1, giorno));
  if (d.getUTCFullYear() !== anno || d.getUTCMonth() !== mese - 1 || d.getUTCDate() !== giorno) {
    return null;
  }
  return d.toISOString().slice(0, 10);
}

/** "21:00 - 00:30" → { testo, inizio: "21:00", fine: "00:30" }; testo libero altrimenti. */
export function parseOrario(testo) {
  const pulito = (testo ?? '').trim();
  if (VUOTI.test(pulito)) return null;
  const m = /^(\d{1,2})[:.](\d{2})\s*-\s*(\d{1,2})[:.](\d{2})$/.exec(pulito);
  if (!m) return { testo: pulito, inizio: null, fine: null };
  const ora = (h, min) => `${h.padStart(2, '0')}:${min}`;
  const inizio = ora(m[1], m[2]);
  const fine = ora(m[3], m[4]);
  return { testo: `${inizio}–${fine}`, inizio, fine };
}

function cella(riga, indici, nome) {
  const i = indici[nome];
  return i === undefined ? '' : String(riga[i] ?? '').trim();
}

function indiciColonne(intestazioni) {
  return Object.fromEntries(
    intestazioni.map((nome, i) => [String(nome).trim().toLowerCase(), i]),
  );
}

function trovaSede(testoMinuscolo, sedi) {
  return sedi.sedi.find((s) => testoMinuscolo.startsWith(s.chiave)) ?? null;
}

function comuneDa(testo, sedi) {
  const chiave = testo.toLowerCase().replace(/\(\?\)/g, '').trim();
  return sedi.comuni[chiave] ?? null;
}

function tipiDa(luogo, specifica, haGameNight) {
  const l = luogo.toLowerCase();
  const tipi = new Set();
  if (haGameNight || /ludoculture|late night|conkarma|mattatoio|sala soci|minigolf|giochi sotto le stelle/.test(l)) {
    tipi.add('game-night');
  }
  if (/bibliotec|fornaci|libera ludum/.test(l)) tipi.add('biblioteca');
  if (/comics|festival|think|paleofest|perdono|festa|fiera/.test(l)) tipi.add('festival');
  if (/scuola/.test(l)) tipi.add('scuola');
  if (/gdr|ruolo/i.test(specifica)) tipi.add('gdr');
  if (tipi.size === 0) tipi.add('game-night');
  return [...tipi];
}

function progettoDa(luogo) {
  const l = luogo.toLowerCase();
  if (l.includes('ludoculture') || l.includes('ludo-culture')) return 'ludo-culture';
  if (l.includes('biblioteche in gioco')) return 'biblioteche-in-gioco';
  if (l.includes('palomar')) return 'gamin-palomar';
  if (l.includes('paleofest')) return 'paleofest';
  if (l.includes('think')) return 'think-festival';
  return null;
}

function daPubblicare(data, pubblica) {
  if (SI.test(pubblica)) return true;
  return pubblica === '' && data < PUBBLICA_DAL;
}

const COLONNE = ['data', 'giorno', 'luogo', 'orario', 'pubblica', 'specifica', 'tipo', 'sede', 'link', 'ingresso', 'annullato'];

function senzaVuotiInFondo(celle) {
  const ultima = celle.findLastIndex((c) => c !== '');
  return celle.slice(0, ultima + 1);
}

/**
 * Il CSV del Foglio ridotto a ciò che può stare nel repository, che è pubblico:
 * solo le righe da pubblicare e solo le colonne che il sito usa.
 */
export function righePubbliche(righe) {
  const [intestazioni = [], ...dati] = righe;
  const indici = indiciColonne(intestazioni);
  const mancanti = ['data', 'luogo', 'pubblica'].filter((nome) => !(nome in indici));
  if (mancanti.length > 0) throw new Error(`nel Foglio mancano le colonne: ${mancanti.join(', ')}`);

  const tenute = intestazioni.map((_, i) => i).filter((i) => COLONNE.includes(intestazioni[i].trim().toLowerCase()));
  const visibili = dati.filter((riga) => {
    const data = parseData(cella(riga, indici, 'data'));
    return data && !VUOTI.test(cella(riga, indici, 'luogo')) && daPubblicare(data, cella(riga, indici, 'pubblica'));
  });
  return [intestazioni, ...visibili].map((riga) => senzaVuotiInFondo(tenute.map((i) => (riga[i] ?? '').trim())));
}

/**
 * Una riga del Foglio → evento, o null se la riga non va pubblicata.
 * Serve la spunta in "Pubblica" (tranne che per le serate prima del 2027 con
 * la cella vuota o senza colonna); in ogni caso si scartano le righe senza data valida o senza luogo (venerdì vuoti, "---", "***").
 */
export function normalizzaRiga(riga, indici, sedi) {
  const data = parseData(cella(riga, indici, 'data'));
  const luogo = cella(riga, indici, 'luogo').replace(/\s+/g, ' ');
  if (!data || VUOTI.test(luogo)) return null;
  if (!daPubblicare(data, cella(riga, indici, 'pubblica'))) return null;

  const [primaParte, dopoChiocciola = ''] = luogo.split('@').map((p) => p.trim());
  const gn = /\bGN#\s*(\d+)?\?*/i.exec(luogo);
  const vip = /serata vip/i.test(luogo);
  const pulisci = (t) =>
    t.replace(/\bGN#\s*\d*\?*/gi, '').replace(/serata vip/gi, '').replace(/\(\?\)/g, '').trim();
  const base = pulisci(primaParte);
  const dove = pulisci(dopoChiocciola);

  const titolo = gn
    ? `Game Night${gn[1] ? ` #${gn[1]}` : ''}`
    : base
        .replace(/^biblioteche in gioco$/i, 'Biblioteche in Gioco')
        .replace(/^ludo-?culture$/i, 'Ludo-Culture');

  const sede = sedeDa({ base, dove, luogo, sedi });
  const specifica = cella(riga, indici, 'specifica');
  const tipoColonna = TIPO_DA_ETICHETTA[cella(riga, indici, 'tipo').toLowerCase()];
  const tipi = tipoColonna ? [tipoColonna] : tipiDa(luogo, specifica, Boolean(gn));

  return {
    data,
    titolo,
    sede,
    orario: parseOrario(cella(riga, indici, 'orario')),
    tipi,
    descrizione: [vip ? 'Serata VIP' : '', specifica].filter(Boolean).join('. '),
    link: linkSicuro(cella(riga, indici, 'link')),
    ingresso: parseIngresso(cella(riga, indici, 'ingresso')),
    annullato: SI.test(cella(riga, indici, 'annullato')),
    progetto: progettoDa(luogo),
  };
}

function sedeDa({ base, dove, luogo, sedi }) {
  const minuscolo = luogo.toLowerCase();
  if (minuscolo.startsWith('biblioteche in gioco') && dove) {
    const biblioteca = sedi.biblioteche[dove.toLowerCase()];
    if (biblioteca) return { ...biblioteca };
  }
  const nota = trovaSede(minuscolo, sedi);
  const comune = (dove && comuneDa(dove, sedi)) || nota?.comune || '';
  const nome = nota?.nome || (dove && !comuneDa(dove, sedi) ? dove : base);
  return { nome, comune, indirizzo: nota?.indirizzo ?? '', mappa: nota?.mappa };
}

/**
 * Testo da cercare su OpenStreetMap, o null se il luogo non si può indicare.
 * Il nome della sala resta fuori: insieme all'indirizzo la ricerca non trova niente.
 */
export function ricercaMappa(sede) {
  if (sede.mappa !== undefined) return sede.mappa || null;
  if (!sede.comune) return null;
  return [sede.indirizzo, sede.comune].filter(Boolean).join(', ');
}

/** Tutte le righe → eventi pubblicabili, in ordine di data, con un id unico. */
export function eventiDaFoglio(righe, sedi) {
  const [intestazioni = [], ...dati] = righe;
  const indici = indiciColonne(intestazioni);
  const eventi = dati
    .map((riga) => normalizzaRiga(riga, indici, sedi))
    .filter(Boolean)
    .sort((a, b) => a.data.localeCompare(b.data));

  const visti = new Map();
  return eventi.map((evento) => {
    const radice = `${evento.data}-${slugify(evento.titolo)}`;
    const n = (visti.get(radice) ?? 0) + 1;
    visti.set(radice, n);
    return { ...evento, id: n === 1 ? radice : `${radice}-${n}` };
  });
}

/** Separa gli eventi da oggi in poi da quelli passati (date ISO, ora di Roma). */
export function dividiPerData(eventi, oggiISO) {
  return {
    prossimi: eventi.filter((e) => e.data >= oggiISO),
    passati: eventi.filter((e) => e.data < oggiISO).reverse(),
  };
}

/** Data di oggi a Roma come "AAAA-MM-GG". */
export function oggiARoma(adesso = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(adesso);
}

function giornoDopo(dataISO) {
  const d = new Date(`${dataISO}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Inizio e fine come "AAAA-MM-GGThh:mm"; la fine passa al giorno dopo se scavalca la mezzanotte. */
export function intervallo(evento) {
  const { data, orario } = evento;
  if (!orario?.inizio) return { tuttoIlGiorno: true, inizio: data, fine: giornoDopo(data) };
  const dataFine = orario.fine <= orario.inizio ? giornoDopo(data) : data;
  return { tuttoIlGiorno: false, inizio: `${data}T${orario.inizio}`, fine: `${dataFine}T${orario.fine}` };
}

/** Scarto dell'ora di Roma da UTC in quel giorno, come "+01:00" o "+02:00" (ora legale). */
export function scartoRoma(dataISO) {
  const parti = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Rome', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${dataISO}T12:00:00Z`));
  const nome = parti.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT+01:00';
  return nome === 'GMT' ? '+00:00' : nome.replace('GMT', '');
}

/** Inizio e fine con fuso orario per schema.org (es. "2026-12-04T21:00:00+01:00"); solo data se dura tutto il giorno. */
export function intervalloSchema(evento) {
  const t = intervallo(evento);
  if (t.tuttoIlGiorno) return { inizio: t.inizio, fine: t.inizio };
  const conFuso = (dataOra) => `${dataOra}:00${scartoRoma(dataOra.slice(0, 10))}`;
  return { inizio: conFuso(t.inizio), fine: conFuso(t.fine) };
}
