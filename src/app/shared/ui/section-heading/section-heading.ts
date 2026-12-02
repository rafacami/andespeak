import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Zentrierte H2 eines Seitenabschnitts, optional mit Einleitung.
 * Mit `headingId` kann die Section darauf verweisen: `<section aria-labelledby="…">`.
 */
@Component({
  selector: 'ap-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 [id]="headingId() || null"><ng-content /></h2>
    @if (intro(); as text) {
      <p class="intro">{{ text }}</p>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: var(--space-2);
      justify-items: center;
      margin-block-end: var(--space-5);
      text-align: center;
    }
    .intro {
      max-inline-size: var(--measure);
      color: var(--color-text-muted);
    }
  `,
})
export class SectionHeadingComponent {
  readonly headingId = input<string>();
  readonly intro = input<string>();
}
