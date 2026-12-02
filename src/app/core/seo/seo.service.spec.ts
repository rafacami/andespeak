import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PAGES, routes } from '../../app.routes';
import { SITE_CONFIG } from '../../site.config';
import { provideI18n } from '../i18n/provide-i18n';
import { PAGE_ROUTES } from '../routing/app-route-data';
import { provideSeo } from './provide-seo';
import { organizationSchema, serializeJsonLd, touristTripSchema } from './structured-data';

const BASE = SITE_CONFIG.baseUrl;

describe('SeoService (über die Router-TitleStrategy)', () => {
  let harness: RouterTestingHarness;
  let head: HTMLHeadElement;

  const attr = (sel: string, name: string): string | null =>
    head.querySelector(sel)?.getAttribute(name) ?? null;
  const meta = (key: string): string | null =>
    attr(`meta[name="${key}"], meta[property="${key}"]`, 'content');
  const alternates = (): Record<string, string | null> =>
    Object.fromEntries(
      Array.from(head.querySelectorAll('link[rel="alternate"][hreflang]')).map((l) => [
        l.getAttribute('hreflang'),
        l.getAttribute('href'),
      ]),
    );
  const jsonLd = (): Record<string, unknown>[] =>
    Array.from(head.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent ?? '') as Record<string, unknown>,
    );

  async function open(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes),
        provideI18n(),
        provideSeo(),
        { provide: PAGE_ROUTES, useValue: PAGES },
      ],
    });
    head = TestBed.inject(DOCUMENT).head;
    harness = await RouterTestingHarness.create();
  });

  it('setzt Title, Description, Canonical und hreflang inkl. x-default', async () => {
    await open('/de/kontakt');
    const doc = TestBed.inject(DOCUMENT);
    expect(doc.title).toBe('Kontakt & Anfrage für Ihre Expedition – Andespeak');
    expect(meta('description')).toMatch(/^Anfrage für Ihre Expedition in Ecuador/);
    expect(meta('robots')).toBeNull();
    expect(attr('link[rel="canonical"]', 'href')).toBe(`${BASE}/de/kontakt`);
    expect(alternates()).toEqual({
      de: `${BASE}/de/kontakt`,
      en: `${BASE}/en/kontakt`,
      es: `${BASE}/es/kontakt`,
      'x-default': `${BASE}/de/kontakt`,
    });
  });

  it('setzt Open Graph und Twitter-Card mit absoluter Bild-URL und Locale', async () => {
    await open('/es/expeditionen');
    expect(meta('og:title')).toBe(TestBed.inject(DOCUMENT).title);
    expect(meta('og:description')).toBe(meta('description'));
    expect(meta('og:url')).toBe(`${BASE}/es/expeditionen`);
    expect(meta('og:image')).toBe(`${BASE}${SITE_CONFIG.defaultShareImage}`);
    expect(meta('og:locale')).toBe('es_EC');
    const others = Array.from(head.querySelectorAll('meta[property="og:locale:alternate"]')).map(
      (m) => m.getAttribute('content'),
    );
    expect(others).toEqual(['de_CH', 'en_GB']);
    expect(meta('twitter:card')).toBe('summary_large_image');
  });

  it('aktualisiert beim Sprach- und Seitenwechsel, ohne Tags zu duplizieren', async () => {
    await open('/de/expeditionen');
    await open('/en/ueber-uns');
    expect(TestBed.inject(DOCUMENT).title).toMatch(/^About Us/);
    expect(head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(attr('link[rel="canonical"]', 'href')).toBe(`${BASE}/en/ueber-uns`);
    expect(head.querySelectorAll('link[rel="alternate"]')).toHaveLength(4);
    expect(head.querySelectorAll('meta[property="og:locale:alternate"]')).toHaveLength(2);
    expect(head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });

  it('Startseite: JSON-LD der Organisation, nur dort', async () => {
    await open('/de');
    expect(attr('link[rel="canonical"]', 'href')).toBe(`${BASE}/de`);
    expect(jsonLd()).toEqual([organizationSchema(SITE_CONFIG, 'de')]);
    await open('/de/kontakt');
    expect(jsonLd()).toEqual([]);
  });

  it('404: noindex, kein Canonical, keine hreflang-Links', async () => {
    await open('/de/gibt-es-nicht');
    expect(meta('robots')).toBe('noindex, follow');
    expect(head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(alternates()).toEqual({});
    await open('/de');
    expect(meta('robots')).toBeNull();
  });
});

describe('structured-data', () => {
  it('Organisation enthält nur Angaben aus site.config', () => {
    const org = organizationSchema(SITE_CONFIG, 'en');
    expect(org).toMatchObject({
      '@type': 'TravelAgency',
      name: SITE_CONFIG.companyName,
      url: `${BASE}/en`,
      email: SITE_CONFIG.contact.email,
      availableLanguage: ['de', 'en', 'es'],
    });
    expect(org).not.toHaveProperty('aggregateRating');
  });

  it('TouristTrip: Name, Beschreibung, Anker-URL, Anbieter-Verweis, keine Preise/Bewertungen', () => {
    const url = `${BASE}/de/expeditionen`;
    const trip = touristTripSchema(
      SITE_CONFIG,
      'de',
      {
        slug: 'cotopaxi-classic',
        name: 'Cotopaxi Classic',
        summary: 'Private Gipfelexpedition.',
        altitudeM: 5897,
        durationDays: 7,
        highlights: [],
        image: { src: '/images/cotopaxi.webp', width: 800, height: 800, alt: '' },
      },
      url,
    );
    expect(trip).toEqual({
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      '@id': `${url}#cotopaxi-classic`,
      name: 'Cotopaxi Classic',
      description: 'Private Gipfelexpedition.',
      url: `${url}#cotopaxi-classic`,
      inLanguage: 'de',
      image: `${BASE}/images/cotopaxi.webp`,
      provider: { '@id': `${BASE}/#organization` },
    });
  });

  it('maskiert < im JSON-LD, damit </script> den Block nicht beendet', () => {
    expect(serializeJsonLd({ name: '</script><b>' })).toBe('{"name":"\\u003c/script>\\u003cb>"}');
  });
});
