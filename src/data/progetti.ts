// Progetti e rassegne. Testi dalla guida dell'associazione; i numeri sono
// solo quelli scritti nella guida. Dove manca materiale (foto, voci) la
// scheda mostra uno spazio da riempire.
import type { ImageMetadata } from 'astro';
import telefono from '../assets/mascotte/telefono.png';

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
  /** Illustrazione al posto della foto, finché non arrivano le foto vere. */
  immagine?: ImageMetadata;
  altImmagine?: string;
  /** Cosa mostrerà la foto di copertina quando arriva. */
  fotoAttesa: string;
}

export const progetti: Progetto[] = [
  {
    slug: 'biblioteche-in-gioco',
    titolo: 'Biblioteche in Gioco',
    anni: '2025–2026',
    stato: 'in corso',
    ambito: 'Biblioteche',
    perche: 'Le biblioteche diventano luoghi in cui si gioca.',
    numeri: [
      { valore: '5', etichetta: 'Comuni del Valdarno Superiore' },
      { valore: '5', etichetta: 'biblioteche coinvolte' },
      { valore: '3', etichetta: 'associazioni in rete' },
    ],
    obiettivo:
      'Trasformare le biblioteche da luoghi silenziosi di studio e prestito in posti vivi e inclusivi, dove il gioco analogico ha la stessa dignità culturale della lettura.',
    racconto: [
      'ValDungeon è l’ente capofila di un circuito ludico itinerante, in rete con From Beyond APS e Kraken APS e con il patrocinio di Federludo.',
      'Gli appuntamenti sono gratuiti e aperti a tutte le età, con un’apertura serale straordinaria: i servizi della biblioteca restano attivi mentre nelle sale si gioca da tavolo e di ruolo.',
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
    fotoAttesa: 'Una sala di biblioteca la sera, con i tavoli pieni di giochi',
  },
  {
    slug: 'playducators',
    titolo: 'Playducators',
    anni: '2024',
    stato: 'concluso',
    ambito: 'Educazione',
    perche: 'Ragazze e ragazzi imparano a usare il gioco per includere.',
    numeri: [],
    obiettivo:
      'Formare una nuova generazione di giovani facilitatori ed educatori ludici, capaci di usare il gioco come strumento di inclusione, animazione del territorio e prevenzione del disagio giovanile.',
    racconto: [
      'Realizzato con Conkarma APS e in partnership con il Comune di San Giovanni Valdarno, nell’ambito delle politiche giovanili e di inclusione sociale della Regione Toscana.',
      'Non bastava conoscere e spiegare i giochi: il percorso insegnava a condurre un tavolo, a includere chi arriva per la prima volta, ad animare uno spazio.',
    ],
    resta:
      'Dal progetto sono nate rassegne periodiche come la “Notte di Giochi con ValDungeon” nella Sala della Musica di San Giovanni Valdarno.',
    rete: [
      { ruolo: 'Promotori', nomi: ['ValDungeon APS', 'Conkarma APS'] },
      { ruolo: 'In partnership con', nomi: ['Comune di San Giovanni Valdarno'] },
    ],
    fotoAttesa: 'I giovani facilitatori che spiegano un gioco a un tavolo',
  },
  {
    slug: 'dice-tales',
    titolo: 'Dice Tales',
    anni: '2026, in corso',
    stato: 'in corso',
    ambito: 'Media',
    perche: 'Il podcast che racconta i giochi a chi non li conosce ancora.',
    numeri: [],
    obiettivo:
      'Raccontare il mondo del gioco da tavolo e di ruolo con un tono ironico, appassionato e accessibile anche a chi non è del giro.',
    racconto: [
      'Dice Tales, storie di giochi è il podcast ufficiale dell’associazione, condotto dai soci e trasmesso anche dalla web radio RadioAnimati, oltre che su Spotify e Apple Podcasts.',
      'Analisi di classici e titoli moderni, lo “Spiegone Time-Attack” (le regole di un gioco in 60 secondi), le Unpopular Opinions e perfino gli abbinamenti gastro-ludici.',
    ],
    resta: null,
    rete: [{ ruolo: 'In onda su', nomi: ['RadioAnimati', 'Spotify', 'Apple Podcasts'] }],
    linkEsterno: { testo: 'Ascolta Dice Tales su RadioAnimati', url: 'https://radioanimati.it/shows/dice-tales/' },
    fotoAttesa: 'La copertina del podcast o i conduttori al microfono',
    immagine: telefono,
    altImmagine: 'Il cinghiale di ValDungeon guarda il telefono sorridendo',
  },
];

export interface Ricorrente {
  slug: string;
  titolo: string;
  dove: string;
  testo: string;
}

export const ricorrenti: Ricorrente[] = [
  {
    slug: 'gamin-palomar',
    titolo: 'GamIN’ Palomar',
    dove: 'San Giovanni Valdarno',
    testo:
      'Pomeriggi e serate a Palomar, Casa della Cultura, con From Beyond, Kraken GDR e LiberiLibri&LiberiScacchi: giochi da tavolo, di ruolo, scacchi e attività culturali per famiglie e ragazzi.',
  },
  {
    slug: 'game-night',
    titolo: 'Game night itineranti',
    dove: 'Montevarchi, Figline, San Giovanni Valdarno',
    testo:
      'Serate di gioco libero in circoli, spazi giovanili e sedi partner: il ritrovo fisso per provare le novità e organizzare piccoli tornei tra amici.',
  },
  {
    slug: 'paleofest',
    titolo: 'Paleofest',
    dove: 'Montevarchi',
    testo:
      'Con il Comune di Montevarchi e il Museo Paleontologico: giochi da tavolo e di ruolo a tema preistorico e scientifico per tutte le età.',
  },
  {
    slug: 'think-festival',
    titolo: 'Think Festival',
    dove: 'Figline e Incisa Valdarno',
    testo:
      'Al festival della cultura digitale portiamo attività senza spina: posare lo smartphone e ritrovarsi intorno a carte e dadi.',
  },
  {
    slug: 'firenzegioca',
    titolo: 'FirenzeGioca',
    dove: 'Firenze',
    testo:
      'I nostri volontari alla ludoteca centrale della fiera, organizzata da Progioco Firenze, per allestire tavoli e spiegare giochi a centinaia di visitatori.',
  },
];
