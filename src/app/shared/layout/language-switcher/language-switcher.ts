import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, type UrlTree } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { filter, map } from 'rxjs';
import { LanguageService } from '../../../core/i18n/language.service';
import { isLang, type Lang, SITE_CONFIG } from '../../../site.config';

interface LangLink {
  readonly lang: Lang;
  readonly name: string;
  readonly target: UrlTree;
}

/** DE | EN | ES – wechselt die Sprache und behält die aktuelle Seite (inkl. Query/Fragment). */
@Component({
  selector: 'ap-language-switcher',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.scss',
})
export class LanguageSwitcherComponent {
  private readonly router = inject(Router);
  protected readonly current = inject(LanguageService).lang;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly links = computed<LangLink[]>(() => {
    const tree = this.router.parseUrl(this.url());
    const segments = tree.root.children['primary']?.segments.map((s) => s.path) ?? [];
    const rest = isLang(segments[0]) ? segments.slice(1) : [];
    return SITE_CONFIG.languages.map((lang) => ({
      lang,
      name: SITE_CONFIG.languageNames[lang],
      target: this.router.createUrlTree(['/', lang, ...rest], {
        queryParams: tree.queryParams,
        fragment: tree.fragment ?? undefined,
      }),
    }));
  });
}
