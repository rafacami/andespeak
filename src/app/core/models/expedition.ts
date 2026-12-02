import type { ImageAsset } from './image-asset';

/**
 * Eine Expedition, bereits in der angefragten Sprache (vom Repository lokalisiert).
 * Reines Model; DTOs und Mapper kommen mit den Repositories.
 */
export interface Expedition {
  /** Stabile Kennung, sprachunabhängig, z. B. `cotopaxi-classic` */
  readonly slug: string;
  readonly name: string;
  /** Gipfelhöhe in Metern */
  readonly altitudeM: number;
  readonly durationDays: number;
  readonly highlights: readonly string[];
  readonly image?: ImageAsset;
  /** PDF-Factsheet relativ zu `public/`, fehlt solange keines vorliegt */
  readonly factsheetUrl?: string;
}
