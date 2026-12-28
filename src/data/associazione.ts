// Dati dell'associazione, in un posto solo. I campi a null sono ancora da
// ricevere: il sito mostra "da completare" invece di inventarli.

export const associazione = {
  nome: 'ValDungeon APS',
  denominazioneLegale: 'ValDungeon APS – ETS',
  motto: 'Appassionati Giochi da Tavolo Valdarno Superiore',
  sedeLegale: 'Piazza dell’Incontro 2, 52022 Cavriglia (AR)',
  /** La stessa sede legale, divisa nei campi che servono ai dati strutturati. */
  sedeLegaleParti: { via: 'Piazza dell’Incontro 2', cap: '52022', comune: 'Cavriglia', provincia: 'AR' },
  codiceFiscale: '90041700510',
  pec: 'pec@pec.valdungeon.org',
  email: 'valdungeon@gmail.com',
  runts: {
    decreto: 'Decreto n. 26226 del 13/12/2023',
    numeroRepertorio: null as string | null,
  },
  statutoUrl:
    'https://docs.google.com/document/d/e/2PACX-1vSzO4zfnF8NIDbSQ1qwsygtdbw_a6SKstQxG_BNE7RCB34LUFZVWHg17sMkT79oyLQdZXRoeSxMOV4I/pub',
  /** Quota associativa annuale in euro: quella nuova vale dalla data `dal`. */
  quota: { precedente: 10, nuova: 25, dal: '2027-01-01' },
  tesseramentoUrl: 'https://valdungeon.s2.yapla.com/it/area-membri/adhesion/',
  social: {
    facebook: 'https://www.facebook.com/valdungeon',
    instagram: 'https://www.instagram.com/valdungeon/',
  },
  podcast: {
    nome: 'Dice Tales, storie di giochi',
    url: 'https://radioanimati.it/shows/dice-tales/',
  },
  federazione: 'Federludo, Federazione Italiana delle Associazioni Ludiche',
  presidente: 'Michelangelo “Magichellone” Raimondi',
  citazione:
    'Lo scopo di ValDungeon è quello di diffondere il gioco intelligente. L’unico modo per farlo è intavolare un gioco ed invitare quante più persone a giocare. Molte di loro sono appassionate quanto noi, solo che ancora non lo sanno.',
  // `foto` è il nome del file in src/assets/direttivo (quadrata, persona scontornata su sfondo neutro).
  direttivo: [
    { ruolo: 'Presidente', nome: 'Michelangelo “Magichellone” Raimondi', foto: 'michelangelo' },
    { ruolo: 'Vicepresidente', nome: 'Alessandro Bencivenni', foto: 'alessandro' },
    { ruolo: 'Segretario', nome: 'Riccardo Rossi', foto: 'riccardo' },
    { ruolo: 'Tesoriere', nome: 'Emanuele Del Cucina', foto: 'emanuele' },
    { ruolo: 'Consigliera', nome: 'Elisa Pasquini', foto: 'elisa' },
    { ruolo: 'Consigliere', nome: 'Gianmario Marrelli', foto: 'gianmario' },
  ],
  // Associazioni amiche, nell'ordine in cui compaiono. `logo` è il nome del file in src/assets/amiche.
  partner: [
    {
      nome: 'Conkarma APS',
      nota: 'Playducators e le game night di Montevarchi',
      sito: 'https://www.conkarma.it/',
      logo: 'conkarma',
    },
    {
      nome: 'From Beyond APS',
      nota: 'Biblioteche in Gioco, GamIN’ Palomar',
      sito: 'https://www.frombeyond.it/',
      logo: 'from-beyond',
    },
    {
      nome: 'Kraken APS',
      nota: 'Biblioteche in Gioco, GamIN’ Palomar',
      sito: 'https://www.krakengdr.it/',
      logo: 'kraken',
    },
    {
      nome: 'LiberiLibri LiberiScacchi',
      nota: 'GamIN’ Palomar',
      sito: 'https://liberilibri-liberiscacchi.it/',
      logo: 'liberilibri-liberiscacchi',
    },
    {
      nome: 'ASD Minigolf Valdarno',
      nota: 'Giochi sotto le stelle',
      sito: 'https://www.minigolf-valdarno.org/',
      logo: 'minigolf-valdarno',
    },
  ],
  comuni: [
    'San Giovanni Valdarno',
    'Montevarchi',
    'Terranuova Bracciolini',
    'Cavriglia',
    'Figline e Incisa Valdarno',
    'Castelfranco Piandiscò',
  ],
} as const;

/** Indirizzo completo della home, con la barra finale (es. https://mailprofdigitale.github.io/sito-valdungeon/). Viene da astro.config.mjs. */
export const SITO_URL = new URL(import.meta.env.BASE_URL, import.meta.env.SITE).href.replace(/\/?$/, '/');

/** Identificativo dell'associazione nei dati strutturati, per collegarla agli eventi. */
export const ID_ORGANIZZAZIONE = `${SITO_URL}#associazione`;
