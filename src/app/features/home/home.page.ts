import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { EXPEDITION_REPOSITORY } from '../../core/api/expedition.repository';
import { loadForLang } from '../../core/data/load-state';
import type { AppRouteData } from '../../core/routing/app-route-data';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { HOME_HERO_IMAGE } from './home-hero-image';
import { ButtonComponent } from '../../shared/ui/button/button';
import { ExpeditionCardComponent } from '../../shared/ui/expedition-card/expedition-card';
import type { IconName } from '../../shared/ui/icon/icons';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading';
import { StatusMessageComponent } from '../../shared/ui/status-message/status-message';
import { ValueItemComponent } from '../../shared/ui/value-item/value-item';

/** Startseite: Hero mit Bergfoto, Expeditionen (überlappen den Hero), Werte. Hero-Texte aus den Routendaten. */
@Component({
  selector: 'ap-home-page',
  imports: [
    RouterLink,
    TranslocoPipe,
    LinkPipe,
    ButtonComponent,
    ExpeditionCardComponent,
    SectionHeadingComponent,
    StatusMessageComponent,
    ValueItemComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export default class HomePage {
  protected readonly RouteKey = RouteKey;
  protected readonly heroImage = HOME_HERO_IMAGE;
  protected readonly hero = (inject(ActivatedRoute).snapshot.data as Partial<AppRouteData>).hero;

  private readonly repo = inject(EXPEDITION_REPOSITORY);
  protected readonly expeditions = loadForLang((lang) => this.repo.list(lang));

  protected readonly values: readonly { key: string; icon: IconName }[] = [
    { key: 'flexibility', icon: 'clock' },
    { key: 'expertise', icon: 'pin' },
    { key: 'care', icon: 'hand-heart' },
  ];
}
