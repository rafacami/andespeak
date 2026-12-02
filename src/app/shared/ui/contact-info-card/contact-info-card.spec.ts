import { Component } from '@angular/core';
import { renderWithI18n } from '../testing';
import { ContactInfoCardComponent } from './contact-info-card';

@Component({
  imports: [ContactInfoCardComponent],
  template: `
    <ap-contact-info-card
      class="wa"
      [icons]="['phone', 'whatsapp']"
      title="WhatsApp/Tel"
      href="https://wa.me/41000000000"
      [external]="true"
      >+41 00</ap-contact-info-card
    >
    <ap-contact-info-card class="addr" [icons]="['building']" title="Adresse"
      >Bahnhofstrasse 1</ap-contact-info-card
    >
  `,
})
class HostComponent {}

describe('ContactInfoCardComponent', () => {
  it('macht den Wert zum Link und öffnet externe Links sicher', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const card = el.querySelector('.wa');
    const link = card?.querySelector('a');
    expect(card?.querySelectorAll('ap-icon').length).toBe(2);
    expect(card?.querySelector('h3')?.textContent).toBe('WhatsApp/Tel');
    expect(link?.textContent).toBe('+41 00');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener');
  });

  it('ohne href nur Text', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const card = el.querySelector('.addr');
    expect(card?.querySelector('a')).toBeNull();
    expect(card?.querySelector('.value')?.textContent).toBe('Bahnhofstrasse 1');
  });
});
