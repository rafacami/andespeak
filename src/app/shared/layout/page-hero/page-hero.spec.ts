import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PAGES, routes } from '../../../app.routes';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { PAGE_ROUTES } from '../../../core/routing/app-route-data';

describe('PageHeroComponent', () => {
  async function open(url: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes),
        provideI18n(),
        { provide: PAGE_ROUTES, useValue: PAGES },
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    harness.detectChanges();
    return harness.fixture.nativeElement as HTMLElement;
  }

  it('liest Titel und Untertitel aus den Routendaten und ist die einzige H1', async () => {
    const el = await open('/de/ueber-uns');
    const h1s = el.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0].closest('ap-page-hero')).not.toBeNull();
    expect(h1s[0].textContent?.trim()).toBe('Hinter Andespeak: Leidenschaft für die Anden');
    expect(el.querySelector('.hero__subtitle')?.textContent?.trim()).toBe(
      'Wir sind die lokale Brücke zu Ihren Träumen am Berg',
    );
  });

  it('zeichnet ohne Bild ein dekoratives Panorama', async () => {
    const el = await open('/en/kontakt');
    expect(el.querySelector('ap-page-hero svg')?.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelector('ap-page-hero img')).toBeNull();
  });
});
