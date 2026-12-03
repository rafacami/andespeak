import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../../core/i18n/language.service';
import { UnitPipe } from '../../../core/i18n/unit.pipe';
import type { Expedition } from '../../../core/models/expedition';
import { LinkPipe } from '../../../core/routing/link.pipe';
import { RouteKey } from '../../../core/routing/route-key';
import { ButtonComponent } from '../button/button';
import type { HeadingLevel } from '../heading-level';
import { IconComponent } from '../icon/icon';

/**
 * Expedition als Karte: Bild, Titel, Höhe · Dauer, Highlights, Factsheet-Button und Link zur
 * Anfrage (Kontaktseite mit vorausgewählter Expedition).
 * Layout per Container Query: schmal Bild oben, ab `sm` Kartenbreite Bild links.
 */
@Component({
  selector: 'ap-expedition-card',
  imports: [RouterLink, TranslocoPipe, UnitPipe, LinkPipe, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expedition-card.html',
  styleUrl: './expedition-card.scss',
})
export class ExpeditionCardComponent {
  readonly expedition = input.required<Expedition>();
  readonly headingLevel = input<HeadingLevel>(2);
  /** Bild sofort laden (nur für die erste Karte im sichtbaren Bereich). */
  readonly priority = input(false);

  protected readonly RouteKey = RouteKey;
  /** Seitensprache: weicht das Factsheet ab, nennt der Button dessen Sprache. */
  protected readonly lang = inject(LanguageService).lang;
  /**
   * Gestapelt: Bildschirmbreite minus Seitenrand und Kartenpolster (ca. 4rem), ab md Bild links
   * (ca. 2/5 der Karte). Genauer als `100vw`, spart mobil eine Bildgrösse.
   */
  protected readonly sizes = '(min-width: 768px) 400px, calc(100vw - 4rem)';
  protected readonly highlightsId = computed(() => `xc-${this.expedition().slug}-highlights`);
}
