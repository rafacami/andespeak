import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { Subject } from 'rxjs';
import { CONTACT_REPOSITORY, type ContactRepository } from '../../core/api/contact.repository';
import type { ContactRequest, ContactResult } from '../../core/models/contact-request';
import { provideAppForTesting } from '../../testing';

describe('ContactPage (Formular)', () => {
  let harness: RouterTestingHarness;
  let el: HTMLElement;
  let response: Subject<ContactResult>;
  let submitted: ContactRequest[];

  const $ = <T extends HTMLElement = HTMLElement>(sel: string): T => el.querySelector<T>(sel) as T;
  const settle = async (): Promise<void> => {
    await harness.fixture.whenStable();
    harness.detectChanges();
  };
  const type = (sel: string, value: string): void => {
    const input = $<HTMLInputElement>(sel);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  const submitForm = async (): Promise<void> => {
    $<HTMLFormElement>('form').dispatchEvent(new Event('submit'));
    await settle();
  };
  const fillValid = (): void => {
    type('[formcontrolname=firstName]', 'Anna');
    type('[formcontrolname=lastName]', 'Muster');
    type('[formcontrolname=email]', 'anna@example.ch');
    type('[formcontrolname=message]', 'Wir möchten auf den Cotopaxi.');
    $<HTMLInputElement>('[formcontrolname=privacy]').click();
  };

  async function open(url = '/de/kontakt'): Promise<void> {
    response = new Subject<ContactResult>();
    submitted = [];
    const fake: ContactRepository = {
      submit: (req) => {
        submitted.push(req);
        return response;
      },
    };
    TestBed.configureTestingModule({
      providers: [provideAppForTesting(), { provide: CONTACT_REPOSITORY, useValue: fake }],
    });
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    await settle();
    el = harness.fixture.nativeElement as HTMLElement;
  }

  it('leeres Absenden: übersetzte Pflichtfeld-Meldungen, nichts gesendet, Fokus aufs erste Feld', async () => {
    await open();
    await submitForm();
    const errors = Array.from(el.querySelectorAll('.field__error')).map((e) =>
      e.textContent?.trim(),
    );
    expect(errors).toEqual([
      'Bitte füllen Sie dieses Feld aus.',
      'Bitte füllen Sie dieses Feld aus.',
      'Bitte füllen Sie dieses Feld aus.',
      'Bitte füllen Sie dieses Feld aus.',
      'Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.',
    ]);
    expect(submitted).toEqual([]);
    expect(document.activeElement).toBe($('[formcontrolname=firstName]'));
  });

  it('gültige Anfrage: Button beim Senden deaktiviert, danach Erfolgsmeldung', async () => {
    await open();
    fillValid();
    await submitForm();

    expect(submitted).toEqual([
      {
        firstName: 'Anna',
        lastName: 'Muster',
        email: 'anna@example.ch',
        message: 'Wir möchten auf den Cotopaxi.',
        interest: null,
        privacyAccepted: true,
        lang: 'de',
      },
    ]);
    const button = $<HTMLButtonElement>('button[type=submit]');
    expect(button.disabled).toBe(true);
    expect(button.textContent?.trim()).toBe('Wird gesendet …');

    response.next({ ok: true });
    await settle();
    expect($('form')).toBeNull();
    expect($('#contact-status').getAttribute('role')).toBe('status');
    expect($('#contact-status').textContent).toContain('Vielen Dank!');
  });

  it('Fehler beim Senden: Meldung als Alert, Eingaben bleiben erhalten', async () => {
    await open();
    fillValid();
    await submitForm();
    response.next({ ok: false, reason: 'network' });
    await settle();
    expect($('#contact-status').getAttribute('role')).toBe('alert');
    expect($<HTMLInputElement>('[formcontrolname=firstName]').value).toBe('Anna');
    expect($<HTMLButtonElement>('button[type=submit]').disabled).toBe(false);
  });

  it('Honeypot ausgefüllt: Erfolg vorspielen, nichts senden', async () => {
    await open();
    type('#contact-website', 'https://spam.example');
    await submitForm();
    expect(submitted).toEqual([]);
    expect($('#contact-status').textContent).toContain('Vielen Dank!');
  });

  it('?expedition= wählt die Expedition vor; Auswahl aus dem Repository plus «Individuell»', async () => {
    await open('/de/kontakt?expedition=chimborazo-classic');
    const select = $<HTMLSelectElement>('[formcontrolname=interest]');
    expect(select.value).toBe('chimborazo-classic');
    expect(Array.from(select.options).map((o) => o.value)).toEqual([
      '',
      'cotopaxi-classic',
      'chimborazo-classic',
      'cotopaxi-chimborazo-combo',
      'individual',
    ]);
  });

  it('Kontaktkarten aus site.config mit übersetztem Land', async () => {
    await open('/es/kontakt');
    expect($('a[href^="mailto:"]').textContent?.trim()).toBe('info@andespeak-expeditions.com');
    expect($('a[href^="https://wa.me/"]').getAttribute('target')).toBe('_blank');
    expect($('address').textContent).toContain('Suiza');
  });
});
