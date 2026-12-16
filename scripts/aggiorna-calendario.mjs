// Scarica il Google Foglio del calendario come CSV e aggiorna
// src/data/calendario-foglio.json, che il sito legge al build.
//
// Uso: CALENDARIO_CSV_URL="https://docs.google.com/.../export?format=csv&gid=0" npm run calendario
//
// Senza CALENDARIO_CSV_URL, o se il download fallisce, resta l'ultima copia
// buona già nel repository: il sito continua a funzionare.
import { readFile, writeFile } from 'node:fs/promises';
import { parseCsv } from './lib/csv.mjs';

const DESTINAZIONE = new URL('../src/data/calendario-foglio.json', import.meta.url);
const url = process.env.CALENDARIO_CSV_URL;

async function main() {
  if (!url) {
    console.info('[calendario] CALENDARIO_CSV_URL non impostato: uso la copia salvata.');
    return;
  }
  const precedente = JSON.parse(await readFile(DESTINAZIONE, 'utf8'));
  try {
    const risposta = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!risposta.ok) throw new Error(`HTTP ${risposta.status}`);
    const righe = parseCsv(await risposta.text());
    const intestazioni = (righe[0] ?? []).map((c) => c.trim().toLowerCase());
    if (!intestazioni.includes('data') || !intestazioni.includes('luogo')) {
      throw new Error('mancano le colonne Data e Luogo');
    }
    const aggiornato = new Date().toISOString().slice(0, 10);
    await writeFile(DESTINAZIONE, `${JSON.stringify({ ...precedente, aggiornato, righe }, null, 2)}\n`);
    console.info(`[calendario] aggiornato: ${righe.length - 1} righe.`);
  } catch (errore) {
    console.warn(`[calendario] download non riuscito (${errore.message}): uso la copia salvata.`);
  }
}

await main();
