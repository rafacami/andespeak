import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CONTACT_REPOSITORY } from '../../api/contact.repository';
import type { ContactRequest } from '../../models/contact-request';
import { toContactRequestDto, toContactResult } from '../contact.mapper';
import { provideData } from '../provide-data';
import { MOCK_DELAY_MS } from './mock-delay';

const REQUEST: ContactRequest = {
  firstName: ' Anna ',
  lastName: 'Muster',
  email: 'anna@example.ch ',
  phone: '  ',
  message: 'Ich interessiere mich für den Cotopaxi.',
  interest: 'cotopaxi-classic',
  privacyAccepted: true,
  lang: 'de',
};

describe('MockContactRepository', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideData(true), { provide: MOCK_DELAY_MS, useValue: 0 }],
    });
    vi.spyOn(console, 'info').mockImplementation(() => undefined);
  });

  it('meldet Erfolg mit Referenz', async () => {
    const result = await firstValueFrom(TestBed.inject(CONTACT_REPOSITORY).submit(REQUEST));
    expect(result.ok).toBe(true);
    expect(result.ok && result.reference).toMatch(/^mock-/);
  });
});

describe('contact.mapper', () => {
  it('trimmt Texte und macht aus leerem Telefon null', () => {
    expect(toContactRequestDto(REQUEST)).toEqual({
      firstName: 'Anna',
      lastName: 'Muster',
      email: 'anna@example.ch',
      phone: null,
      message: 'Ich interessiere mich für den Cotopaxi.',
      expedition: 'cotopaxi-classic',
      consent: true,
      language: 'de',
    });
  });

  it('übersetzt die Antwort in ein Ergebnis', () => {
    expect(toContactResult({ status: 'received', id: '42' })).toEqual({
      ok: true,
      reference: '42',
    });
    expect(toContactResult({ status: 'rejected' })).toEqual({ ok: false, reason: 'rejected' });
  });
});

describe('provideData', () => {
  it('bricht ohne Http-Repositories mit klarer Meldung ab', () => {
    expect(() => provideData(false)).toThrow(/Http-Repositories fehlen/);
  });
});
