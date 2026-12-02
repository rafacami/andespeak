import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

export type ButtonVariant = 'primary' | 'accent';

/**
 * Button oder Link im Button-Stil – das native Element bleibt erhalten (Semantik, routerLink, href).
 * `<a apButton [routerLink]="…">`, `<button apButton type="submit" variant="accent">`,
 * `<a apButton icon="download" [href]="pdf">`.
 * - primary: Marineblau mit weisser Schrift
 * - accent: Marineblau mit Goldschrift in Versalien (Absenden im Kontaktformular)
 */
@Component({
  // Attribut-Selektor bewusst: <a>/<button> bleiben native Elemente (Tastatur, Semantik, routerLink).
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'a[apButton], button[apButton]',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon(); as name) {
      <ap-icon [name]="name" size="sm" />
    }
    <span><ng-content /></span>
  `,
  styleUrl: './button.scss',
  host: {
    class: 'btn',
    '[class.btn--accent]': "variant() === 'accent'",
    '[class.btn--block]': 'block()',
  },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  /** Icon links vom Text, z. B. `download` für das PDF-Factsheet. */
  readonly icon = input<IconName>();
  /** Volle Breite (z. B. mobil oder im Formular). */
  readonly block = input(false);
}
