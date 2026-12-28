import type { ImageMetadata } from 'astro';

const file = import.meta.glob<{ default: ImageMetadata }>('../assets/ludoteca/*-copertina.{jpg,jpeg,png,webp}', {
  eager: true,
});

const perNome = new Map(
  Object.entries(file).map(([percorsoFile, modulo]) => [
    percorsoFile.split('/').pop()!.replace(/\.[^.]+$/, ''),
    modulo.default,
  ]),
);

/** Copertina di un gioco, trovata dal nome del file. */
export function copertinaDi(id: string): ImageMetadata | undefined {
  return perNome.get(`${id}-copertina`);
}
