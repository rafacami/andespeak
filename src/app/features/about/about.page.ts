import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type { ImageAsset } from '../../core/models/image-asset';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { PageHeroComponent } from '../../shared/layout/page-hero/page-hero';
import { ButtonComponent } from '../../shared/ui/button/button';
import { FeatureTileComponent } from '../../shared/ui/feature-tile/feature-tile';
import type { IconName } from '../../shared/ui/icon/icons';
import { PhotoGridComponent } from '../../shared/ui/photo-grid/photo-grid';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading';

/** Über uns: Hero, Teamfotos und Text, drei Merkmale, Links zu Zertifizierung und Kontakt. */
@Component({
  selector: 'ap-about-page',
  imports: [
    RouterLink,
    TranslocoPipe,
    LinkPipe,
    PageHeroComponent,
    ButtonComponent,
    FeatureTileComponent,
    PhotoGridComponent,
    SectionHeadingComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.page.html',
  styleUrl: './about.page.scss',
})
export default class AboutPage {
  protected readonly RouteKey = RouteKey;

  /** TODO(content): vier Teamfotos (nur echte Fotos, keine KI-Bilder aus dem Mockup). */
  protected readonly photos: readonly ImageAsset[] = [];

  protected readonly tiles: readonly { key: string; icon: IconName }[] = [
    { key: 'expertise', icon: 'helmet' },
    { key: 'care', icon: 'handshake' },
    { key: 'authentic', icon: 'camera' },
  ];
}
