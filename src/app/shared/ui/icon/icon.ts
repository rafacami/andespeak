import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICONS, type IconName } from './icons';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Linien-Icon als Inline-SVG (SSR-tauglich, kein Sprite-Request).
 * Ohne `label` dekorativ (`aria-hidden`), mit `label` als Bild mit Namen.
 * Farbe: `--icon-color` (Standard Gold), z. B. in Buttons `currentColor`.
 */
@Component({
  selector: 'ap-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
      [attr.role]="label() ? 'img' : null"
      [attr.aria-label]="label() || null"
      [attr.aria-hidden]="label() ? null : 'true'"
    >
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host {
      --_size: var(--icon-size);
      display: inline-block;
      flex: none;
      inline-size: var(--_size);
      block-size: var(--_size);
      color: var(--icon-color, var(--color-accent));
    }
    :host([data-size='sm']) {
      --_size: var(--icon-size-sm);
    }
    :host([data-size='lg']) {
      --_size: var(--icon-size-lg);
    }
    :host([data-size='xl']) {
      --_size: var(--icon-size-xl);
    }
    svg {
      inline-size: 100%;
      block-size: 100%;
      stroke-width: var(--icon-stroke);
    }
  `,
  host: { '[attr.data-size]': 'size()' },
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input<IconSize>('md');
  /** Zugänglicher Name, nur wenn das Icon allein Bedeutung trägt. */
  readonly label = input<string>();

  protected readonly paths = computed<readonly string[]>(() => ICONS[this.name()]);
}
