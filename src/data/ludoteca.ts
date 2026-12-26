// I giochi mostrati in "La nostra ludoteca": una scelta dall'inventario dell'associazione.
// Giocatori e durata vengono dagli editori. Dei video sono stati controllati titolo e canale (dic 2026).
//
// Copertine e foto: basta mettere i file in src/assets/ludoteca, la scheda li prende da sola.
//   <id>-copertina.jpg     la scatola
//   <id>-tavolo-1.jpg, -2  il gioco sul tavolo
// Il repository è pubblico: solo foto nostre o immagini che abbiamo il permesso di usare,
// senza minori riconoscibili.

export interface Manuale {
  testo: string;
  url: string;
}

export interface Gioco {
  id: string;
  titolo: string;
  /** Solo dove la categoria ne contiene più d'una. */
  livello?: 'Family' | 'Family Plus';
  giocatori: string;
  durata: string;
  descrizione: string;
  manuali: Manuale[];
  video: { canale: string; url: string; nota?: string };
}

export interface Categoria {
  id: string;
  nome: string;
  definizione: string[];
  giochi: Gioco[];
}

const youtube = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const italiano = (url: string): Manuale => ({ testo: 'Manuale in italiano', url });
const inglese = (url: string): Manuale => ({ testo: 'Manuale in inglese', url });
const ASMODEE = 'https://cdn.svc.asmodee.net/production-asmodeeit/uploads';
const HANS = 'https://www.hans-im-glueck.de';

export const categorie: Categoria[] = [
  {
    id: 'party-games',
    nome: 'Party Games',
    definizione: [
      'Giochi da compagnia, per ridere in tanti. Le regole si spiegano in due minuti e di solito c’è da indovinare, mimare, raccontare o essere veloci con le mani.',
      'Vanno bene per rompere il ghiaccio con persone appena conosciute. Alla fine chi ha vinto se lo ricordano in pochi.',
    ],
    giochi: [
      {
        id: 'dixit-universe',
        titolo: 'Dixit Universe Access+',
        giocatori: '1-4',
        durata: '20 minuti',
        descrizione:
          'Carte illustrate come sogni: uno dà un indizio, gli altri cercano di capire quale carta aveva in mente. Questa versione è adattata per chi ha difficoltà cognitive.',
        manuali: [italiano(`${ASMODEE}/2024/06/Dixit-Access_ITA.pdf`)],
        video: { canale: 'iDefustellati', url: youtube('OGvBD8reS_U'), nota: 'spiega il Dixit classico' },
      },
      {
        id: 'imagine',
        titolo: 'Imagine',
        giocatori: '3-8',
        durata: '30 minuti',
        descrizione: 'Fai indovinare un film, un oggetto o un personaggio sovrapponendo carte trasparenti, senza dire una parola.',
        manuali: [inglese('https://gamewright.com/pdfs/Rules/ImagineTM-RULES.pdf')],
        video: { canale: 'Drago Mattia', url: youtube('GFQnJleVgHg') },
      },
      {
        id: 'taco-dorso',
        titolo: 'Taco Dorso Capra Cacio Pizza',
        giocatori: '2-8',
        durata: '10 minuti',
        descrizione: 'Si gira una carta e si dice una parola. Quando coincidono, tutti a battere la mano sul mazzo: l’ultimo si prende le carte.',
        manuali: [inglese('https://blueorangegames.eu/wp-content/uploads/2023/05/TacoBack-Rules-EN.pdf')],
        video: { canale: 'Board Games Francesco', url: youtube('Vut4ji-Cvvo'), nota: 'spiega Taco Gatto, che ha le stesse regole di base' },
      },
      {
        id: 'exploding-kittens',
        titolo: 'Exploding Kittens',
        giocatori: '2-5',
        durata: '15 minuti',
        descrizione: 'Si pesca una carta a testa sperando che non sia il gattino esplosivo. Chi lo trova e non sa disinnescarlo è fuori.',
        manuali: [italiano(`${ASMODEE}/2022/09/ITA-EKG-instructions-1.pdf`)],
        video: { canale: 'Dr. Cthulhu', url: youtube('5rqhPOoJ4h0') },
      },
    ],
  },
  {
    id: 'filler',
    nome: 'Filler',
    definizione: [
      'In inglese vuol dire “riempitivo”. Sono giochi piccoli e svelti, quasi sempre di carte, che durano intorno al quarto d’ora.',
      'Si tirano fuori mentre si aspetta che arrivino tutti, tra una partita lunga e l’altra, o a fine serata quando dici “dai, l’ultima”.',
    ],
    giochi: [
      {
        id: 'trio',
        titolo: 'Trio',
        giocatori: '3-6',
        durata: '15 minuti',
        descrizione: 'Devi trovare tre carte uguali, un po’ sul tavolo e un po’ in mano agli altri. Serve memoria, e anche fortuna.',
        manuali: [inglese('https://www.cocktailgames.com/wp-content/uploads/2022/11/regle_trio_0722_EN_v3.pdf')],
        video: { canale: 'Board Games Francesco', url: youtube('kT0BWA9FaVw') },
      },
      {
        id: 'le-5-torri',
        titolo: 'Le 5 Torri',
        giocatori: '2-5',
        durata: '15-30 minuti',
        descrizione: 'A ogni giro le carte vanno all’asta. Chi le vince le usa per alzare le sue torri, e quello che non ci sta gli costa punti.',
        manuali: [inglese('https://www.deep-print-games.com/wp-content/uploads/2025/01/5Towers_rulesheet_EN_v1_0.pdf')],
        video: { canale: 'Boardgamer di Montagna', url: youtube('6UZ6A5wohA8') },
      },
      {
        id: 'timeline-twist',
        titolo: 'Timeline Twist',
        giocatori: '2-6',
        durata: '20 minuti',
        descrizione: 'È venuta prima la forchetta o la bussola? Metti le carte in ordine di data, tutti contro tutti o in squadra.',
        manuali: [italiano(`${ASMODEE}/2023/06/Timeline-Twist-Regolamento.pdf`)],
        video: { canale: 'Dice Games Italia', url: youtube('_UiqwBwfTIk'), nota: 'con una partita completa' },
      },
      {
        id: 'fantascatti',
        titolo: 'Fantascatti',
        giocatori: '2-8',
        durata: '20-30 minuti',
        descrizione: 'Cinque oggetti in mezzo al tavolo e una carta da leggere al volo: vince chi afferra per primo quello giusto.',
        manuali: [
          italiano(
            'https://www.giochiuniti.it/wp-content/themes/giochiuniti/files-supporto/Fantascatti%20Nuova%20Edizione/Regolamento%20Aggiornato.pdf',
          ),
        ],
        video: { canale: 'Giochi Uniti', url: youtube('iB-h8bEkdCo') },
      },
    ],
  },
  {
    id: 'family',
    nome: 'Family e Family Plus',
    definizione: [
      'I Family sono giochi per tutti, bambini delle elementari compresi. Si imparano in fretta, durano meno di un’ora e ogni turno c’è una piccola scelta da fare. Se non hai mai giocato, parti da qui.',
      'I Family Plus sono il gradino dopo: qualche regola in più, partite un po’ più lunghe e più cose a cui pensare. Vanno bene quando i Family li conosci già.',
    ],
    giochi: [
      {
        id: 'kingdomino',
        titolo: 'Kingdomino',
        livello: 'Family',
        giocatori: '2-4',
        durata: '15 minuti',
        descrizione: 'Un domino in cui al posto dei numeri ci sono prati, boschi e laghi. Li accosti per costruire il tuo regno.',
        manuali: [
          {
            testo: 'Manuale in più lingue (italiano da pagina 11)',
            url: 'https://blueorangegames.eu/wp-content/uploads/2017/04/KINGDOMINO_rules_ML.pdf',
          },
        ],
        video: { canale: 'Attorno al Tavolo', url: youtube('UDmtffXwcbE') },
      },
      {
        id: 'carcassonne',
        titolo: 'Carcassonne',
        livello: 'Family',
        giocatori: '2-5',
        durata: '30-45 minuti',
        descrizione: 'Una tessera a testa e la mappa cresce: strade, città, monasteri. Decidi tu dove mandare i tuoi omini a fare punti.',
        manuali: [
          inglese(`${HANS}/wp-content/uploads/2024/11/Carcassonne-v3_Rulesheet_EN_web.pdf`),
          {
            testo: 'Regole della demo in italiano (ridotte)',
            url: 'https://www.giochiuniti.it/wp-content/uploads/2026/07/Carcassonne-Demo.pdf',
          },
        ],
        video: { canale: 'Attorno al Tavolo', url: youtube('0pHEoPk-YxA') },
      },
      {
        id: 'ticket-to-ride-londra',
        titolo: 'Ticket to Ride Londra',
        livello: 'Family',
        giocatori: '2-4',
        durata: '10-15 minuti',
        descrizione: 'Raccogli carte dello stesso colore e fai viaggiare i tuoi autobus a due piani da un capo all’altro di Londra.',
        manuali: [italiano(`${ASMODEE}/2022/09/tt_ln_it_rules_2019-04.pdf`)],
        video: { canale: 'Recensioni di Chiara', url: youtube('dpW6ox_Z2tU'), nota: 'recensione con le regole in breve' },
      },
      {
        id: '7-wonders-architects',
        titolo: '7 Wonders Architects',
        livello: 'Family',
        giocatori: '2-7',
        durata: '25-30 minuti',
        descrizione: 'Ognuno costruisce una meraviglia del mondo antico, pescando una carta per turno. Si gioca bene anche in sette.',
        manuali: [
          italiano(
            'https://cdn.svc.asmodee.net/production-rprod/storage/downloads/games/7wonders-architects/Rules/rules-architects-it-1639490491Kw3rq.pdf',
          ),
        ],
        video: { canale: 'Asmodee Italia', url: youtube('MUZWLS6mELE') },
      },
      {
        id: 'le-cronache-di-avel',
        titolo: 'Le Cronache di Avel',
        livello: 'Family',
        giocatori: '1-4',
        durata: '60 minuti',
        descrizione: 'Eroi, mostri e tesori, tutti dalla stessa parte: si vince insieme difendendo il castello, oppure si perde insieme.',
        manuali: [italiano(`${ASMODEE}/2022/09/Le_Cronache_di_Avel.pdf`)],
        video: { canale: 'Boardgamer di Montagna', url: youtube('hLB1K4_SJNg'), nota: 'con sottotitoli in italiano' },
      },
      {
        id: 'heat',
        titolo: 'Heat',
        livello: 'Family Plus',
        giocatori: '1-6',
        durata: '60 minuti',
        descrizione: 'Una gara di Formula 1 degli anni Sessanta. Scegli la marcia, giochi le carte e speri di non aver tirato troppo in curva.',
        manuali: [italiano(`${ASMODEE}/2023/04/Heat-Regolamento-ITA.pdf`)],
        video: { canale: 'Il Punto Ludico', url: youtube('eXL8w41Feao') },
      },
      {
        id: 'paleo',
        titolo: 'Paleo',
        livello: 'Family Plus',
        giocatori: '2-4',
        durata: '45-60 minuti',
        descrizione: 'Siete una tribù dell’età della pietra: si caccia, si inventano attrezzi e si decide insieme chi rischia, per arrivare a domani.',
        manuali: [{ testo: 'Manuale in inglese (dalla pagina dell’editore)', url: `${HANS}/en/game/paleo/` }],
        video: { canale: 'Miss Meeple', url: youtube('mQQXIkYyBn8') },
      },
    ],
  },
  {
    id: 'american',
    nome: 'American',
    definizione: [
      'Qui conta soprattutto la storia. Sei un bandito sul treno o un esploratore in fuga da un’isola, e al tavolo ci si attacca, ci si tradisce e si tifa per un colpo di fortuna.',
      'Il caso pesa più che negli altri giochi: un piano perfetto può saltare per una carta. Il nome viene dagli Stati Uniti, dove questo modo di giocare è nato, ma oggi se ne fanno ovunque.',
    ],
    giochi: [
      {
        id: 'colt-express',
        titolo: 'Colt Express',
        giocatori: '2-6',
        durata: '40 minuti',
        descrizione: 'Rapina al treno nel Far West, con il treno di cartone in 3D. Prepari le mosse in anticipo e poi guardi il piano andare a rotoli.',
        manuali: [italiano('https://www.gateongames.com/wp-content/uploads/2021/07/colt-express-rulebook1.pdf')],
        video: { canale: 'timeforphan', url: youtube('wj-k8ZVtPm4') },
      },
      {
        id: 'the-island',
        titolo: 'The Island',
        giocatori: '2-4',
        durata: '45-60 minuti',
        descrizione: 'L’isola affonda e bisogna portare in salvo i propri esploratori. Squali e mostri marini li muovono gli altri giocatori.',
        manuali: [
          { testo: 'Manuale in italiano della nuova edizione, Survive the Island', url: `${ASMODEE}/2024/08/Survive_the_Island_ITA.pdf` },
        ],
        video: { canale: 'Boardgamer di Montagna', url: youtube('3srolpRKO44') },
      },
    ],
  },
  {
    id: 'german',
    nome: 'German',
    definizione: [
      'Giochi di strategia in cui la fortuna conta poco. Raccogli risorse, costruisci, fai i conti, e vince chi ha organizzato meglio le sue mosse. Quasi sempre nessuno viene eliminato: si resta tutti al tavolo fino alla fine.',
      'Si chiamano così perché sono diventati famosi in Germania. Le partite possono superare le due ore, quindi conviene arrivare riposati. Le regole te le spieghiamo noi, come per tutti gli altri.',
    ],
    giochi: [
      {
        id: 'el-grande',
        titolo: 'El Grande',
        giocatori: '2-5',
        durata: '90 minuti',
        descrizione: 'Nella Spagna del Quattrocento mandi i tuoi cavalieri nelle regioni: in ognuna fa più punti chi ne ha di più.',
        manuali: [inglese(`${HANS}/wp-content/uploads/2023/07/ElGrande_2023_rule_EN_20-07-23-komprimiert.pdf`)],
        video: { canale: 'Miss Meeple', url: youtube('1PFGi4G7MiU') },
      },
      {
        id: 'dune-imperium',
        titolo: 'Dune: Imperium',
        giocatori: '1-4',
        durata: '60-120 minuti',
        descrizione: 'Le grandi casate si contendono il pianeta di Dune. Mandi i tuoi agenti sul tabellone, compri carte sempre migliori e cerchi alleati prima della battaglia.',
        manuali: [italiano(`${ASMODEE}/2022/09/Dune_Imperium_ITA.pdf`)],
        video: { canale: 'Tiki Cafe', url: youtube('mObFjs1_RpA') },
      },
      {
        id: 'brass-birmingham',
        titolo: 'Brass: Birmingham',
        giocatori: '2-4',
        durata: '60-120 minuti',
        descrizione: 'Inghilterra, rivoluzione industriale: apri fabbriche, scavi canali, posi ferrovie e vendi birra e cotone.',
        manuali: [
          italiano('https://cdn.shopify.com/s/files/1/0246/2190/8043/files/Brass-Birmingham-Rulebook-IT-2018.07.11.pdf?v=1606762758'),
        ],
        video: { canale: 'Miss Meeple', url: youtube('RdqshJkA1XY') },
      },
      {
        id: 'darwins-journey',
        titolo: 'Darwin’s Journey',
        giocatori: '1-4',
        durata: '30 minuti a giocatore',
        descrizione: 'In viaggio con Darwin alle Galapagos, a raccogliere esemplari da portare ai musei e a far studiare il tuo equipaggio.',
        manuali: [
          italiano('https://thundergryph.com/wp-content/uploads/2023/02/it_darwins_journey_rulebook_Guido-NV-15-9-GHENOS.pdf'),
        ],
        video: { canale: 'Miss Meeple', url: youtube('DNtXtiAOKNs') },
      },
    ],
  },
];
