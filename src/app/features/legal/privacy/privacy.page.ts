import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../../site.config';

/**
 * Datenschutzerklärung (Entwurf).
 * TODO(content): vor Livegang rechtlich prüfen lassen (DSG, ggf. DSGVO); Hosting/Server-Logs ergänzen,
 * sobald der Anbieter feststeht; Angaben zu WhatsApp und zum E-Mail-Anbieter ergänzen.
 */
@Component({
  selector: 'ap-privacy-page',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container section legal">
      <h1>{{ 'privacy.heading' | transloco }}</h1>
      <p class="lead">{{ 'privacy.intro' | transloco }}</p>

      <section class="legal__block" aria-labelledby="privacy-controller">
        <h2 id="privacy-controller">{{ 'privacy.controller.title' | transloco }}</h2>
        <address>
          {{ site.companyName }}<br />
          {{ site.contact.address.street }}, {{ site.contact.address.postalCode }}
          {{ site.contact.address.city }}<br />
          <a [href]="'mailto:' + site.contact.email">{{ site.contact.email }}</a>
        </address>
      </section>

      @for (s of sections; track s) {
        <section class="legal__block" [attr.aria-labelledby]="'privacy-' + s">
          <h2 [id]="'privacy-' + s">{{ 'privacy.' + s + '.title' | transloco }}</h2>
          <p>{{ 'privacy.' + s + '.text' | transloco }}</p>
        </section>
      }
    </div>
  `,
  styleUrl: '../legal.scss',
})
export default class PrivacyPage {
  protected readonly site = SITE_CONFIG;
  protected readonly sections = ['contactForm', 'cookies', 'hosting', 'rights'] as const;
}
