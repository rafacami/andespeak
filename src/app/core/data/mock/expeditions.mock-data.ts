import type { ExpeditionDto } from '../expedition.dto';

/**
 * Kartenbild (quadratisch 780×780, Quelle `design/cards/expeditions/`) in AVIF/WebP mit
 * JPG-Fallback, Dateien in `public/images/expeditions/`.
 * TODO(content): KI-Bilder durch echte Fotos ersetzen (gleiche Dateinamen und Grössen).
 */
function cardImage(name: string): NonNullable<ExpeditionDto['image']> {
  const widths = [320, 480, 640, 780];
  const base = `/images/expeditions/expedition-${name}`;
  const srcset = (ext: string): string => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  return {
    url: `${base}-640.jpg`,
    width: 780,
    height: 780,
    sources: [
      { type: 'image/avif', srcset: srcset('avif') },
      { type: 'image/webp', srcset: srcset('webp') },
    ],
  };
}

/**
 * Mock-Daten im DTO-Format. Fakten (Höhe, Dauer, Highlights) aus design-system.md.
 * TODO(content): Texte vom Auftraggeber bestätigen lassen, EN/ES sind Entwürfe.
 * Factsheets: `public/factsheets/<slug>-<lang>.pdf`, pro Sprache in `translations.<lang>.factsheetPath`.
 * TODO(content): Factsheets EN/ES fehlen noch.
 */
export const EXPEDITIONS_MOCK: readonly ExpeditionDto[] = [
  {
    slug: 'cotopaxi-classic',
    published: true,
    sortOrder: 10,
    summitAltitudeMeters: 5897,
    durationDays: 7,
    image: cardImage('cotopaxi'),
    translations: {
      de: {
        name: 'Cotopaxi Classic',
        summary:
          'Private Gipfelexpedition auf den Cotopaxi mit schrittweiser Akklimatisierung, geführt von zertifizierten lokalen Bergführern.',
        highlights: ['Gipfelsturm', 'Stufen-Akklimatisierung', 'Fünftausender-Einstieg'],
        imageAlt: 'Schneebedeckter Vulkankegel des Cotopaxi vor dunkelblauem Himmel',
        factsheetPath: '/factsheets/cotopaxi-classic-de.pdf',
      },
      en: {
        name: 'Cotopaxi Classic',
        summary:
          'Private summit expedition to Cotopaxi with step-by-step acclimatisation, led by certified local mountain guides.',
        highlights: [
          'Summit push',
          'Step-by-step acclimatisation',
          'Introduction to 5,000 m peaks',
        ],
        imageAlt: 'Snow-capped volcanic cone of Cotopaxi against a dark blue sky',
      },
      es: {
        name: 'Cotopaxi Classic',
        summary:
          'Expedición privada a la cumbre del Cotopaxi con aclimatación progresiva, guiada por guías de montaña locales certificados.',
        highlights: [
          'Ascenso a la cumbre',
          'Aclimatación progresiva',
          'Iniciación a los cincomiles',
        ],
        imageAlt: 'Cono volcánico nevado del Cotopaxi ante un cielo azul oscuro',
      },
    },
  },
  {
    slug: 'chimborazo-classic',
    published: true,
    sortOrder: 20,
    summitAltitudeMeters: 6263,
    durationDays: 6,
    image: cardImage('chimborazo'),
    translations: {
      de: {
        name: 'Chimborazo Classic',
        summary:
          'Private Gipfelexpedition auf den Chimborazo, den höchsten Berg Ecuadors, geführt von zertifizierten lokalen Bergführern.',
        highlights: ['Höchster Punkt Ecuadors', 'Anspruchsvoller Gipfel', 'Private Gruppenführung'],
        imageAlt: 'Vergletscherter Gipfel des Chimborazo zwischen Wolken über steiniger Hochebene',
        factsheetPath: '/factsheets/chimborazo-classic-de.pdf',
      },
      en: {
        name: 'Chimborazo Classic',
        summary:
          "Private summit expedition to Chimborazo, Ecuador's highest mountain, led by certified local mountain guides.",
        highlights: ['Highest point in Ecuador', 'Demanding summit', 'Private guided group'],
        imageAlt: 'Glaciated summit of Chimborazo between clouds above a rocky high plateau',
      },
      es: {
        name: 'Chimborazo Classic',
        summary:
          'Expedición privada a la cumbre del Chimborazo, la montaña más alta de Ecuador, guiada por guías de montaña locales certificados.',
        highlights: ['Punto más alto de Ecuador', 'Cumbre exigente', 'Guía privada para su grupo'],
        imageAlt: 'Cumbre glaciar del Chimborazo entre nubes sobre un altiplano pedregoso',
      },
    },
  },
  {
    // TODO(content): Texte aus dem Factsheet abgeleitet, vom Auftraggeber bestätigen lassen. Foto fehlt.
    slug: 'cotopaxi-chimborazo-combo',
    published: true,
    sortOrder: 30,
    summitAltitudeMeters: 6263, // höchster Gipfel der Kombination (Chimborazo)
    durationDays: 10,
    translations: {
      de: {
        name: 'Cotopaxi & Chimborazo Combo',
        summary:
          'Zwei Gipfel in einer Expedition: zuerst der Cotopaxi, danach der Chimborazo – mit schrittweiser Akklimatisierung, geführt von zertifizierten lokalen Bergführern.',
        highlights: [
          'Zwei Gipfel: Cotopaxi und Chimborazo',
          'Vierstufige Akklimatisierung',
          'Übernachtung im High Camp',
        ],
        factsheetPath: '/factsheets/cotopaxi-chimborazo-combo-de.pdf',
      },
      en: {
        name: 'Cotopaxi & Chimborazo Combo',
        summary:
          'Two summits in one expedition: first Cotopaxi, then Chimborazo – with step-by-step acclimatisation, led by certified local mountain guides.',
        highlights: [
          'Two summits: Cotopaxi and Chimborazo',
          'Four-stage acclimatisation',
          'Night in the high camp',
        ],
      },
      es: {
        name: 'Cotopaxi & Chimborazo Combo',
        summary:
          'Dos cumbres en una expedición: primero el Cotopaxi y después el Chimborazo, con aclimatación progresiva y guías de montaña locales certificados.',
        highlights: [
          'Dos cumbres: Cotopaxi y Chimborazo',
          'Aclimatación en cuatro etapas',
          'Noche en el campamento alto',
        ],
      },
    },
  },
];
