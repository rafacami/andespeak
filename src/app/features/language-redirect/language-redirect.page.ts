import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { SITE_CONFIG } from '../../site.config';

/**
 * Einstieg `/`: Im Browser sofort auf die bevorzugte Sprache weiterleiten.
 * Das vorgerenderte HTML (statisches Hosting, ohne JS) zeigt eine Sprachauswahl als Fallback.
 */
@Component({
  selector: 'ap-language-redirect-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="redirect">
      <h1 class="redirect__brand">{{ site.companyName }}</h1>
      <ul role="list" class="redirect__langs">
        @for (lang of site.languages; track lang) {
          <li>
            <a [routerLink]="['/', lang]" [attr.lang]="lang" [attr.hreflang]="lang">
              {{ site.languageNames[lang] }}
            </a>
          </li>
        }
      </ul>
    </main>
  `,
  styles: `
    .redirect {
      display: grid;
      place-content: center;
      justify-items: center;
      gap: var(--space-4);
      min-block-size: 100dvh;
      padding: var(--gutter);
      text-align: center;
    }

    .redirect__brand {
      font-size: var(--fs-h2);
      text-transform: uppercase;
    }

    .redirect__langs {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: var(--space-3);
    }

    a {
      display: inline-flex;
      align-items: center;
      min-block-size: var(--tap-target);
      padding-inline: var(--space-3);
      font-weight: var(--fw-bold);
    }
  `,
})
export default class LanguageRedirectPage {
  protected readonly site = SITE_CONFIG;

  constructor() {
    const router = inject(Router);
    const language = inject(LanguageService);
    afterNextRender(() => {
      void router.navigate(['/', language.detectPreferred()], { replaceUrl: true });
    });
  }
}
