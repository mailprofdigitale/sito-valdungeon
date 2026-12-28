// Foto degli eventi, scelte e approvate da Alessandro (dic 2026).
// Regola dell'associazione: liberatorie solo per i soci adulti; dove servono,
// i volti dei bambini sono sfocati nel file. Il repository è pubblico: prima di
// caricare una foto nuova, sfocare i minori.
// I file in src/assets/foto sono già ridotti a 2000 px e senza dati EXIF.
import type { ImageMetadata } from 'astro';
import ludoCulture1 from '../assets/foto/ludo-culture-1.jpg';
import ludoCulture2 from '../assets/foto/ludo-culture-2.jpg';
import ludoCulture3 from '../assets/foto/ludo-culture-3.jpg';
import ludoCulture4 from '../assets/foto/ludo-culture-4.jpg';
import ludoCulture5 from '../assets/foto/ludo-culture-5.jpg';
import gaminPalomar1 from '../assets/foto/gamin-palomar-1.jpg';
import gaminPalomar2 from '../assets/foto/gamin-palomar-2.jpg';
import gaminPalomar3 from '../assets/foto/gamin-palomar-3.jpg';
import bibliotecheInGioco1 from '../assets/foto/biblioteche-in-gioco-1.jpg';
import playducators1 from '../assets/foto/playducators-1.jpg';
import bibliotecheInGioco2 from '../assets/foto/biblioteche-in-gioco-2.jpg';
import bibliotecheInGioco3 from '../assets/foto/biblioteche-in-gioco-3.jpg';
import diceTalesCopertina from '../assets/foto/dice-tales-copertina.jpg';
import diceTalesConduttori from '../assets/foto/dice-tales-conduttori.jpg';
import volontariLudoteca from '../assets/foto/volontari-ludoteca.jpg';
import volontariRollup from '../assets/foto/volontari-rollup.jpg';
import paleofest1 from '../assets/foto/paleofest-1.jpg';
import paleofest2 from '../assets/foto/paleofest-2.jpg';
import paleofest3 from '../assets/foto/paleofest-3.jpg';
import firenzegioca1 from '../assets/foto/firenzegioca-1.jpg';
import firenzegioca2 from '../assets/foto/firenzegioca-2.jpg';
import firenzegioca3 from '../assets/foto/firenzegioca-3.jpg';
import varchiComics1 from '../assets/foto/varchi-comics-1.jpg';
import varchiComics2 from '../assets/foto/varchi-comics-2.jpg';
import varchiComics3 from '../assets/foto/varchi-comics-3.jpg';
import varchiComics4 from '../assets/foto/varchi-comics-4.jpg';
import varchiComicsLogo from '../assets/foto/varchi-comics-logo.jpg';
import giochiStelle1 from '../assets/foto/giochi-sotto-le-stelle-1.jpg';
import giochiStelle2 from '../assets/foto/giochi-sotto-le-stelle-2.jpg';
import giochiStelle3 from '../assets/foto/giochi-sotto-le-stelle-3.jpg';
import fornaciLudicheLocandina from '../assets/foto/fornaci-ludiche-locandina.jpg';
import fornaciLudiche1 from '../assets/foto/fornaci-ludiche-1.jpg';
import fornaciLudiche2 from '../assets/foto/fornaci-ludiche-2.jpg';
import liberaLudum1 from '../assets/foto/libera-ludum-1.jpg';
import liberaLudum2 from '../assets/foto/libera-ludum-2.jpg';
import liberaLudum3 from '../assets/foto/libera-ludum-3.jpg';
import festaFragole1 from '../assets/foto/festa-delle-fragole-1.jpg';
import festaFragole2 from '../assets/foto/festa-delle-fragole-2.jpg';
import festaFragole3 from '../assets/foto/festa-delle-fragole-3.jpg';
import thinkFestivalLogo from '../assets/foto/think-festival-logo.jpg';
import thinkFestival1 from '../assets/foto/think-festival-1.jpg';
import thinkFestival2 from '../assets/foto/think-festival-2.jpg';
import gameNight0 from '../assets/foto/game-night-0.jpg';
import gameNight1 from '../assets/foto/game-night-1.jpg';
import gameNight2 from '../assets/foto/game-night-2.jpg';
import gameNight3 from '../assets/foto/game-night-3.jpg';
import gameNight4 from '../assets/foto/game-night-4.jpg';
import gameNight5 from '../assets/foto/game-night-5.jpg';
import gameNight6 from '../assets/foto/game-night-6.jpg';
import gameNight7 from '../assets/foto/game-night-7.jpg';
import gameNight8 from '../assets/foto/game-night-8.jpg';
import gameNight9 from '../assets/foto/game-night-9.jpg';
import gameNight10 from '../assets/foto/game-night-10.jpg';
import gameNight11 from '../assets/foto/game-night-11.jpg';
import gameNight12 from '../assets/foto/game-night-12.jpg';
import gameNight13 from '../assets/foto/game-night-13.jpg';
import gameNight14 from '../assets/foto/game-night-14.jpg';
import gameNight15 from '../assets/foto/game-night-15.jpg';

export interface Foto {
  src: ImageMetadata;
  alt: string;
  /** Da mostrare per intero, senza ritaglio (grafiche con scritte o persone fino ai bordi). */
  intera?: boolean;
}

export const foto = {
  ludoCulture1: {
    src: ludoCulture1,
    alt: 'La Sala della Musica piena di tavoli con le tovaglie nere, gruppi di persone che giocano da tavolo',
  },
  ludoCulture2: {
    src: ludoCulture2,
    alt: 'Tavoli di gioco nella Sala della Musica, con i tamburi della banda sugli armadi sullo sfondo',
  },
  ludoCulture3: {
    src: ludoCulture3,
    alt: 'Quattro giocatori ridono durante una partita a un gioco di carte a tema spaziale',
  },
  ludoCulture4: {
    src: ludoCulture4,
    alt: 'Il pubblico seduto ascolta la chiacchierata iniziale, con i relatori dietro un tavolo pieno di giochi',
  },
  ludoCulture5: {
    src: ludoCulture5,
    alt: 'La Sala della Musica vista per lungo, con le bandiere alle pareti e i tavoli tutti occupati',
  },
  gaminPalomar1: {
    src: gaminPalomar1,
    alt: 'La sala grande di Palomar vista dal ballatoio, con tanti tavoli di gioco e lo schermo con la locandina di GamIN’ Palomar',
  },
  gaminPalomar2: {
    src: gaminPalomar2,
    alt: 'La sala di Palomar con il ballatoio in ferro, piena di persone sedute ai tavoli a giocare',
  },
  gaminPalomar3: {
    src: gaminPalomar3,
    alt: 'Tavoli di gioco di ruolo e da tavolo nella sala di Palomar, con la locandina di GamIN’ Palomar sullo schermo',
  },
  bibliotecheInGioco1: {
    src: bibliotecheInGioco1,
    alt: 'Tavoli con le tovaglie nere tra gli scaffali di una biblioteca, con le persone che giocano',
  },
  playducators1: {
    src: playducators1,
    alt: 'Ragazze e ragazzi ai tavoli di gioco in una sala con le pareti dipinte di arancio e di blu',
  },
  bibliotecheInGioco2: {
    src: bibliotecheInGioco2,
    alt: 'Un volontario saluta a braccia alzate in una sala con le travi di legno, dietro di lui i tavoli pieni di giocatori',
  },
  bibliotecheInGioco3: {
    src: bibliotecheInGioco3,
    alt: 'Due volontarie sorridenti dietro un tavolo di giochi da tavolo, sotto lo schermo con la locandina di Biblioteche in Gioco',
  },
  diceTalesCopertina: {
    src: diceTalesCopertina,
    alt: 'La copertina del podcast Dice Tales: i sette conduttori a braccia conserte, due grandi dadi rossi e l’indirizzo www.radioanimati.it',
    intera: true,
  },
  diceTalesConduttori: {
    src: diceTalesConduttori,
    alt: 'I sette conduttori di Dice Tales su uno sfondo verde e arancio, quello al centro lancia due grandi dadi rossi',
    intera: true,
  },
  volontariLudoteca: {
    src: volontariLudoteca,
    alt: 'Otto volontari di ValDungeon, quasi tutti con la maglietta dell’associazione, in piedi dietro un lungo tavolo pieno di scatole di giochi',
  },
  volontariRollup: {
    src: volontariRollup,
    alt: 'Cinque volontari di ValDungeon col cartellino al collo, abbracciati accanto al roll-up dell’associazione con il cinghiale',
  },
  paleofest1: {
    src: paleofest1,
    alt: 'Il chiostro del Paleofest con i gazebo bianchi sul prato e il roll-up di ValDungeon accanto a un tavolo di gioco',
  },
  paleofest2: {
    src: paleofest2,
    alt: 'Un volontario spiega un gioco di carte a due persone sedute di spalle, sotto un gazebo del Paleofest',
  },
  paleofest3: {
    src: paleofest3,
    alt: 'Un volontario di ValDungeon con cappellino e maglietta gialla sorride dietro un tavolo con il gioco Paleo',
  },
  firenzegioca1: {
    src: firenzegioca1,
    alt: 'Quattro volontari con la maglietta di ValDungeon provano un gioco di carte a un tavolo rosso, sotto un tendone',
  },
  firenzegioca2: {
    src: firenzegioca2,
    alt: 'La ludoteca di FirenzeGioca, una casetta di legno coperta di viti con gli scaffali pieni di giochi',
  },
  firenzegioca3: {
    src: firenzegioca3,
    alt: 'Il grande tendone di FirenzeGioca con il cartello «Giochi da tavolo» e i tavoli pieni di persone',
  },
  varchiComics1: {
    src: varchiComics1,
    alt: 'Cinque persone sorridono attorno a un tavolo con un gioco di carte, dietro di loro il roll-up di ValDungeon',
  },
  varchiComics2: {
    src: varchiComics2,
    alt: 'Un tavolo pieno di scatole di giochi da tavolo a Varchi Comics, altri tavoli già apparecchiati sullo sfondo',
  },
  varchiComics3: {
    src: varchiComics3,
    alt: 'Tre volontari di ValDungeon in posa accanto al roll-up dell’associazione, vicino al tavolo dei giochi',
  },
  varchiComics4: {
    src: varchiComics4,
    alt: 'Due persone giocano a carte a un tavolo di Varchi Comics, accanto a un grande tabellone',
  },
  varchiComicsLogo: {
    src: varchiComicsLogo,
    alt: 'Il logo di Varchi Comics: un galletto rosso con la maschera nera',
  },
  giochiStelle1: {
    src: giochiStelle1,
    alt: 'Tre giocatori studiano le proprie carte a un lungo tavolo giallo, all’aperto al Minigolf San Cipriano',
  },
  giochiStelle2: {
    src: giochiStelle2,
    alt: 'Di sera, sotto la tettoia del Minigolf San Cipriano, due tavoli di persone che giocano',
  },
  giochiStelle3: {
    src: giochiStelle3,
    alt: 'Quattro persone sorridono attorno a una partita a Dewan, dietro di loro un altro tavolo saluta',
  },
  fornaciLudicheLocandina: {
    src: fornaciLudicheLocandina,
    alt: 'La locandina di Fornaci Ludiche: sabato 6 aprile, ore 15-19, alla Biblioteca Le Fornaci di Terranuova Bracciolini, ingresso gratuito',
  },
  fornaciLudiche1: {
    src: fornaciLudiche1,
    alt: 'Due tavoli di gioco tra gli scaffali della biblioteca Le Fornaci, un volontario segue la partita di tre ragazzi',
  },
  fornaciLudiche2: {
    src: fornaciLudiche2,
    alt: 'Quattro persone giocano a carte a un tavolo della biblioteca, davanti a una libreria',
  },
  liberaLudum1: {
    src: liberaLudum1,
    alt: 'La sala di Libera Ludum con il soffitto affrescato, i tavoli di gioco e il roll-up di ValDungeon',
  },
  liberaLudum2: {
    src: liberaLudum2,
    alt: 'Tavoli pieni di persone che giocano sotto il soffitto affrescato, viste di spalle',
  },
  liberaLudum3: {
    src: liberaLudum3,
    alt: 'La sala di Libera Ludum affollata, con adulti e bambini attorno ai tavoli di gioco',
  },
  festaFragole1: {
    src: festaFragole1,
    alt: 'Cinque volontari di ValDungeon in posa tra i tavoli con i giochi pronti',
  },
  festaFragole2: {
    src: festaFragole2,
    alt: 'Tre tavoli di gioco occupati in una sala luminosa, con un albero verde dipinto sulla parete',
  },
  festaFragole3: {
    src: festaFragole3,
    alt: 'Un gruppo gioca attorno a un tavolo con la tovaglia nera, altri giocatori sullo sfondo',
  },
  thinkFestivalLogo: {
    src: thinkFestivalLogo,
    alt: 'Il logo di Think, il festival della cultura digitale di Figline e Incisa Valdarno',
  },
  thinkFestival1: {
    src: thinkFestival1,
    alt: 'Quattro giocatori attorno a un gioco da tavolo in una biblioteca, tra gli scaffali pieni di libri',
  },
  thinkFestival2: {
    src: thinkFestival2,
    alt: 'Tre persone giocano a Flip 7 davanti agli scaffali di una biblioteca, sul tavolo il cartello di ValDungeon',
  },
} satisfies Record<string, Foto>;

/** Foto delle game night, in "Gioca con noi": 16, per riempire la griglia da quattro o da due. */
export const fotoSerate: Foto[] = [
  { src: gameNight2, alt: 'Una sala piena di tavoli, con gruppi di persone impegnate in giochi diversi' },
  { src: gameNight6, alt: 'Cinque persone attorno al tabellone di Ra' },
  { src: gameNight1, alt: "Serata all'aperto sotto il gazebo, con i tavoli occupati e lo striscione di ValDungeon" },
  { src: gameNight12, alt: 'Tre persone sorridono durante una partita a Sagrada' },
  { src: gameNight11, alt: "Quattro persone giocano a K2 accanto all'albero di Natale" },
  { src: gameNight4, alt: 'Un tavolo di gioco di ruolo con una mappa in primo piano e, dietro, altri tavoli pieni di gente' },
  { src: gameNight7, alt: 'Cinque persone sorridono attorno a un grande gioco con la mappa' },
  { src: gameNight0, alt: 'Tre soci attorno a The Breach, uno tiene in mano il manuale del gioco' },
  { src: gameNight5, alt: 'Quattro persone sorridono attorno a un tavolo durante una partita a Cardia' },
  { src: gameNight3, alt: 'Sala affollata durante una game night, una persona in piedi alza le braccia davanti allo schermo' },
  { src: gameNight14, alt: 'Tre persone attorno a un gioco con un obelisco, una alza i pollici' },
  { src: gameNight8, alt: 'Un tavolo di gioco di ruolo con lo schermo del master in legno' },
  { src: gameNight13, alt: 'Tre tavoli di persone concentrate sul gioco in una sala con le sedie rosse' },
  { src: gameNight10, alt: 'Scatole di giochi da tavolo pronte per la serata' },
  { src: gameNight9, alt: 'Tavoli pieni in una sala, in primo piano le scatole di Azul e di altri giochi' },
  { src: gameNight15, alt: 'Un tavolo con un gioco di biglie colorate e carte' },
];
