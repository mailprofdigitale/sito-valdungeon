# Sito ValDungeon

Il nuovo sito di ValDungeon APS: vetrina dei progetti e calendario degli eventi per soci e pubblico. Sostituirà valdungeon.org.

È un sito **statico** fatto con [Astro](https://astro.build): `npm run build` produce la cartella `dist/` con solo HTML, CSS e immagini, da copiare sul VPS. Niente database, niente cookie, caratteri ospitati in casa.

La configurazione di Claude Code (agenti, comandi, skill e regole) è in `.claude/`; cosa contiene e da dove viene è spiegato in [.claude/LEGGIMI.md](.claude/LEGGIMI.md).

## Provarlo sul proprio computer

Serve Node.js 20 o più recente.

```sh
npm install
npm run dev        # anteprima su http://localhost:4321 che si aggiorna mentre modifichi
npm test           # test del calendario
npm run build      # sito finale in dist/
npm run preview    # guarda il sito finale
```

## Dove stanno le cose

| Cosa | File |
|---|---|
| Dati dell'associazione (sede, email, PEC, codice fiscale, social, direttivo, partner) | `src/data/associazione.ts` |
| Progetti e rassegne | `src/data/progetti.ts` |
| Calendario: copia del Google Foglio | `src/data/calendario-foglio.json` |
| Sedi delle serate (comune, indirizzo) | `src/data/sedi.json` |
| Colori, caratteri, spazi | `src/styles/tokens.css` |
| Pagine | `src/pages/` |
| Mascotte e logo (già scontornati) | `src/assets/` e `public/img/` |

Nel sito i dati mancanti compaiono con un'etichetta arancio **da completare**: basta riempire il campo corrispondente (quasi sempre in `associazione.ts`) e l'etichetta sparisce.

## Il calendario

Il Foglio "Calendario impegni ValDungeon" resta l'unica fonte. Al build il sito:

1. scarica il Foglio come CSV, se è impostata la variabile `CALENDARIO_CSV_URL` (altrimenti usa la copia in `src/data/calendario-foglio.json`; se il download fallisce, tiene l'ultima copia buona);
2. scarta le righe senza data valida o senza luogo (venerdì vuoti, `---`, `***`);
3. ricava titolo, sede, comune e tipo dal testo di "Luogo" (es. `Mattatoio @ Figline Incisa GN#53` diventa "Game Night #53, Il Mattatoio, Figline e Incisa Valdarno");
4. crea la pagina di ogni serata, il file `.ics` per "Aggiungi al calendario" e `/calendario.ics` per abbonarsi.

Quando nel Foglio arriveranno le colonne proposte (**Pubblica**, **Tipo**, **Sede**, **Link**, **Annullato**) il sito le usa già: con "Pubblica" presente vanno online solo le righe spuntate; "Tipo" sostituisce l'indovinello sul testo.

Per leggerlo dal Foglio: in Google Fogli, *File › Condividi › Pubblica sul web › Foglio1 › CSV*, oppure un link di esportazione `.../export?format=csv&gid=0` se il foglio è condiviso in lettura. Poi:

```sh
CALENDARIO_CSV_URL="https://docs.google.com/spreadsheets/d/.../export?format=csv&gid=0" npm run build
```

Sul VPS conviene ricostruire il sito ogni ora con un cron, così le date si aggiornano da sole.

## Pubblicazione sul VPS

`npm run build`, poi copiare `dist/` nella cartella servita dal web server (es. con `rsync -a --delete dist/ utente@vps:/var/www/valdungeon/`). Il web server deve servire `404.html` per le pagine inesistenti e il tipo `text/calendar` per i file `.ics`.
