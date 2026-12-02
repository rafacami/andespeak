import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { IconComponent } from '../icon/icon';
import { FieldControlDirective } from './field-control.directive';

/**
 * Formularfeld: sichtbares Label, Eingabe im Marine-Stil, übersetzte Fehlermeldung.
 *
 * ```html
 * <ap-form-field [label]="'contact.form.email' | transloco">
 *   <input apFieldControl type="email" formControlName="email" autocomplete="email" />
 * </ap-form-field>
 * ```
 * Ohne Kapselung, weil die Eingabe projiziert wird; alle Selektoren liegen unter `ap-form-field`.
 */
@Component({
  selector: 'ap-form-field',
  imports: [TranslocoPipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  /** Label nur für Screenreader (wenn der Kontext es sichtbar klar macht). */
  readonly hideLabel = input(false);

  protected readonly control = contentChild.required(FieldControlDirective);
}
