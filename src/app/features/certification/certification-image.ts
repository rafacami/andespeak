/**
 * Foto der Zertifizierungsseite (Quelle: `design/cards/certification/`, Dateien in
 * `public/images/certification/`). Hochformat 4:5, der Bergführer steht rechts der Mitte.
 * Den Ausschnitt je Breite legt `certification.page.scss` fest (`aspect-ratio`, `object-position`).
 * TODO(content): KI-Bild durch ein echtes Foto der Bergführer ersetzen.
 */
const base = '/images/certification/zertifizierung-guides';
const widths = [320, 480, 640, 896] as const;

const srcset = (ext: 'avif' | 'webp'): string =>
  widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');

export const CERTIFICATION_IMAGE = {
  sources: [
    { type: 'image/avif', srcset: srcset('avif') },
    { type: 'image/webp', srcset: srcset('webp') },
  ],
  src: `${base}-640.jpg`,
  width: 896,
  height: 1120,
  /**
   * Mobil volle Breite minus Seitenrand (2 × `--gutter`, max. 2 × 2rem).
   * Ab md (768 px) Spalte 5/11 des Containers, ab xl (1280 px) fest, da der Container max. 1200 px ist.
   * Breakpoints müssen zu `src/styles/_breakpoints.scss` passen (HTML kennt keine Sass-Variablen).
   */
  sizes: '(min-width: 1280px) 530px, (min-width: 768px) 42vw, calc(100vw - 2rem)',
  altKey: 'certification.imageAlt',
} as const;
