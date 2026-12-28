import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  parseData,
  parseOrario,
  eventiDaFoglio,
  dividiPerData,
  intervallo,
  linkSicuro,
  ricercaMappa,
  righePubbliche,
} from '../scripts/lib/calendario.mjs';
import { calendarioICS, piega } from '../scripts/lib/ics.mjs';
import { parseCsv } from '../scripts/lib/csv.mjs';

const sedi = JSON.parse(readFileSync(new URL('../src/data/sedi.json', import.meta.url)));
const foglio = JSON.parse(readFileSync(new URL('../src/data/calendario-foglio.json', import.meta.url)));
const INTESTAZIONI = ['Data', 'Giorno', 'Luogo', 'Orario', 'Specifica'];

test('parseData accetta i due formati del Foglio e scarta il resto', () => {
  assert.equal(parseData('09/02/2024'), '2024-02-09');
  assert.equal(parseData('20/2/2026'), '2026-02-20');
  assert.equal(parseData('c'), null);
  assert.equal(parseData('31/2/2026'), null);
  assert.equal(parseData(''), null);
});

test('parseOrario riconosce gli intervalli e tiene il testo libero', () => {
  assert.deepEqual(parseOrario('21:00 - 00:30'), { testo: '21:00–00:30', inizio: '21:00', fine: '00:30' });
  assert.deepEqual(parseOrario('mattina'), { testo: 'mattina', inizio: null, fine: null });
  assert.equal(parseOrario('---'), null);
  assert.equal(parseOrario(undefined), null);
});

test('le righe vuote, i segnaposto e le date sbagliate non vanno sul sito', () => {
  const eventi = eventiDaFoglio(
    [INTESTAZIONI, ['16/02/2024', 'Venerdì', '---', '---'], ['10/1/2025', 'venerdì', '***'], ['31/05/2024', 'Venerdì'], ['c', 'sabato', 'Festa']],
    sedi,
  );
  assert.equal(eventi.length, 0);
});

test('una game night diventa titolo, sede e comune leggibili', () => {
  const [evento] = eventiDaFoglio(
    [INTESTAZIONI, ['20/2/2026', 'venerdì', 'Mattatoio @ Figline Incisa GN#53 SERATA VIP', '21:00 - 00:00']],
    sedi,
  );
  assert.equal(evento.titolo, 'Game Night #53');
  assert.equal(evento.sede.nome, 'Centro Giovani “Il Mattatoio”');
  assert.equal(evento.sede.comune, 'Figline e Incisa Valdarno');
  assert.equal(evento.descrizione, 'Serata VIP');
  assert.deepEqual(evento.tipi, ['game-night']);
  assert.equal(evento.id, '2026-02-20-game-night-53');
});

test('Biblioteche in Gioco prende la biblioteca del comune e il progetto', () => {
  const [evento] = eventiDaFoglio(
    [INTESTAZIONI, ['20/12/2025', 'sabato', 'Biblioteche in gioco @ Pian di Scò']],
    sedi,
  );
  assert.equal(evento.titolo, 'Biblioteche in Gioco');
  assert.equal(evento.sede.comune, 'Castelfranco Piandiscò');
  assert.equal(evento.progetto, 'biblioteche-in-gioco');
  assert.deepEqual(evento.tipi, ['biblioteca']);
});

test('le serate LudoCulture portano al progetto Ludo-Culture', () => {
  const [evento] = eventiDaFoglio(
    [INTESTAZIONI, ['11/12/2026', 'venerdì', 'LudoCulture @ San Giovanni Valdarno', '21:00 - 01:00']],
    sedi,
  );
  assert.equal(evento.titolo, 'Ludo-Culture');
  assert.equal(evento.progetto, 'ludo-culture');
  assert.equal(evento.sede.comune, 'San Giovanni Valdarno');
  assert.match(evento.sede.nome, /Sala della Musica/);
});

test('la scheda porta l’indirizzo del luogo, anche per le biblioteche', () => {
  const [ludo, biblioteca] = eventiDaFoglio(
    [
      INTESTAZIONI,
      ['11/12/2026', 'venerdì', 'LudoCulture @ San Giovanni Valdarno'],
      ['12/12/2026', 'sabato', 'Biblioteche in gioco @ Montevarchi (?)'],
    ],
    sedi,
  );
  assert.equal(ludo.sede.indirizzo, 'Piazza della Libertà 1');
  assert.equal(biblioteca.sede.indirizzo, 'Via della Ginestra 21');
});

test('la mappa cerca indirizzo e comune, senza il nome della sala', () => {
  const base = { nome: 'Sala', comune: 'Montevarchi', indirizzo: 'Via Roma 1' };
  assert.equal(ricercaMappa(base), 'Via Roma 1, Montevarchi');
  assert.equal(ricercaMappa({ ...base, indirizzo: '' }), 'Montevarchi');
  assert.equal(ricercaMappa({ ...base, mappa: 'Biblioteca, Montevarchi' }), 'Biblioteca, Montevarchi');
  assert.equal(ricercaMappa({ ...base, mappa: '' }), null);
  assert.equal(ricercaMappa({ ...base, comune: '' }), null);
});

test('con la colonna Pubblica passano solo le righe spuntate', () => {
  const eventi = eventiDaFoglio(
    [
      [...INTESTAZIONI, 'Pubblica', 'Tipo'],
      ['4/12/2026', 'venerdì', 'Conkarma GN#', '', '', 'FALSE', 'Game night'],
      ['11/12/2026', 'venerdì', 'LudoCulture @ San Giovanni Valdarno', '21:00 - 01:00', '', 'TRUE', 'Gioco di ruolo'],
    ],
    sedi,
  );
  assert.equal(eventi.length, 1);
  assert.deepEqual(eventi[0].tipi, ['gdr']);
});

test('con la colonna Pubblica la cella vuota vale solo per le serate prima del 2027', () => {
  const riga = (data, pubblica) => [data, 'venerdì', 'Conkarma GN#', '', '', pubblica];
  const eventi = eventiDaFoglio(
    [
      [...INTESTAZIONI, 'Pubblica'],
      riga('4/12/2026', ''),
      riga('11/12/2026', 'FALSE'),
      riga('31/12/2026'),
      riga('1/1/2027', ''),
      riga('15/1/2027'),
      riga('22/1/2027', 'TRUE'),
    ],
    sedi,
  );
  assert.deepEqual(eventi.map((e) => e.data), ['2026-12-04', '2026-12-31', '2027-01-22']);
});

test('righePubbliche toglie serate nascoste, righe vuote e colonne sconosciute', () => {
  const righe = righePubbliche([
    ['Data', 'Luogo', 'Pubblica', 'Note', 'Specifica'],
    ['8/1/2027', 'Serata nascosta', 'FALSE', 'nota', ''],
    ['15/1/2027', 'Conkarma GN#', ' true ', 'nota', ''],
    ['22/1/2027', '', 'TRUE', '', ''],
    ['4/12/2026', 'Conkarma GN#', '', 'nota', 'Tavolo GDR'],
  ]);
  assert.deepEqual(righe, [
    ['Data', 'Luogo', 'Pubblica', 'Specifica'],
    ['15/1/2027', 'Conkarma GN#', 'true'],
    ['4/12/2026', 'Conkarma GN#', '', 'Tavolo GDR'],
  ]);
});

test('senza la colonna Pubblica il Foglio viene rifiutato e le serate dal 2027 restano nascoste', () => {
  const righe = [['Data', 'Luogo', 'Pubblicare'], ['15/1/2027', 'Conkarma GN#', 'FALSE']];
  assert.throws(() => righePubbliche(righe), /pubblica/);
  assert.deepEqual(eventiDaFoglio(righe, sedi), []);
});

test('senza indicazioni l’ingresso è gratuito, un testo sconosciuto non lo è mai', () => {
  const riga = (ingresso) => ['11/12/2026', 'venerdì', 'Conkarma GN#', '', '', ingresso];
  const eventi = eventiDaFoglio(
    [[...INTESTAZIONI, 'Ingresso'], riga('Gratuito'), riga('offerta libera'), riga('Contributo'), riga(''), riga('5 euro'), riga('Soci'), riga('Ingresso gratuito')],
    sedi,
  );
  assert.deepEqual(eventi.map((e) => e.ingresso), ['gratuito', 'offerta', 'contributo', 'gratuito', 'contributo', 'soci', 'gratuito']);
  const [senzaColonna] = eventiDaFoglio([INTESTAZIONI, ['11/12/2026', 'venerdì', 'Conkarma GN#']], sedi);
  assert.equal(senzaColonna.ingresso, 'gratuito');
});

test('gli id restano unici anche con due eventi uguali nello stesso giorno', () => {
  const riga = ['4/12/2026', 'venerdì', 'LudoCulture @ San Giovanni Valdarno'];
  const eventi = eventiDaFoglio([INTESTAZIONI, riga, riga], sedi);
  assert.deepEqual(eventi.map((e) => e.id), ['2026-12-04-ludo-culture', '2026-12-04-ludo-culture-2']);
});

test('il Foglio reale produce eventi ordinati e divisi tra prossimi e passati', () => {
  const eventi = eventiDaFoglio(foglio.righe, sedi);
  assert.ok(eventi.length > 100);
  const { prossimi, passati } = dividiPerData(eventi, '2026-12-01');
  assert.equal(prossimi[0].data, '2026-12-04');
  assert.ok(passati[0].data < '2026-12-01');
  assert.ok(eventi.every((e) => e.sede.comune !== undefined));
});

test("l'orario dopo mezzanotte finisce il giorno dopo", () => {
  const tempo = intervallo({ data: '2026-12-11', orario: { inizio: '21:00', fine: '01:00' } });
  assert.deepEqual(tempo, { tuttoIlGiorno: false, inizio: '2026-12-11T21:00', fine: '2026-12-12T01:00' });
  assert.equal(intervallo({ data: '2026-12-31', orario: null }).fine, '2027-01-01');
});

test('il file .ics ha righe CRLF, fuso di Roma e testo con escape', () => {
  const [evento] = eventiDaFoglio(
    [INTESTAZIONI, ['11/12/2026', 'venerdì', 'LudoCulture @ San Giovanni Valdarno', '21:00 - 01:00', 'Giochi, carte; dadi']],
    sedi,
  );
  const ics = calendarioICS([evento], { sitoUrl: 'https://valdungeon.org', adesso: new Date('2026-12-01T10:00:00Z') });
  assert.match(ics, /DTSTART;TZID=Europe\/Rome:20261211T210000\r\n/);
  assert.match(ics, /DTEND;TZID=Europe\/Rome:20261212T010000\r\n/);
  assert.match(ics, /DESCRIPTION:Giochi\\, carte\\; dadi/);
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  assert.ok(piega('x'.repeat(200)).split('\r\n').every((r) => r.length <= 75));
});

test('parseCsv gestisce virgolette e a capo nelle celle', () => {
  assert.deepEqual(parseCsv('Data,Luogo\n1/1/2027,"Sala ""Soci"", Coop"\r\n'), [
    ['Data', 'Luogo'],
    ['1/1/2027', 'Sala "Soci", Coop'],
  ]);
});

test('dal Foglio passano solo link http e https', () => {
  assert.equal(linkSicuro('https://example.org/evento'), 'https://example.org/evento');
  assert.equal(linkSicuro('javascript:alert(1)'), null);
  assert.equal(linkSicuro('www.senza-schema.it'), null);
  assert.equal(linkSicuro(''), null);
});
