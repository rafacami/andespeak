import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { RegionNamePipe } from '../../../core/i18n/region-name.pipe';
import { SITE_CONFIG } from '../../../site.config';

/**
 * Impressum aus `site.config.ts`.
 * TODO(content): verantwortliche Person, Rechtsform, UID-Nummer und ggf. Handelsregister ergänzen.
 */
@Component({
  selector: 'ap-imprint-page',
  imports: [TranslocoPipe, RegionNamePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container section legal">
      <h1>{{ 'imprint.heading' | transloco }}</h1>

      <section class="legal__block" aria-labelledby="imprint-provider">
        <h2 id="imprint-provider">{{ 'imprint.provider' | transloco }}</h2>
        <address>
          {{ site.companyName }}<br />
          {{ site.contact.address.street }}<br />
          {{ site.contact.address.postalCode }} {{ site.contact.address.city }}<br />
          {{ site.contact.address.countryCode | apRegion }}
        </address>
      </section>

      <section class="legal__block" aria-labelledby="imprint-contact">
        <h2 id="imprint-contact">{{ 'imprint.contact' | transloco }}</h2>
        <p>
          {{ 'footer.email' | transloco }}:
          <a [href]="'mailto:' + site.contact.email">{{ site.contact.email }}</a><br />
          {{ 'footer.phone' | transloco }}:
          <a [href]="'tel:' + site.contact.phoneE164">{{ site.contact.phone }}</a>
        </p>
      </section>

      <p>{{ 'imprint.pending' | transloco }}</p>
    </div>
  `,
  styleUrl: '../legal.scss',
})
export default class ImprintPage {
  protected readonly site = SITE_CONFIG;
}
