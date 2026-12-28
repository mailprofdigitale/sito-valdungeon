// Progetti e rassegne. Testi dalla guida dell'associazione; i numeri sono
// solo quelli scritti nella guida.
import { foto, type Foto } from './foto';

export type Stato = 'in corso' | 'concluso';

export interface Progetto {
  slug: string;
  titolo: string;
  anni: string;
  stato: Stato;
  ambito: string;
  perche: string;
  numeri: { valore: string; etichetta: string }[];
  obiettivo: string;
  racconto: string[];
  resta: string | null;
  rete: { ruolo: string; nomi: string[] }[];
  luoghi?: { nome: string; comune: string }[];
  linkEsterno?: { testo: string; url: string };
  /** Dicitura obbligatoria del finanziatore, riportata così com'è. */
  finanziamento?: string;
  /** Foto in testa alla scheda del progetto. */
  copertina: Foto;
  /** Foto per l'elenco dei progetti, se diversa dalla copertina. */
  fotoElenco?: Foto;
  /** Altre foto per la galleria della scheda. */
  galleria?: Foto[];
}

export const progetti: Progetto[] = [
  {
    slug: 'ludo-culture',
    titolo: 'Ludo-Culture',
    anni: '2025–2027, seconda edizione',
    stato: 'in corso',
    ambito: 'Cultura',
    perche: 'Il gioco diventa cultura, la cultura diventa gioco.',
    numeri: [
      { valore: '12', etichetta: 'serate da aprile 2026 a maggio 2027' },
      { valore: '1', etichetta: 'appuntamento al mese, il venerdì sera' },
      { valore: '2', etichetta: 'edizioni, la prima nel 2025' },
    ],
    obiettivo:
      'Fare della Sala della Musica di San Giovanni Valdarno un appuntamento fisso e trattare il gioco da tavolo per quello che è: cultura. E anche un buon modo per imparare e per far sentire tutti a casa.',
    racconto: [
      'Ogni serata è dedicata a un genere di gioco. Si comincia con una breve chiacchierata sul tema, poi si va ai tavoli: i volontari di ValDungeon spiegano le regole e seguono le partite, così quello che si è sentito all’inizio si prova giocando.',
      'Con il Patto per la Lettura del Comune di San Giovanni Valdarno proponiamo anche letture pubbliche di libri game, storie in cui chi ascolta sceglie come andrà a finire.',
      'La seconda edizione c’è grazie a chi è venuto alla prima. Ha dodici temi nuovi, uno al mese, e va bene sia se giochi da anni sia se non hai mai giocato.',
    ],
    resta: null,
    rete: [
      { ruolo: 'Ideato da', nomi: ['ValDungeon APS'] },
      { ruolo: 'Organizzato con', nomi: ['Comune di San Giovanni Valdarno'] },
    ],
    luoghi: [
      { nome: 'Sala della Musica “G. Fineschi”', comune: 'San Giovanni Valdarno' },
      { nome: 'Palomar, Casa della Cultura (in alternativa)', comune: 'San Giovanni Valdarno' },
    ],
    copertina: foto.ludoCulture1,
    galleria: [foto.ludoCulture4, foto.ludoCulture3, foto.ludoCulture2, foto.ludoCulture5],
  },
  {
    slug: 'biblioteche-in-gioco',
    titolo: 'Biblioteche in Gioco',
    anni: '2025–2026',
    stato: 'concluso',
    ambito: 'Biblioteche',
    perche: 'La sera in biblioteca, a giocare.',
    numeri: [
      { valore: '5', etichetta: 'Comuni del Valdarno Superiore' },
      { valore: '5', etichetta: 'biblioteche coinvolte' },
      { valore: '3', etichetta: 'associazioni in rete' },
    ],
    obiettivo:
      'Portare il gioco da tavolo in biblioteca, accanto ai libri. Per noi giocare è cultura quanto leggere, e in biblioteca ci sta bene.',
    racconto: [
      'ValDungeon ha guidato il progetto come capofila, insieme a From Beyond APS e Kraken APS e con il patrocinio di Federludo. Le serate si spostavano da una biblioteca all’altra.',
      'Erano gratuite e aperte a tutte le età. Per l’occasione la biblioteca restava aperta anche la sera, con i servizi attivi, mentre nelle sale si giocava da tavolo e di ruolo.',
    ],
    resta: null,
    rete: [
      { ruolo: 'Capofila', nomi: ['ValDungeon APS'] },
      { ruolo: 'Partner', nomi: ['From Beyond APS', 'Kraken APS'] },
      { ruolo: 'Patrocinio', nomi: ['Federludo'] },
    ],
    luoghi: [
      { nome: 'Palomar, Casa della Cultura', comune: 'San Giovanni Valdarno' },
      { nome: 'Biblioteca comunale “Ilaria Alpi”', comune: 'Castelfranco Piandiscò' },
      { nome: 'Ginestra, Fabbrica della Conoscenza', comune: 'Montevarchi' },
      { nome: 'Biblioteca comunale “Le Fornaci”', comune: 'Terranuova Bracciolini' },
      { nome: 'Biblioteca comunale “Marsilio Ficino”', comune: 'Figline e Incisa Valdarno' },
    ],
    copertina: foto.bibliotecheInGioco3,
    galleria: [foto.bibliotecheInGioco1, foto.bibliotecheInGioco2],
  },
  {
    slug: 'playducators',
    titolo: 'Playducators',
    anni: '2024',
    stato: 'concluso',
    ambito: 'Educazione',
    perche: 'Ragazze e ragazzi che hanno imparato a far giocare gli altri.',
    numeri: [],
    obiettivo:
      'Insegnare a un gruppo di giovani a condurre il gioco per gli altri. L’idea era usarlo per coinvolgere chi resta ai margini, per animare il territorio e per prevenire il disagio giovanile.',
    racconto: [
      'Realizzato con Conkarma APS e in partnership con il Comune di San Giovanni Valdarno.',
      'Conoscere i giochi e saperli spiegare era solo il punto di partenza. Nel percorso si imparava soprattutto a gestire un tavolo e a mettere a suo agio chi si siede per la prima volta.',
    ],
    resta:
      'Dal progetto sono nate rassegne periodiche come la “Notte di Giochi con ValDungeon” nella Sala della Musica di San Giovanni Valdarno.',
    rete: [
      { ruolo: 'Promotori', nomi: ['ValDungeon APS', 'Conkarma APS'] },
      { ruolo: 'In partnership con', nomi: ['Comune di San Giovanni Valdarno'] },
    ],
    finanziamento:
      'Iniziativa realizzata grazie al bando “Siete Presente. Con i giovani per ripartire - 2024”, a valere sul progetto “Giovanisì.it” promosso dal Cesvot e finanziato da Regione Toscana - Giovanisì, in accordo con la Presidenza del Consiglio dei Ministri Dipartimento per le Politiche Giovanili e il Servizio Civile Universale, con il contributo della Fondazione CR Firenze.',
    copertina: foto.playducators1,
  },
  {
    slug: 'dice-tales',
    titolo: 'Dice Tales',
    anni: '2026',
    stato: 'in corso',
    ambito: 'Media',
    perche: 'Il podcast che racconta i giochi a chi non li conosce ancora.',
    numeri: [],
    obiettivo:
      'Parlare di giochi da tavolo e di ruolo con un po’ di ironia, in modo che segua anche chi non è del giro.',
    racconto: [
      'Dice Tales, storie di giochi è il podcast ufficiale dell’associazione, condotto dai soci e trasmesso anche dalla web radio RadioAnimati, oltre che su Spotify e Apple Podcasts.',
      'Si parla di classici e di giochi usciti da poco. C’è lo “Spiegone Time-Attack”, le regole di un gioco in 60 secondi, ci sono le Unpopular Opinions e perfino gli abbinamenti tra giochi e cibo.',
    ],
    resta: null,
    rete: [{ ruolo: 'In onda su', nomi: ['RadioAnimati', 'Spotify', 'Apple Podcasts'] }],
    linkEsterno: { testo: 'Ascolta Dice Tales su RadioAnimati', url: 'https://radioanimati.it/shows/dice-tales/' },
    copertina: foto.diceTalesCopertina,
    fotoElenco: foto.diceTalesConduttori,
  },
  {
    slug: 'gamin-palomar',
    titolo: 'GamIN’ Palomar',
    anni: '2024–2025',
    stato: 'concluso',
    ambito: 'Cultura',
    perche: 'Pomeriggi di gioco alla Casa della Cultura di San Giovanni Valdarno.',
    numeri: [],
    obiettivo:
      'Far scoprire e approfondire il mondo dei giochi da tavolo a giovani e adulti, insieme alle altre associazioni ludiche del territorio.',
    racconto: [
      'Un ciclo di incontri a Palomar, Casa della Cultura, con From Beyond, Kraken GDR e LiberiLibri&LiberiScacchi: giochi da tavolo, di ruolo, scacchi e attività culturali per famiglie e ragazzi.',
    ],
    resta: null,
    rete: [{ ruolo: 'Con', nomi: ['From Beyond APS', 'Kraken GDR', 'LiberiLibri&LiberiScacchi'] }],
    luoghi: [{ nome: 'Palomar, Casa della Cultura', comune: 'San Giovanni Valdarno' }],
    copertina: foto.gaminPalomar2,
    galleria: [foto.gaminPalomar1, foto.gaminPalomar3],
  },
];

export interface Ricorrente {
  slug: string;
  titolo: string;
  dove: string;
  testo: string;
  /** Sito della manifestazione, collegato al nome. */
  sito?: string;
  galleria?: Foto[];
  /** Logo o locandina della manifestazione, prima delle foto. */
  grafica?: Foto;
}

export const ricorrenti: Ricorrente[] = [
  {
    slug: 'paleofest',
    titolo: 'Paleofest',
    dove: 'Montevarchi',
    testo:
      'Con il Comune di Montevarchi e il Museo Paleontologico: giochi da tavolo e di ruolo a tema preistorico e scientifico per tutte le età.',
    galleria: [foto.paleofest1, foto.paleofest2, foto.paleofest3],
  },
  {
    slug: 'firenzegioca',
    titolo: 'FirenzeGioca',
    dove: 'Firenze',
    testo:
      'La fiera la organizza Progioco Firenze. I nostri volontari danno una mano alla ludoteca centrale: montano i tavoli e spiegano i giochi a centinaia di visitatori.',
    galleria: [foto.firenzegioca1, foto.firenzegioca2, foto.firenzegioca3],
  },
  {
    slug: 'varchi-comics',
    titolo: 'Varchi Comics',
    sito: 'https://varchicomics.wordpress.com/',
    dove: 'Montevarchi',
    testo:
      'Un fine settimana di primavera in cui portiamo i nostri giochi a Varchi Comics. Li prepariamo sui tavoli, li spieghiamo e giochiamo con chi passa a trovarci.',
    galleria: [foto.varchiComics1, foto.varchiComics2, foto.varchiComics3, foto.varchiComics4],
    grafica: foto.varchiComicsLogo,
  },
  {
    slug: 'giochi-sotto-le-stelle',
    titolo: 'Giochi Sotto le Stelle',
    dove: 'Minigolf San Cipriano, Cavriglia',
    testo:
      'D’estate si gioca all’aperto. Per qualche venerdì sera ci troviamo al Minigolf San Cipriano, dalle nove fino a dopo mezzanotte.',
    galleria: [foto.giochiStelle1, foto.giochiStelle2, foto.giochiStelle3],
  },
  {
    slug: 'game-night',
    titolo: 'Game night itineranti',
    dove: 'Montevarchi, Figline, San Giovanni Valdarno',
    testo:
      'Serate di gioco libero nei circoli, negli spazi giovanili e nelle sedi delle associazioni amiche. Ci si ritrova per provare i giochi nuovi e, a volte, per qualche piccolo torneo tra amici.',
  },
  {
    slug: 'think-festival',
    titolo: 'Think Festival',
    dove: 'Figline e Incisa Valdarno',
    testo:
      'A un festival sulla cultura digitale portiamo giochi senza schermi: carte, dadi e tabelloni.',
  },
  {
    slug: 'fornaci-ludiche',
    titolo: 'Fornaci Ludiche',
    dove: 'Terranuova Bracciolini, 2024',
    testo:
      'Due sabati pomeriggio alla biblioteca Le Fornaci, organizzati dal Comune con la nostra collaborazione. Si giocava tra gli scaffali, a ingresso gratuito.',
    galleria: [foto.fornaciLudiche1, foto.fornaciLudiche2],
    grafica: foto.fornaciLudicheLocandina,
  },
  {
    slug: 'libera-ludum',
    titolo: 'Libera Ludum',
    dove: 'Sesto Fiorentino, 2024 e 2025',
    testo:
      'Per due anni abbiamo portato i nostri giochi a Libera Ludum, in una sala con il soffitto affrescato. Ai tavoli c’erano sia adulti che bambini.',
    galleria: [foto.liberaLudum1, foto.liberaLudum2, foto.liberaLudum3],
  },
  {
    slug: 'festa-delle-fragole',
    titolo: 'Festa delle Fragole',
    dove: 'Matassino, 2025 e 2026',
    testo:
      'Durante la festa abbiamo apparecchiato i tavoli con i nostri giochi, per chi aveva voglia di fermarsi a fare una partita.',
    galleria: [foto.festaFragole1, foto.festaFragole2, foto.festaFragole3],
  },
];

/** Il progetto attivo in evidenza e quelli già conclusi. */
export const attivi = progetti.filter((p) => p.stato === 'in corso');
export const passati = progetti.filter((p) => p.stato === 'concluso');
