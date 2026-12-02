import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { PAGES } from './app.routes';
import { SITE_CONFIG } from './site.config';
import { provideAppForTesting } from './testing';

/** Seitenstruktur für SEO und Barrierefreiheit: jede Seite, jede Sprache. */
describe('Alle Seiten', () => {
  const paths = PAGES.map((p) => (p.path === '**' ? 'gibt-es-nicht' : p.path));

  for (const lang of SITE_CONFIG.languages) {
    for (const path of paths) {
      const url = `/${lang}${path ? `/${path}` : ''}`;

      it(`${url}: genau eine H1, Überschriften ohne Sprünge, keine fehlenden Übersetzungen`, async () => {
        TestBed.configureTestingModule({ providers: [provideAppForTesting()] });
        const harness = await RouterTestingHarness.create();
        await harness.navigateByUrl(url);
        await harness.fixture.whenStable();
        harness.detectChanges();
        const main = (harness.fixture.nativeElement as HTMLElement).querySelector('main');

        const headings = Array.from(main?.querySelectorAll('h1, h2, h3, h4') ?? []);
        expect(headings.filter((h) => h.tagName === 'H1').length).toBe(1);
        expect(headings[0]?.tagName).toBe('H1');
        let previous = 1;
        for (const h of headings) {
          const level = Number(h.tagName[1]);
          expect(
            level - previous,
            `${url}: ${h.tagName} «${h.textContent?.trim()}»`,
          ).toBeLessThanOrEqual(1);
          previous = level;
        }

        // Transloco gibt bei fehlendem Schlüssel den Schlüssel selbst aus (z. B. «contact.form.email»).
        // Nicht innerhalb von Wörtern/Adressen (info@andespeak-expeditions.com).
        expect(main?.textContent ?? '').not.toMatch(
          /(?<![\w@.-])(home|expeditions|certification|about|contact|imprint|privacy|notFound|ui|validation)\.[a-zA-Z]+/,
        );
      });
    }
  }
});
