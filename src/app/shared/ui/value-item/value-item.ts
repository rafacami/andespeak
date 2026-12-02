import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { HeadingLevel } from '../heading-level';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

/** Wert ohne Karte: Icon, Versal-Titel, Untertitel in Klammern («Maximale Flexibilität (Wunschtermine)»). */
@Component({
  selector: 'ap-value-item',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ap-icon [name]="icon()" size="lg" />
    @switch (headingLevel()) {
      @case (2) {
        <h2 class="title">{{ title() }}</h2>
      }
      @case (4) {
        <h4 class="title">{{ title() }}</h4>
      }
      @default {
        <h3 class="title">{{ title() }}</h3>
      }
    }
    @if (subtitle(); as sub) {
      <p>({{ sub }})</p>
    }
  `,
  styles: `
    @use 'surfaces';

    :host {
      display: grid;
      justify-items: center;
      align-content: start;
      gap: var(--space-2);
      text-align: center;
    }
    .title {
      @include surfaces.caps;
      font-size: var(--fs-h3);
    }
  `,
})
export class ValueItemComponent {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly headingLevel = input<HeadingLevel>(3);
}
