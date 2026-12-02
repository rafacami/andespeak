import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ImageAsset } from '../../../core/models/image-asset';

/** 2×2-Fotoraster (auch mobil), Bilder einheitlich zugeschnitten und lazy geladen. */
@Component({
  selector: 'ap-photo-grid',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul role="list" class="grid">
      @for (img of images(); track img.src) {
        <li>
          <img
            [ngSrc]="img.src"
            [ngSrcset]="img.srcset ?? ''"
            [width]="img.width"
            [height]="img.height"
            [alt]="img.alt"
            sizes="(min-width: 768px) 25vw, 50vw"
          />
        </li>
      }
    </ul>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-2);
    }
    img {
      inline-size: 100%;
      block-size: auto;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: var(--radius-md);
    }
  `,
})
export class PhotoGridComponent {
  readonly images = input.required<readonly ImageAsset[]>();
}
