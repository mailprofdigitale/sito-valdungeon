// La quota associativa del giorno in cui si costruisce il sito. Il sito si
// ricostruisce ogni mattina, quindi il cambio avviene da solo.
import { associazione } from '../data/associazione';
import { oggi, fmt } from './eventi';

const { precedente, nuova, dal } = associazione.quota;
const inVigore = oggi >= dal;

export const quotaOggi: number = inVigore ? nuova : precedente;
/** Avviso del cambio, finché la quota nuova non è in vigore. */
export const avvisoQuota: string | null = inVigore
  ? null
  : `Dal ${fmt.giorno(dal).replace(/^1$/, '1°')} ${fmt.mese(dal)} ${fmt.anno(dal)} la quota passa a ${nuova} €.`;
