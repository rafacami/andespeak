import { Component, signal } from '@angular/core';
import { formatUnit } from '../../../core/i18n/unit.pipe';
import type { Expedition } from '../../../core/models/expedition';
import { renderWithI18n } from '../testing';
import { ExpeditionCardComponent } from './expedition-card';

const COTOPAXI: Expedition = {
  slug: 'cotopaxi-classic',
  name: 'Cotopaxi Classic',
  summary: 'Private Gipfelexpedition auf den Cotopaxi.',
  altitudeM: 5897,
  durationDays: 7,
  highlights: ['Gipfelsturm', 'Stufen-Akklimatisierung'],
  factsheet: { url: '/factsheets/cotopaxi.pdf', lang: 'de' },
};

@Component({
  imports: [ExpeditionCardComponent],
  template: `<ap-expedition-card [expedition]="expedition()" [headingLevel]="3" />`,
})
class HostComponent {
  readonly expedition = signal<Expedition>(COTOPAXI);
}

describe('ExpeditionCardComponent', () => {
  it('zeigt Titel, lokalisierte Höhe/Dauer und Highlights', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent?.trim()).toBe('Cotopaxi Classic');
    const meta = el.querySelector('.xc__meta')?.textContent?.replace(/\s+/g, ' ') ?? '';
    expect(meta).toContain(formatUnit(5897, 'meter', 'de-CH'));
    expect(meta).toContain('7 Tage');
    expect(
      Array.from(el.querySelectorAll('.xc__highlights li')).map((li) => li.textContent),
    ).toEqual(COTOPAXI.highlights);
    const list = el.querySelector('.xc__highlights');
    expect(el.querySelector(`#${list?.getAttribute('aria-labelledby')}`)?.textContent).toBe(
      'Highlights',
    );
  });

  it('Factsheet-Link: Download mit eindeutigem Linktext', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const link = el.querySelector<HTMLAnchorElement>('a[apButton]');
    expect(link?.getAttribute('href')).toBe('/factsheets/cotopaxi.pdf');
    expect(link?.hasAttribute('download')).toBe(true);
    expect(link?.getAttribute('hreflang')).toBe('de');
    expect(link?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'PDF-Factsheet Cotopaxi Classic (PDF)',
    );
  });

  it('Factsheet in anderer Sprache: Button nennt die Sprache', async () => {
    const fixture = await renderWithI18n(HostComponent);
    fixture.componentInstance.expedition.set({
      ...COTOPAXI,
      factsheet: { url: '/factsheets/cotopaxi-en.pdf', lang: 'en' },
    });
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[apButton]');
    expect(link?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'PDF-Factsheet (Englisch) Cotopaxi Classic (PDF)',
    );
  });

  it('ohne Bild und Factsheet: Platzhalter, kein Button', async () => {
    const fixture = await renderWithI18n(HostComponent);
    fixture.componentInstance.expedition.set({ ...COTOPAXI, factsheet: undefined });
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.xc__img--placeholder')).not.toBeNull();
    expect(el.querySelector('a[apButton]')).toBeNull();
  });
});

describe('formatUnit', () => {
  it('formatiert je Sprache mit Tausendertrennzeichen und Pluralform', () => {
    expect(formatUnit(5897, 'meter', 'de-CH')).toMatch(/^5.897 m$/);
    expect(formatUnit(5897, 'meter', 'de-CH')).not.toContain('.');
    expect(formatUnit(5897, 'meter', 'en-GB')).toBe('5,897 m');
    expect(formatUnit(1, 'day', 'de-CH')).toBe('1 Tag');
    expect(formatUnit(6, 'day', 'es-EC')).toBe('6 días');
  });
});
