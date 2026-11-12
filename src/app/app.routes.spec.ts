import de from '../assets/i18n/de.json';
import en from '../assets/i18n/en.json';
import es from '../assets/i18n/es.json';
import { PAGES } from './app.routes';
import { type Lang, SITE_CONFIG } from './site.config';

type Dict = Record<string, unknown>;
const TRANSLATIONS: Record<Lang, Dict> = { de, en, es };

const TITLE_MAX = 60;
const DESCRIPTION_MIN = 110;
const DESCRIPTION_MAX = 160;

function lookup(dict: Dict, key: string): unknown {
  return key.split('.').reduce<unknown>((node, part) => (node as Dict | undefined)?.[part], dict);
}

function flatKeys(dict: Dict, prefix = ''): string[] {
  return Object.entries(dict)
    .filter(([key]) => !key.startsWith('_'))
    .flatMap(([key, value]) =>
      typeof value === 'object' && value !== null
        ? flatKeys(value as Dict, `${prefix}${key}.`)
        : [`${prefix}${key}`],
    );
}

describe('Routen-Konfiguration (PAGES)', () => {
  it('hat eindeutige Pfade', () => {
    const paths = PAGES.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('enthält alle Seiten aus dem Design-System', () => {
    expect(PAGES.map((p) => p.path)).toEqual(
      expect.arrayContaining([
        '',
        'expeditionen',
        'zertifizierung',
        'ueber-uns',
        'kontakt',
        'impressum',
        'datenschutz',
        '**',
      ]),
    );
  });

  it('markiert die 404-Seite als noindex', () => {
    expect(PAGES.find((p) => p.path === '**')?.data.seo?.noindex).toBe(true);
  });

  for (const lang of SITE_CONFIG.languages) {
    describe(`Sprache "${lang}"`, () => {
      const dict = TRANSLATIONS[lang];

      it.each(PAGES.map((p) => [p.path || '(home)', p] as const))(
        '%s: Titel und Meta-Description vorhanden und im Längenlimit',
        (_name, page) => {
          const title = lookup(dict, page.data.titleKey);
          const description = lookup(dict, page.data.descriptionKey);
          expect(typeof title, page.data.titleKey).toBe('string');
          expect(typeof description, page.data.descriptionKey).toBe('string');
          expect((title as string).length, `${page.data.titleKey}: ${title}`).toBeLessThanOrEqual(
            TITLE_MAX,
          );
          const len = (description as string).length;
          expect(len, `${page.data.descriptionKey} (${len})`).toBeLessThanOrEqual(DESCRIPTION_MAX);
          if (!page.data.seo?.noindex) {
            expect(len, `${page.data.descriptionKey} (${len})`).toBeGreaterThanOrEqual(
              DESCRIPTION_MIN,
            );
          }
        },
      );

      it('Titel und Descriptions sind einzigartig', () => {
        const titles = PAGES.map((p) => lookup(dict, p.data.titleKey));
        const descriptions = PAGES.map((p) => lookup(dict, p.data.descriptionKey));
        expect(new Set(titles).size).toBe(titles.length);
        expect(new Set(descriptions).size).toBe(descriptions.length);
      });

      it('Navigations- und Hero-Schlüssel sind übersetzt', () => {
        const keys = PAGES.flatMap((p) => [
          p.data.nav?.labelKey,
          p.data.hero?.titleKey,
          p.data.hero?.subtitleKey,
        ]).filter((k): k is string => !!k);
        for (const key of keys) {
          expect(typeof lookup(dict, key), key).toBe('string');
        }
      });
    });
  }

  it('alle Sprachdateien haben dieselben Schlüssel wie Deutsch', () => {
    const reference = flatKeys(de).sort();
    expect(flatKeys(en).sort()).toEqual(reference);
    expect(flatKeys(es).sort()).toEqual(reference);
  });
});
