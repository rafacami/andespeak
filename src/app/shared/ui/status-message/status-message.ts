import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

export type StatusKind = 'loading' | 'empty' | 'error' | 'success';

const ICON: Record<StatusKind, IconName | null> = {
  loading: null,
  empty: 'mountain',
  error: 'alert',
  success: 'check',
};

/**
 * Meldung für Ladezustände und Ergebnisse (laden, leer, Fehler, Erfolg).
 * Fehler werden sofort vorgelesen (`role="alert"`), alles andere höflich (`role="status"`).
 */
@Component({
  selector: 'ap-status-message',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon(); as name) {
      <ap-icon [name]="name" size="lg" />
    } @else {
      <span class="spinner" aria-hidden="true"></span>
    }
    <div class="text"><ng-content /></div>
  `,
  styles: `
    @use 'surfaces';

    :host {
      @include surfaces.card;
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-4);
    }
    :host([data-kind='error']) {
      --icon-color: var(--color-error);
      border-color: var(--color-error);
    }
    .text {
      display: grid;
      gap: var(--space-2);
    }
    .spinner {
      flex: none;
      inline-size: var(--icon-size-lg);
      block-size: var(--icon-size-lg);
      border: 3px solid var(--color-border);
      border-block-start-color: var(--color-accent);
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
    }
    @keyframes spin {
      to {
        rotate: 1turn;
      }
    }
  `,
  host: {
    '[attr.data-kind]': 'kind()',
    '[attr.role]': "kind() === 'error' ? 'alert' : 'status'",
  },
})
export class StatusMessageComponent {
  readonly kind = input.required<StatusKind>();
  protected readonly icon = computed(() => ICON[this.kind()]);
}
