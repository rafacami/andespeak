import type { ExpeditionDto } from '../expedition.dto';

/**
 * Mock-Daten im DTO-Format. Fakten (Höhe, Dauer, Highlights) aus design-system.md.
 * TODO(content): Texte vom Auftraggeber bestätigen lassen, EN/ES sind Entwürfe.
 * TODO(content): Fotos (`image`) und Factsheet-PDFs (`factsheetPath`) fehlen noch.
 */
export const EXPEDITIONS_MOCK: readonly ExpeditionDto[] = [
  {
    slug: 'cotopaxi-classic',
    published: true,
    sortOrder: 10,
    summitAltitudeMeters: 5897,
    durationDays: 7,
    translations: {
      de: {
        name: 'Cotopaxi Classic',
        summary:
          'Private Gipfelexpedition auf den Cotopaxi mit schrittweiser Akklimatisierung, geführt von zertifizierten lokalen Bergführern.',
        highlights: ['Gipfelsturm', 'Stufen-Akklimatisierung', 'Fünftausender-Einstieg'],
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
      },
    },
  },
  {
    slug: 'chimborazo-classic',
    published: true,
    sortOrder: 20,
    summitAltitudeMeters: 6263,
    durationDays: 6,
    translations: {
      de: {
        name: 'Chimborazo Classic',
        summary:
          'Private Gipfelexpedition auf den Chimborazo, den höchsten Berg Ecuadors, geführt von zertifizierten lokalen Bergführern.',
        highlights: ['Höchster Punkt Ecuadors', 'Anspruchsvoller Gipfel', 'Private Gruppenführung'],
      },
      en: {
        name: 'Chimborazo Classic',
        summary:
          "Private summit expedition to Chimborazo, Ecuador's highest mountain, led by certified local mountain guides.",
        highlights: ['Highest point in Ecuador', 'Demanding summit', 'Private guided group'],
      },
      es: {
        name: 'Chimborazo Classic',
        summary:
          'Expedición privada a la cumbre del Chimborazo, la montaña más alta de Ecuador, guiada por guías de montaña locales certificados.',
        highlights: ['Punto más alto de Ecuador', 'Cumbre exigente', 'Guía privada para su grupo'],
      },
    },
  },
  {
    // TODO(content): Combo-Expedition – Name, Dauer, Highlights und Text fehlen (Mockup abgeschnitten).
    // Bleibt unveröffentlicht, bis der Auftraggeber die Angaben liefert; dann `published: true`.
    slug: 'combo',
    published: false,
    sortOrder: 30,
    summitAltitudeMeters: 6263, // höchster Gipfel der Kombination (Chimborazo)
    durationDays: 0, // unbekannt
    translations: {
      de: {
        name: 'Combo-Expedition',
        summary: 'Cotopaxi und Chimborazo in einer Expedition.',
        highlights: [],
      },
    },
  },
];
