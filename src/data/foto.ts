// Foto degli eventi. Regola dell'associazione: liberatorie solo per i soci
// adulti, quindi qui entrano solo foto senza minori riconoscibili.
// I file in src/assets/foto sono già ridotti a 2000 px e senza dati EXIF.
import type { ImageMetadata } from 'astro';
import ludoCulture1 from '../assets/foto/ludo-culture-1.jpg';
import ludoCulture2 from '../assets/foto/ludo-culture-2.jpg';
import ludoCulture3 from '../assets/foto/ludo-culture-3.jpg';
import ludoCulture4 from '../assets/foto/ludo-culture-4.jpg';
import ludoCulture5 from '../assets/foto/ludo-culture-5.jpg';
import bibliotecheInGioco2 from '../assets/foto/biblioteche-in-gioco-2.jpg';
import bibliotecheInGioco3 from '../assets/foto/biblioteche-in-gioco-3.jpg';
import volontariLudoteca from '../assets/foto/volontari-ludoteca.jpg';
import volontariRollup from '../assets/foto/volontari-rollup.jpg';

export interface Foto {
  src: ImageMetadata;
  alt: string;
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
  // Versione con i volti dei bambini sfocati, fornita da Alessandro.
  bibliotecheInGioco2: {
    src: bibliotecheInGioco2,
    alt: 'Un volontario saluta a braccia alzate in una sala con le travi di legno, dietro di lui i tavoli pieni di giocatori',
  },
  bibliotecheInGioco3: {
    src: bibliotecheInGioco3,
    alt: 'Due volontarie sorridenti dietro un tavolo di giochi da tavolo, sotto lo schermo con la locandina di Biblioteche in Gioco',
  },
  volontariLudoteca: {
    src: volontariLudoteca,
    alt: 'Otto volontari di ValDungeon con la maglietta dell’associazione, in piedi dietro due tavoli pieni di scatole di giochi',
  },
  volontariRollup: {
    src: volontariRollup,
    alt: 'Cinque volontari di ValDungeon col cartellino al collo, abbracciati accanto al roll-up dell’associazione con il cinghiale',
  },
} satisfies Record<string, Foto>;
