// File iCalendar (RFC 5545) per "Aggiungi al calendario" e per l'abbonamento
// al calendario completo. Gli orari sono ora locale di Roma (TZID).
import { intervallo } from './calendario.mjs';

const VTIMEZONE_ROMA = [
  'BEGIN:VTIMEZONE',
  'TZID:Europe/Rome',
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:+0100',
  'TZOFFSETTO:+0200',
  'TZNAME:CEST',
  'DTSTART:19700329T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0200',
  'TZOFFSETTO:+0100',
  'TZNAME:CET',
  'DTSTART:19701025T030000',
  'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
];

export function escapeTesto(testo) {
  return String(testo)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/([,;])/g, '\\$1');
}

/** Spezza le righe oltre 75 ottetti, come chiede la RFC. */
export function piega(riga) {
  const byte = new TextEncoder();
  const parti = [];
  let corrente = '';
  for (const carattere of riga) {
    const limite = parti.length === 0 ? 75 : 74;
    if (byte.encode(corrente + carattere).length > limite) {
      parti.push(corrente);
      corrente = carattere;
    } else {
      corrente += carattere;
    }
  }
  parti.push(corrente);
  return parti.join('\r\n ');
}

const compatta = (iso) => iso.replace(/[-:]/g, '');

function vevent(evento, sitoUrl, timbro) {
  const tempo = intervallo(evento);
  const luogo = [evento.sede.nome, evento.sede.indirizzo, evento.sede.comune].filter(Boolean).join(', ');
  const url = new URL(`calendario/${evento.id}/`, sitoUrl.endsWith('/') ? sitoUrl : `${sitoUrl}/`).href;
  const date = tempo.tuttoIlGiorno
    ? [`DTSTART;VALUE=DATE:${compatta(tempo.inizio)}`, `DTEND;VALUE=DATE:${compatta(tempo.fine)}`]
    : [
        `DTSTART;TZID=Europe/Rome:${compatta(tempo.inizio)}00`,
        `DTEND;TZID=Europe/Rome:${compatta(tempo.fine)}00`,
      ];
  return [
    'BEGIN:VEVENT',
    `UID:${evento.id}@valdungeon.org`,
    `DTSTAMP:${timbro}`,
    ...date,
    `SUMMARY:${escapeTesto(evento.titolo)} (ValDungeon)`,
    luogo ? `LOCATION:${escapeTesto(luogo)}` : null,
    evento.descrizione ? `DESCRIPTION:${escapeTesto(evento.descrizione)}` : null,
    `URL:${url}`,
    evento.annullato ? 'STATUS:CANCELLED' : 'STATUS:CONFIRMED',
    'END:VEVENT',
  ].filter(Boolean);
}

export function calendarioICS(eventi, { sitoUrl, nome = 'ValDungeon', adesso = new Date() }) {
  const timbro = `${adesso.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  const righe = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ValDungeon APS//Sito//IT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeTesto(nome)}`,
    'X-WR-TIMEZONE:Europe/Rome',
    ...VTIMEZONE_ROMA,
    ...eventi.flatMap((e) => vevent(e, sitoUrl, timbro)),
    'END:VCALENDAR',
  ];
  return `${righe.map(piega).join('\r\n')}\r\n`;
}
