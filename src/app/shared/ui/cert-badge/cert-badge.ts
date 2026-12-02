import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ImageAsset } from '../../../core/models/image-asset';
import type { HeadingLevel } from '../heading-level';
import { IconComponent } from '../icon/icon';
import type { IconName } from '../icon/icons';

/**
 * Zertifizierung: Versal-Titel (z. B. «IFMGA / UIAGM»), Logo oder Icon, Kurzbeschreibung.
 * Echte Verbandslogos nur mit Erlaubnis der Organisation (TODO(content)), bis dahin das Icon.
 */
@Component({
  selector: 'ap-cert-badge',
  imports: [IconComponent, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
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
    <div class="body">
      @if (logo(); as img) {
        <img
          class="logo"
          [ngSrc]="img.src"
          [width]="img.width"
          [height]="img.height"
          [alt]="img.alt"
        />
      } @else {
        <ap-icon [name]="icon()" size="lg" />
      }
      <p class="text">{{ description() }}</p>
    </div>
  `,
  styles: `
    @use 'surfaces';

    :host {
      display: grid;
      align-content: start;
      gap: var(--space-2);
    }
    .title {
      @include surfaces.caps;
      font-size: var(--fs-h3);
    }
    .body {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }
    .logo {
      inline-size: var(--icon-size-xl);
      block-size: var(--icon-size-xl);
      object-fit: contain;
    }
    .text {
      font-size: var(--fs-small);
      line-height: var(--lh-tight);
    }
  `,
})
export class CertBadgeComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly icon = input<IconName>('award');
  readonly logo = input<ImageAsset>();
  readonly headingLevel = input<HeadingLevel>(3);
}
