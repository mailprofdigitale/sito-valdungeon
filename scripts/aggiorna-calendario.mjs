// Scarica il Google Foglio del calendario come CSV e aggiorna
// src/data/calendario-foglio.json, che il sito legge al build.
//
// Uso: CALENDARIO_CSV_URL="https://docs.google.com/.../pub?output=csv" npm run calendario
//
// Senza CALENDARIO_CSV_URL resta la copia già nel repository. Se il download
// fallisce, in locale resta la copia; su GitHub il build si ferma e online
// rimane il sito di prima: la copia può essere vecchia e mostrare una serata
// a cui nel frattempo è stata tolta la spunta.
import { readFile, writeFile } from 'node:fs/promises';
import { setTimeout as attendi } from 'node:timers/promises';
import { parseCsv } from './lib/csv.mjs';
import { righePubbliche } from './lib/calendario.mjs';

const DESTINAZIONE = new URL('../src/data/calendario-foglio.json', import.meta.url);
const TENTATIVI = 3;
const PAUSA_MS = 5000;
const url = process.env.CALENDARIO_CSV_URL;

async function scarica(tentativo = 1) {
  try {
    const risposta = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!risposta.ok) throw new Error(`HTTP ${risposta.status}`);
    return await risposta.text();
  } catch (errore) {
    if (tentativo >= TENTATIVI) throw errore;
    await attendi(PAUSA_MS);
    return scarica(tentativo + 1);
  }
}

function comeJson({ fonte, aggiornato, righe }) {
  const elenco = righe.map((riga) => `    ${JSON.stringify(riga)}`).join(',\n');
  return `{\n  "fonte": ${JSON.stringify(fonte)},\n  "aggiornato": "${aggiornato}",\n  "righe": [\n${elenco}\n  ]\n}\n`;
}

async function main() {
  if (!url) {
    console.info('[calendario] CALENDARIO_CSV_URL non impostato: uso la copia salvata.');
    return;
  }
  try {
    const precedente = JSON.parse(await readFile(DESTINAZIONE, 'utf8'));
    const righe = righePubbliche(parseCsv(await scarica()));
    const aggiornato = new Date().toISOString().slice(0, 10);
    await writeFile(DESTINAZIONE, comeJson({ ...precedente, aggiornato, righe }));
    console.info(`[calendario] aggiornato: ${righe.length - 1} serate.`);
  } catch (errore) {
    if (process.env.CI) {
      console.error(`[calendario] Foglio non letto (${errore.message}): mi fermo, online resta il sito di prima.`);
      process.exitCode = 1;
      return;
    }
    console.warn(`[calendario] Foglio non letto (${errore.message}): uso la copia salvata.`);
  }
}

await main();
