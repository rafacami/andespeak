import { Component } from '@angular/core';
import { type ComponentFixture } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { renderWithI18n } from '../testing';
import { FieldControlDirective } from './field-control.directive';
import { FormFieldComponent } from './form-field';

@Component({
  imports: [ReactiveFormsModule, FormFieldComponent, FieldControlDirective],
  template: `
    <form [formGroup]="form">
      <ap-form-field label="E-Mail">
        <input apFieldControl type="email" formControlName="email" />
      </ap-form-field>
      <ap-form-field label="Nachricht">
        <textarea apFieldControl formControlName="message"></textarea>
      </ap-form-field>
      <ap-form-field label="Expedition">
        <select apFieldControl formControlName="trip">
          <option value="">–</option>
        </select>
      </ap-form-field>
    </form>
  `,
})
class HostComponent {
  readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(5)] }),
    trip: new FormControl('', { nonNullable: true }),
  });
}

describe('FormField + apFieldControl', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;
  const fields = (): HTMLElement[] => Array.from(el.querySelectorAll('ap-form-field'));
  const settle = async (): Promise<void> => {
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    fixture = await renderWithI18n(HostComponent);
    el = fixture.nativeElement as HTMLElement;
  });

  it('verbindet Label und Eingabe über eindeutige IDs', () => {
    const ids = fields().map((f) => {
      const input = f.querySelector('.field__input');
      expect(f.querySelector('label')?.getAttribute('for')).toBe(input?.id);
      return input?.id;
    });
    expect(new Set(ids).size).toBe(3);
  });

  it('zeigt Fehler erst nach Blur (touched)', async () => {
    const input = fields()[0].querySelector('input') as HTMLInputElement;
    expect(fields()[0].querySelector('.field__error')).toBeNull();
    expect(input.hasAttribute('aria-invalid')).toBe(false);

    input.dispatchEvent(new Event('blur'));
    await settle();

    const error = fields()[0].querySelector('.field__error');
    expect(error?.textContent?.trim()).toBe('Bitte füllen Sie dieses Feld aus.');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(error?.id);
  });

  it('wechselt die Meldung mit dem Wert und verschwindet, wenn gültig', async () => {
    const form = fixture.componentInstance.form;
    form.controls.email.markAsTouched();
    form.controls.email.setValue('kein-mail');
    await settle();
    expect(fields()[0].querySelector('.field__error')?.textContent).toContain(
      'gültige E-Mail-Adresse',
    );

    form.controls.email.setValue('a@b.ch');
    await settle();
    expect(fields()[0].querySelector('.field__error')).toBeNull();
  });

  it('übersetzt Fehler mit Parametern nach markAllAsTouched (Submit)', async () => {
    const form = fixture.componentInstance.form;
    form.controls.message.setValue('zu lang');
    form.markAllAsTouched();
    await settle();
    expect(fields()[1].querySelector('.field__error')?.textContent?.trim()).toBe(
      'Bitte geben Sie höchstens 5 Zeichen ein.',
    );
  });

  it('zeigt bei Select einen Pfeil', () => {
    expect(fields()[2].querySelector('.field__chevron')).not.toBeNull();
    expect(fields()[0].querySelector('.field__chevron')).toBeNull();
  });
});
