import {
  type AfterContentInit,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { NgControl } from '@angular/forms';

/** Fehlerschlüssel mit eigener Meldung in `validation.*`, alle anderen fallen auf `validation.invalid`. */
const KNOWN_ERRORS = new Set(['required', 'email', 'minlength', 'maxlength', 'pattern']);

export interface FieldError {
  /** i18n-Schlüssel, z. B. `validation.required` */
  readonly key: string;
  /** Parameter für die Übersetzung, z. B. `{ requiredLength: 2000 }` */
  readonly params: Readonly<Record<string, unknown>>;
}

let nextId = 0;

/**
 * Markiert das Eingabeelement in einem `ap-form-field`: vergibt die ID, setzt `aria-invalid`
 * und `aria-describedby` und liefert die anzuzeigende Fehlermeldung.
 * Fehler erscheinen erst nach Blur (touched). Beim Absenden `form.markAllAsTouched()` aufrufen.
 */
@Directive({
  selector: 'input[apFieldControl], textarea[apFieldControl], select[apFieldControl]',
  host: {
    class: 'field__input',
    '[id]': 'id',
    '[attr.aria-invalid]': 'error() ? "true" : null',
    '[attr.aria-describedby]': 'error() ? errorId : null',
  },
})
export class FieldControlDirective implements AfterContentInit {
  readonly id = `ap-field-${nextId++}`;
  readonly errorId = `${this.id}-error`;
  readonly isSelect =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'SELECT';

  /**
   * Eigene i18n-Schlüssel je Fehler, z. B. für die Datenschutz-Checkbox:
   * `[apFieldMessages]="{ required: 'contact.form.privacyRequired' }"`
   */
  readonly apFieldMessages = input<Readonly<Record<string, string>>>({});

  private readonly ngControl = inject(NgControl, { self: true });
  private readonly destroyRef = inject(DestroyRef);
  /** Zählt Änderungen am Control (Wert, Status, touched), damit `error` neu berechnet wird. */
  private readonly version = signal(0);

  readonly error = computed<FieldError | null>(() => {
    this.version();
    const control = this.ngControl.control;
    if (!control?.touched || !control.errors) {
      return null;
    }
    const [name, value] = Object.entries(control.errors)[0];
    return {
      key:
        this.apFieldMessages()[name] ?? `validation.${KNOWN_ERRORS.has(name) ? name : 'invalid'}`,
      params: typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {},
    };
  });

  // Erst hier ist das Control von formControlName/formControl verbunden.
  ngAfterContentInit(): void {
    const control = this.ngControl.control;
    if (!control) {
      return;
    }
    const sub = control.events.subscribe(() => this.version.update((v) => v + 1));
    this.destroyRef.onDestroy(() => sub.unsubscribe());
    this.version.update((v) => v + 1);
  }
}
