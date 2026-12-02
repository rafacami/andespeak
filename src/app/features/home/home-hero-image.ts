/**
 * Hero-Bild der Startseite (Quelle: `design/hero/home/`, Dateien in `public/images/hero/`).
 * Zwei Ausschnitte (Art Direction): mobil 4:5 mit Gipfel in der Mitte, ab md 16:9.
 * Der Himmel ist Marineblau, damit der Verlauf Creme → Marine im Hero ohne Naht entsteht.
 * TODO(content): KI-Bild durch ein eigenes Foto ersetzen (gleiche Ausschnitte und Himmelfarbe).
 */
const base = '/images/hero/';

const srcset = (name: string, widths: readonly number[], ext: 'avif' | 'webp'): string =>
  widths.map((w) => `${base}${name}-${w}.${ext} ${w}w`).join(', ');

/** Muss zu `md` in `src/styles/_breakpoints.scss` passen (HTML-`media` kennt keine Sass-Variablen). */
const desktopMedia = '(min-width: 768px)';

const desktop = [800, 1200, 1584] as const;
const mobile = [480, 720, 900] as const;

export interface HeroSource {
  readonly media?: string;
  readonly type: string;
  readonly srcset: string;
}

export const HOME_HERO_IMAGE = {
  sources: [
    { media: desktopMedia, type: 'image/avif', srcset: srcset('hero-desktop', desktop, 'avif') },
    { media: desktopMedia, type: 'image/webp', srcset: srcset('hero-desktop', desktop, 'webp') },
    { media: desktopMedia, type: 'image/jpeg', srcset: `${base}hero-desktop-1200.jpg 1200w` },
    { type: 'image/avif', srcset: srcset('hero-mobile', mobile, 'avif') },
    { type: 'image/webp', srcset: srcset('hero-mobile', mobile, 'webp') },
  ] satisfies readonly HeroSource[],
  /** Fallback ohne `<source>`-Unterstützung: mobiler Ausschnitt (mobile-first). */
  src: `${base}hero-mobile-720.jpg`,
  width: 900,
  height: 1125,
  sizes: '100vw',
} as const;
