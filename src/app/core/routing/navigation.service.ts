import { computed, inject, Injectable } from '@angular/core';
import { LanguageService } from '../i18n/language.service';
import { type NavArea, PAGE_ROUTES } from './app-route-data';
import { pageCommands } from './route-key';

export interface NavItem {
  readonly labelKey: string;
  readonly commands: string[];
  /** Startseite nur bei exaktem Pfad aktiv markieren */
  readonly exact: boolean;
}

/** Erzeugt Navigationseinträge aus den Routendaten – Header/Footer kennen keine Pfade. */
@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly pages = inject(PAGE_ROUTES);
  private readonly language = inject(LanguageService);

  readonly main = computed(() => this.itemsFor('main'));
  readonly footer = computed(() => this.itemsFor('footer'));

  private itemsFor(area: NavArea): NavItem[] {
    const lang = this.language.lang();
    return this.pages
      .filter((page) => page.data.nav?.area === area)
      .sort((a, b) => (a.data.nav?.order ?? 0) - (b.data.nav?.order ?? 0))
      .map((page) => ({
        labelKey: page.data.nav?.labelKey ?? page.data.titleKey,
        commands: pageCommands(lang, page.path),
        exact: page.path === '',
      }));
  }
}
