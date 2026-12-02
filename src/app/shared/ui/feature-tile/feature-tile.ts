import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { HeadingLevel } from '../heading-level';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

/** Karte mit grossem Gold-Linienicon und fettem Titel (z. B. «Lokale Expertise»). */
@Component({
  selector: 'ap-feature-tile',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ap-icon [name]="icon()" size="xl" />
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
    @if (text(); as t) {
      <p class="text">{{ t }}</p>
    }
  `,
  styles: `
    @use 'surfaces';

    :host {
      @include surfaces.card;
      display: grid;
      justify-items: center;
      align-content: start;
      gap: var(--space-3);
      padding: var(--space-4) var(--space-3);
      text-align: center;
    }
    .title {
      font-size: var(--fs-h3);
    }
    .text {
      color: var(--color-text-muted);
    }
  `,
})
export class FeatureTileComponent {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
  readonly text = input<string>();
  readonly headingLevel = input<HeadingLevel>(3);
}
