import { ChangeDetectionStrategy, Component, contentChild, ViewEncapsulation } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { FieldControlDirective } from '../form-field/field-control.directive';
import { IconComponent } from '../icon/icon';

/**
 * Checkbox mit Label rechts (Label darf Links enthalten) und übersetzter Fehlermeldung.
 *
 * ```html
 * <ap-checkbox-field>
 *   <input apFieldControl type="checkbox" formControlName="privacy" />
 *   Ich habe die <a …>Datenschutzerklärung</a> gelesen.
 * </ap-checkbox-field>
 * ```
 */
@Component({
  selector: 'ap-checkbox-field',
  imports: [TranslocoPipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="checkbox">
      <ng-content select="input" />
      <label class="checkbox__label" [for]="control().id"><ng-content /></label>
    </div>
    <div aria-live="polite">
      @if (control().error(); as error) {
        <p class="field__error" [id]="control().errorId">
          <ap-icon name="alert" size="sm" />
          {{ error.key | transloco: error.params }}
        </p>
      }
    </div>
  `,
  styles: `
    ap-checkbox-field {
      display: grid;
      gap: var(--space-1);
    }
    ap-checkbox-field .checkbox {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
    }
    ap-checkbox-field input[type='checkbox'] {
      flex: none;
      inline-size: 1.5rem;
      block-size: 1.5rem;
      margin-block-start: 0.1rem;
      accent-color: var(--color-primary);
      cursor: pointer;
    }
    ap-checkbox-field input[aria-invalid='true'] {
      outline: var(--border-width) solid var(--color-error);
      outline-offset: var(--focus-offset);
    }
    ap-checkbox-field .checkbox__label {
      cursor: pointer;
    }
    ap-checkbox-field .field__error {
      --icon-color: currentColor;
      display: flex;
      align-items: center;
      gap: var(--space-1);
      font-size: var(--fs-small);
      color: var(--color-error);
    }
  `,
})
export class CheckboxFieldComponent {
  protected readonly control = contentChild.required(FieldControlDirective);
}
