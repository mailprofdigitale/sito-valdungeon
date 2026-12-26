/**
 * Crediti delle foto della ludoteca che non sono nostre.
 * La chiave è il nome del file in src/assets/ludoteca, senza estensione.
 * Le foto scattate da noi non hanno bisogno di una voce qui.
 */
export interface CreditoFoto {
  autore: string;
  licenza: string;
  licenzaUrl: string;
  /** Pagina da cui viene la foto, dove si legge la licenza. */
  fonte: string;
  alt: string;
}

const CC_BY_3 = { licenza: 'CC BY 3.0', licenzaUrl: 'https://creativecommons.org/licenses/by/3.0/deed.it' };
const CC_BY_4 = { licenza: 'CC BY 4.0', licenzaUrl: 'https://creativecommons.org/licenses/by/4.0/deed.it' };
const CC_BY_SA_4 = { licenza: 'CC BY-SA 4.0', licenzaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.it' };

export const crediti: Readonly<Record<string, CreditoFoto>> = {
  'carcassonne-tavolo-1': {
    ...CC_BY_4,
    autore: 'L’Éclipse',
    fonte: 'https://commons.wikimedia.org/wiki/File:Carcassone_jogo-game.jpg',
    alt: 'Le tessere di Carcassonne sul tavolo, con città, strade e omini colorati',
  },
  'heat-tavolo-1': {
    ...CC_BY_3,
    autore: 'Bo Jørgensen',
    fonte: 'https://commons.wikimedia.org/wiki/File:Heat_world_premiere_2.jpg',
    alt: 'Una partita a Heat vista dall’alto, con il circuito al centro e le plance dei giocatori intorno',
  },
  'fantascatti-tavolo-1': {
    ...CC_BY_SA_4,
    autore: 'Achim Raschka',
    fonte: 'https://commons.wikimedia.org/wiki/File:Geistesblitz_04.jpg',
    alt: 'I pezzi di Fantascatti sul tavolo: il fantasma bianco, la poltrona rossa, la bottiglia verde, il libro blu e il topo grigio',
  },
};
