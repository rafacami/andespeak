import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { EXPEDITION_REPOSITORY } from '../../core/api/expedition.repository';
import { loadForLang } from '../../core/data/load-state';
import { LanguageService } from '../../core/i18n/language.service';
import { INDIVIDUAL_INTEREST } from '../../core/models/contact-request';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { SeoService } from '../../core/seo/seo.service';
import { touristTripSchema } from '../../core/seo/structured-data';
import { SITE_CONFIG } from '../../site.config';
import { ButtonComponent } from '../../shared/ui/button/button';
import { CardComponent } from '../../shared/ui/card/card';
import { ExpeditionCardComponent } from '../../shared/ui/expedition-card/expedition-card';
import { StatusMessageComponent } from '../../shared/ui/status-message/status-message';

/** Alle Expeditionen aus dem Repository, Hinweis auf individuelle Anfragen, JSON-LD `TouristTrip`. */
@Component({
  selector: 'ap-expeditions-page',
  imports: [
    RouterLink,
    TranslocoPipe,
    LinkPipe,
    ButtonComponent,
    CardComponent,
    ExpeditionCardComponent,
    StatusMessageComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expeditions.page.html',
  styleUrl: './expeditions.page.scss',
})
export default class ExpeditionsPage {
  protected readonly RouteKey = RouteKey;
  protected readonly individual = { expedition: INDIVIDUAL_INTEREST };

  private readonly repo = inject(EXPEDITION_REPOSITORY);
  private readonly language = inject(LanguageService);
  private readonly seo = inject(SeoService);
  protected readonly expeditions = loadForLang((lang) => this.repo.list(lang));

  constructor() {
    // Strukturierte Daten nur für Expeditionen, die auch sichtbar auf der Seite stehen
    effect(() => {
      const state = this.expeditions();
      const lang = this.language.lang();
      const pageUrl = this.seo.pageUrl(lang, RouteKey.Expeditions);
      this.seo.setPageStructuredData(
        state.status === 'data' && state.value.length
          ? state.value.map((x) => touristTripSchema(SITE_CONFIG, lang, x, pageUrl))
          : null,
      );
    });
    inject(DestroyRef).onDestroy(() => this.seo.setPageStructuredData(null));
  }
}
