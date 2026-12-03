import type { Lang } from '../../site.config';
import type { ImageAsset } from './image-asset';

/**
 * Eine Expedition, bereits in der angefragten Sprache (vom Repository lokalisiert).
 * Reines Model ohne Transportdetails; das Format des Backends steht in `core/data/expedition.dto.ts`.
 */
export interface Expedition {
  /** Stabile Kennung, sprachunabhängig, z. B. `cotopaxi-classic` */
  readonly slug: string;
  readonly name: string;
  /** Ein Satz zur Expedition (Karte, JSON-LD `description`) */
  readonly summary: string;
  /** Gipfelhöhe in Metern */
  readonly altitudeM: number;
  readonly durationDays: number;
  readonly highlights: readonly string[];
  readonly image?: ImageAsset;
  /** PDF-Factsheet, fehlt, solange keines vorliegt */
  readonly factsheet?: Factsheet;
}

export interface Factsheet {
  /** Pfad relativ zu `public/` */
  readonly url: string;
  /** Sprache des PDFs; kann von der Seitensprache abweichen (Rückfall auf Deutsch). */
  readonly lang: Lang;
}
