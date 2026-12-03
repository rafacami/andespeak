import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { throwError } from 'rxjs';
import { EXPEDITION_SOURCE } from '../../core/data/transfer-state-expedition.repository';
import { SITE_CONFIG } from '../../site.config';
import { provideAppForTesting } from '../../testing';

describe('ExpeditionsPage', () => {
  async function open(url: string, failing = false): Promise<RouterTestingHarness> {
    TestBed.configureTestingModule({
      providers: [
        provideAppForTesting(),
        ...(failing
          ? [
              {
                provide: EXPEDITION_SOURCE,
                useValue: {
                  list: () => throwError(() => new Error('x')),
                  get: () => throwError(() => new Error('x')),
                },
              },
            ]
          : []),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    harness.detectChanges();
    return harness;
  }

  const trips = (): Record<string, unknown>[] =>
    Array.from(TestBed.inject(DOCUMENT).head.querySelectorAll('script[data-ap-seo-page]')).flatMap(
      (s) => JSON.parse(s.textContent ?? '[]') as Record<string, unknown>[],
    );

  it('zeigt die veröffentlichten Expeditionen als H2-Karten mit Anfrage-Link', async () => {
    const el = (await open('/de/expeditionen')).fixture.nativeElement as HTMLElement;
    expect(
      Array.from(el.querySelectorAll('ap-expedition-card h2')).map((h) => h.textContent?.trim()),
    ).toEqual(['Cotopaxi Classic', 'Chimborazo Classic', 'Cotopaxi & Chimborazo Combo']);
    expect(el.querySelector('.xc__inquire')?.getAttribute('href')).toBe(
      '/de/kontakt?expedition=cotopaxi-classic',
    );
    expect(el.querySelector('a[href="/de/zertifizierung"]')).not.toBeNull();
  });

  it('setzt JSON-LD TouristTrip je sichtbarer Expedition und entfernt es beim Verlassen', async () => {
    const harness = await open('/en/expeditionen');
    expect(trips().map((t) => [t['@type'], t['name'], t['url']])).toEqual([
      [
        'TouristTrip',
        'Cotopaxi Classic',
        `${SITE_CONFIG.baseUrl}/en/expeditionen#cotopaxi-classic`,
      ],
      [
        'TouristTrip',
        'Chimborazo Classic',
        `${SITE_CONFIG.baseUrl}/en/expeditionen#chimborazo-classic`,
      ],
      [
        'TouristTrip',
        'Cotopaxi & Chimborazo Combo',
        `${SITE_CONFIG.baseUrl}/en/expeditionen#cotopaxi-chimborazo-combo`,
      ],
    ]);

    await harness.navigateByUrl('/en/kontakt');
    await harness.fixture.whenStable();
    expect(trips()).toEqual([]);
  });

  it('Ladefehler: Fehlermeldung statt Karten, kein JSON-LD', async () => {
    const el = (await open('/de/expeditionen', true)).fixture.nativeElement as HTMLElement;
    expect(el.querySelector('ap-status-message[role=alert]')?.textContent).toContain(
      'konnten nicht geladen werden',
    );
    expect(el.querySelector('ap-expedition-card')).toBeNull();
    expect(trips()).toEqual([]);
  });
});
