# Sito ValDungeon

Il nuovo sito di ValDungeon APS: vetrina dei progetti e calendario degli eventi per soci e pubblico. Sostituirà valdungeon.org.

È un sito **statico** fatto con [Astro](https://astro.build): `npm run build` produce la cartella `dist/` con solo HTML, CSS e immagini, pubblicata su GitHub Pages. Niente database, niente cookie, caratteri ospitati in casa.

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
| Quota associativa e data da cui vale | `quota` in `src/data/associazione.ts` |
| Progetti e rassegne | `src/data/progetti.ts` |
| Giochi della pagina Ludoteca (copertine e foto in `src/assets/ludoteca/`) | `src/data/ludoteca.ts` |
| Calendario: copia del Google Foglio | `src/data/calendario-foglio.json` |
| Sedi delle serate (comune, indirizzo) | `src/data/sedi.json` |
| Colori, caratteri, spazi | `src/styles/tokens.css` |
| Pagine | `src/pages/` |
| Mascotte e logo (già scontornati) | `src/assets/` e `public/img/` |

Nel sito i dati mancanti compaiono con un'etichetta arancio **da completare**: basta riempire il campo corrispondente (quasi sempre in `associazione.ts`) e l'etichetta sparisce.

## Il calendario

Il Foglio "Calendario impegni ValDungeon" resta l'unica fonte. Al build il sito:

1. scarica il Foglio come CSV, se è impostato il secret `CALENDARIO_CSV_URL` (altrimenti usa la copia in `src/data/calendario-foglio.json`). Nella copia finiscono solo le righe da pubblicare. Se il download fallisce o manca la colonna Pubblica, su GitHub la pubblicazione si ferma e online resta il sito di prima;
2. scarta le righe senza data valida o senza luogo (venerdì vuoti, `---`, `***`);
3. ricava titolo, sede, comune e tipo dal testo di "Luogo" (es. `Mattatoio @ Figline Incisa GN#53` diventa "Game Night #53, Il Mattatoio, Figline e Incisa Valdarno");
4. crea la pagina di ogni serata, il file `.ics` per "Aggiungi al calendario" e `/calendario.ics` per abbonarsi.

Quando nel Foglio arriveranno le colonne proposte (**Pubblica**, **Tipo**, **Sede**, **Link**, **Ingresso**, **Annullato**) il sito le usa già: con "Pubblica" presente vanno online solo le righe spuntate (le serate prima del 2027 con la cella vuota restano online); "Tipo" sostituisce l'indovinello sul testo; "Ingresso" accetta `Gratuito`, `Offerta libera`, `Soci` (riservata, senza contributo) o `Contributo` (riservata, con contributo; vuota vale gratuito).

Per leggerlo dal Foglio: in Google Fogli, *File › Condividi › Pubblica sul web › Foglio1 › CSV*, oppure un link di esportazione `.../export?format=csv&gid=0` se il foglio è condiviso in lettura. Poi:

```sh
CALENDARIO_CSV_URL="https://docs.google.com/spreadsheets/d/.../export?format=csv&gid=0" npm run build
```

Su GitHub Pages il sito si ricostruisce ogni mattina, così le date si aggiornano da sole.

## Pubblicazione su GitHub Pages

Ogni modifica unita su `main` rimette online il sito da sola, con il workflow `.github/workflows/deploy.yml` (scheda **Actions** del repository). Il workflow gira anche ogni mattina, per prendere le nuove date dal Foglio, e si può lanciare a mano da *Actions › Pubblica il sito › Run workflow*.

- Indirizzo attuale: https://mailprofdigitale.github.io/sito-valdungeon/
- Calendario dal Foglio: in *Settings › Secrets and variables › Actions › Secrets* crea il secret `CALENDARIO_CSV_URL` con il link CSV del Foglio. Non usare una variabile: finirebbe nei log, che sono pubblici, e chi ha il link legge tutto il Foglio, anche le righe senza spunta.

**Link interni.** Il sito oggi sta nella cartella `/sito-valdungeon/`, quindi nel codice i link interni passano da `percorso()` (in `src/lib/percorso.ts`): si scrive `href={percorso('/calendario/')}` e la cartella viene aggiunta da sola. Un `href="/calendario/"` scritto a mano funzionerebbe solo sul dominio vero.

**Passaggio al dominio proprio** (es. valdungeon.org). Nel codice non c'è niente da cambiare: il workflow chiede a GitHub l'indirizzo del sito e lo passa ad Astro (`SITO_ORIGINE` e `SITO_BASE` in `astro.config.mjs`).

1. Da chi gestisce il dominio, aggiungi i record DNS di GitHub Pages: per il dominio nudo i quattro record `A` 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; per `www` un `CNAME` verso `mailprofdigitale.github.io`.
2. In *Settings › Pages › Custom domain* scrivi il dominio e salva; quando il controllo DNS è verde spunta *Enforce HTTPS*.
3. Lancia il workflow a mano (o unisci una modifica qualsiasi): il sito si ricostruisce con il nuovo indirizzo.

## Pubblicazione su un VPS (alternativa)

`SITO_ORIGINE=https://valdungeon.org SITO_BASE=/ npm run build`, poi copiare `dist/` nella cartella servita dal web server (es. con `rsync -a --delete dist/ utente@vps:/var/www/valdungeon/`). Il web server deve servire `404.html` per le pagine inesistenti e il tipo `text/calendar` per i file `.ics`.
