import type { ImageMetadata } from 'astro';
import { crediti } from '../data/creditiLudoteca';

const file = import.meta.glob<{ default: ImageMetadata }>('../assets/ludoteca/*.{jpg,jpeg,png,webp}', { eager: true });

const perNome = Object.entries(file)
  .map(([percorsoFile, modulo]) => ({
    nome: percorsoFile.split('/').pop()!.replace(/\.[^.]+$/, ''),
    src: modulo.default,
  }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'it', { numeric: true }));

/** Copertina e foto al tavolo di un gioco, trovate dal nome del file. */
export function immaginiDi(id: string) {
  return {
    copertina: perNome.find((f) => f.nome === `${id}-copertina`)?.src,
    tavolo: perNome.filter((f) => f.nome.startsWith(`${id}-tavolo`)).map((f) => ({ src: f.src, credito: crediti[f.nome] })),
  };
}
