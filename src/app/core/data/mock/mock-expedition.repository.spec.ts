import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { EXPEDITION_REPOSITORY } from '../../api/expedition.repository';
import type { ExpeditionDto } from '../expedition.dto';
import { toExpedition, toExpeditionList } from '../expedition.mapper';
import { provideData } from '../provide-data';
import { EXPEDITIONS_MOCK } from './expeditions.mock-data';
import { MOCK_DELAY_MS } from './mock-delay';

describe('MockExpeditionRepository', () => {
  const repo = () => TestBed.inject(EXPEDITION_REPOSITORY);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideData(true), { provide: MOCK_DELAY_MS, useValue: 0 }],
    });
  });

  it('liefert nur veröffentlichte Expeditionen in Anzeigereihenfolge', async () => {
    const list = await firstValueFrom(repo().list('de'));
    expect(list.map((x) => x.slug)).toEqual([
      'cotopaxi-classic',
      'chimborazo-classic',
      'cotopaxi-chimborazo-combo',
    ]);
    expect(list[0]).toMatchObject({
      name: 'Cotopaxi Classic',
      altitudeM: 5897,
      durationDays: 7,
      highlights: ['Gipfelsturm', 'Stufen-Akklimatisierung', 'Fünftausender-Einstieg'],
    });
  });

  it('lokalisiert Texte je Sprache, Fakten bleiben gleich', async () => {
    const [de, es] = await Promise.all([
      firstValueFrom(repo().get('chimborazo-classic', 'de')),
      firstValueFrom(repo().get('chimborazo-classic', 'es')),
    ]);
    expect(de?.highlights[0]).toBe('Höchster Punkt Ecuadors');
    expect(es?.highlights[0]).toBe('Punto más alto de Ecuador');
    expect(es?.altitudeM).toBe(de?.altitudeM);
    expect(es?.durationDays).toBe(de?.durationDays);
  });

  it('get: unbekannte Expeditionen ergeben undefined', async () => {
    expect(await firstValueFrom(repo().get('gibt-es-nicht', 'de'))).toBeUndefined();
  });

  it('Mock-Daten: jede veröffentlichte Expedition hat Texte in allen Sprachen', () => {
    for (const dto of EXPEDITIONS_MOCK.filter((d) => d.published)) {
      for (const lang of ['de', 'en', 'es'] as const) {
        const text = dto.translations[lang];
        expect(text?.name, `${dto.slug}/${lang}`).toBeTruthy();
        expect(text?.summary, `${dto.slug}/${lang}`).toBeTruthy();
        expect(text?.highlights.length, `${dto.slug}/${lang}`).toBeGreaterThan(0);
      }
      expect(dto.durationDays).toBeGreaterThan(0);
    }
  });

  it('wartet die eingestellte Verzögerung ab (Ladezustand)', async () => {
    TestBed.overrideProvider(MOCK_DELAY_MS, { useValue: 20 });
    let done = false;
    const pending = firstValueFrom(repo().list('en')).then(() => (done = true));
    await Promise.resolve();
    expect(done).toBe(false);
    await pending;
    expect(done).toBe(true);
  });
});

describe('expedition.mapper', () => {
  const dto: ExpeditionDto = {
    slug: 'test',
    published: true,
    sortOrder: 1,
    summitAltitudeMeters: 5000,
    durationDays: 3,
    image: { url: '/images/test.webp', width: 800, height: 800 },
    translations: {
      de: {
        name: 'Test',
        summary: 'Satz.',
        highlights: ['A'],
        imageAlt: 'Gipfel im Schnee',
        factsheetPath: '/factsheets/test-de.pdf',
      },
    },
  };

  it('fällt bei fehlender Sprache auf Deutsch zurück und übernimmt Bild und Factsheet', () => {
    expect(toExpedition(dto, 'en')).toEqual({
      slug: 'test',
      name: 'Test',
      summary: 'Satz.',
      altitudeM: 5000,
      durationDays: 3,
      highlights: ['A'],
      image: { src: '/images/test.webp', width: 800, height: 800, alt: 'Gipfel im Schnee' },
      factsheet: { url: '/factsheets/test-de.pdf', lang: 'de' },
    });
  });

  it('Factsheet: eigene Sprache, sonst deutsches PDF mit Sprache de', () => {
    const withEn: ExpeditionDto = {
      ...dto,
      translations: {
        ...dto.translations,
        en: { name: 'Test', summary: 'Sentence.', highlights: ['A'] },
        es: { name: 'Test', summary: 'Frase.', highlights: ['A'], factsheetPath: '/f-es.pdf' },
      },
    };
    expect(toExpedition(withEn, 'en')?.factsheet).toEqual({
      url: '/factsheets/test-de.pdf',
      lang: 'de',
    });
    expect(toExpedition(withEn, 'es')?.factsheet).toEqual({ url: '/f-es.pdf', lang: 'es' });
    const noPdf = { ...dto, translations: { de: { name: 'T', summary: 'S.', highlights: [] } } };
    expect(toExpedition(noPdf, 'de')?.factsheet).toBeUndefined();
  });

  it('lässt unveröffentlichte Expeditionen weg', () => {
    expect(toExpeditionList([{ ...dto, published: false }], 'de')).toEqual([]);
  });

  it('lässt Einträge ohne jede Übersetzung weg', () => {
    expect(toExpeditionList([{ ...dto, translations: {} }], 'de')).toEqual([]);
  });
});
