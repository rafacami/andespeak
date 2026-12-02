/** Ein Bild mit festen Massen (verhindert Layout-Springen) und lokalisiertem Alt-Text. */
export interface ImageAsset {
  /** Pfad relativ zu `public/` oder absolute URL */
  readonly src: string;
  readonly width: number;
  readonly height: number;
  /** Lokalisiert; leer (`''`) für rein dekorative Bilder */
  readonly alt: string;
  /** Optional: Breiten-Varianten für `srcset`, z. B. `'480w, 960w'` (NgOptimizedImage) */
  readonly srcset?: string;
}
