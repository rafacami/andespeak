import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PAGES, routes } from '../../../app.routes';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { PAGE_ROUTES } from '../../../core/routing/app-route-data';

describe('AppShell (Header, Footer, Sprachumschalter)', () => {
  let harness: RouterTestingHarness;

  const $ = (sel: string): HTMLElement[] =>
    Array.from((harness.fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(sel));

  async function open(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    harness.detectChanges();
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes),
        provideI18n(),
        { provide: PAGE_ROUTES, useValue: PAGES },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  it('erzeugt die Hauptnavigation aus den Routendaten, aktiver Link mit aria-current', async () => {
    await open('/de/kontakt');
    const links = $('.nav__link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '/de/expeditionen',
      '/de/zertifizierung',
      '/de/ueber-uns',
      '/de/kontakt',
    ]);
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      'Expeditionen',
      'Zertifizierung',
      'Über uns',
      'Kontakt',
    ]);
    expect(links[3].getAttribute('aria-current')).toBe('page');
    expect(links[0].hasAttribute('aria-current')).toBe(false);
  });

  it('setzt <html lang> und übersetzt beim Sprachwechsel', async () => {
    await open('/es/kontakt');
    expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe('es');
    expect($('h1')[0].textContent).toContain('Su expedición empieza aquí');
  });

  it('zeigt das Logo-Siegel mit festen Massen und übersetztem Alt-Text', async () => {
    await open('/en');
    const logo = $('img.seal')[0] as HTMLImageElement;
    expect(logo.getAttribute('src')).toBe('/images/logo-80.webp');
    expect(logo.getAttribute('srcset')).toContain('2x');
    expect(logo.getAttribute('width')).toBe('80');
    expect(logo.getAttribute('height')).toBe('80');
    expect(logo.alt).toBe('Andespeak Expeditions logo');
  });

  it('Sprachumschalter behält die aktuelle Seite', async () => {
    await open('/de/zertifizierung');
    expect($('.langs__link').map((a) => a.getAttribute('href'))).toEqual([
      '/de/zertifizierung',
      '/en/zertifizierung',
      '/es/zertifizierung',
    ]);
  });

  it('Footer zeigt Kontaktdaten und Rechtslinks', async () => {
    await open('/en');
    expect($('.footer a[href^="mailto:"]').length).toBe(1);
    expect($('.footer__links a').map((a) => a.getAttribute('href'))).toEqual([
      '/en/impressum',
      '/en/datenschutz',
    ]);
  });

  it('Burger-Menü: aria-expanded umschalten, Escape schliesst und gibt Fokus zurück', async () => {
    await open('/de');
    const toggle = $('.menu-toggle')[0] as HTMLButtonElement;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    harness.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect($('.menu')[0].classList).toContain('menu--open');

    TestBed.inject(DOCUMENT).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    harness.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(TestBed.inject(DOCUMENT).activeElement).toBe(toggle);
  });

  it('unbekannte Sprache/Pfad zeigt die 404-Seite in der Shell', async () => {
    await open('/fr/irgendwas');
    expect($('ap-not-found-page').length).toBe(1);
    expect($('ap-header').length).toBe(1);
  });
});
