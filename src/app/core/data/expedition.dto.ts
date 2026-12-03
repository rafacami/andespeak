/**
 * Expedition im Transportformat (wie das Backend sie voraussichtlich liefert: alle Sprachen in einem
 * Objekt). Nur `core/data` kennt DTOs; nach aussen gehen Models über `expedition.mapper.ts`.
 * TODO(backend): an das echte API-Format anpassen, dann nur den Mapper nachziehen.
 */
export interface ExpeditionDto {
  readonly slug: string;
  /** Unveröffentlichte Expeditionen liefert das Repository nicht aus. */
  readonly published: boolean;
  /** Anzeigereihenfolge, aufsteigend */
  readonly sortOrder: number;
  readonly summitAltitudeMeters: number;
  readonly durationDays: number;
  readonly image?: {
    readonly url: string;
    readonly width: number;
    readonly height: number;
    /** Weitere Formate/Grössen, z. B. `{ type: 'image/avif', srcset: '/a-320.avif 320w, …' }` */
    readonly sources?: readonly { readonly type: string; readonly srcset: string }[];
  };
  /** Texte je Sprachcode; fehlt eine Sprache, gilt die Standardsprache. */
  readonly translations: Readonly<Record<string, ExpeditionTextDto | undefined>>;
}

export interface ExpeditionTextDto {
  readonly name: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly imageAlt?: string;
  /** PDF-Factsheet in dieser Sprache, relativ zu `public/`. Fehlt es, gilt das der Standardsprache. */
  readonly factsheetPath?: string;
}
