import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { HeadingLevel } from '../heading-level';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

/**
 * Kontaktkarte: Icon(s) links, Titel, Wert. Mit `href` (mailto:, tel:, https://wa.me/…) ist die
 * ganze Karte klickbar, der projizierte Wert ist der Linktext. Werte kommen aus `site.config.ts`.
 */
@Component({
  selector: 'ap-contact-info-card',
  imports: [IconComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="icons">
      @for (name of icons(); track name) {
        <ap-icon [name]="name" size="lg" />
      }
    </span>
    <div class="content">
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
      <!-- Inhalt nur einmal projizieren, dann je nach href als Link oder Text ausgeben -->
      <ng-template #value><ng-content /></ng-template>
      @if (href(); as link) {
        <a
          class="value link"
          [href]="link"
          [attr.target]="external() ? '_blank' : null"
          [attr.rel]="external() ? 'noopener' : null"
          ><ng-container [ngTemplateOutlet]="value"
        /></a>
      } @else {
        <div class="value"><ng-container [ngTemplateOutlet]="value" /></div>
      }
    </div>
  `,
  styleUrl: './contact-info-card.scss',
})
export class ContactInfoCardComponent {
  /** Ein oder zwei Icons, z. B. `['phone', 'whatsapp']` */
  readonly icons = input.required<readonly IconName[]>();
  readonly title = input.required<string>();
  readonly href = input<string>();
  /** In neuem Tab öffnen (z. B. WhatsApp-Web). */
  readonly external = input(false);
  readonly headingLevel = input<HeadingLevel>(3);
}
