import type { Routes } from '@angular/router';
import { langMatchGuard, langResolver } from './core/i18n/lang.guards';
import { type AppRoute, type AppRouteData } from './core/routing/app-route-data';
import { RouteKey } from './core/routing/route-key';
import { AppShellComponent } from './shared/layout/app-shell/app-shell';

export type { AppRouteData } from './core/routing/app-route-data';

/** 404 – auch ausserhalb eines Sprachpräfixes verwendet. */
export const NOT_FOUND_PAGE: AppRoute = {
  path: '**',
  loadComponent: () => import('./features/not-found/not-found.page'),
  data: {
    titleKey: 'notFound.title',
    descriptionKey: 'notFound.description',
    seo: { noindex: true },
  } satisfies AppRouteData,
};

/**
 * EINZIGE Quelle der Wahrheit für Seiten. Navigation, Footer-Links, Titel, Meta-Tags,
 * Hero-Texte und Sitemap werden aus diesen Daten erzeugt.
 * Neue Seite = Eintrag hier + Seitenkomponente + Übersetzungen.
 */
export const PAGES: AppRoute[] = [
  {
    path: RouteKey.Home,
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home.page'),
    data: {
      titleKey: 'home.title',
      descriptionKey: 'home.description',
      hero: { titleKey: 'home.hero.title', subtitleKey: 'home.hero.subtitle' },
      seo: { schema: 'organization' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.Expeditions,
    loadComponent: () => import('./features/expeditions/expeditions.page'),
    data: {
      titleKey: 'expeditions.title',
      descriptionKey: 'expeditions.description',
      nav: { labelKey: 'nav.expeditions', order: 10, area: 'main' },
      seo: { schema: 'trip' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.Certification,
    loadComponent: () => import('./features/certification/certification.page'),
    data: {
      titleKey: 'certification.title',
      descriptionKey: 'certification.description',
      nav: { labelKey: 'nav.certification', order: 20, area: 'main' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.About,
    loadComponent: () => import('./features/about/about.page'),
    data: {
      titleKey: 'about.title',
      descriptionKey: 'about.description',
      nav: { labelKey: 'nav.about', order: 30, area: 'main' },
      hero: { titleKey: 'about.hero.title', subtitleKey: 'about.hero.subtitle' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.Contact,
    loadComponent: () => import('./features/contact/contact.page'),
    data: {
      titleKey: 'contact.title',
      descriptionKey: 'contact.description',
      nav: { labelKey: 'nav.contact', order: 40, area: 'main' },
      hero: { titleKey: 'contact.hero.title', subtitleKey: 'contact.hero.subtitle' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.Imprint,
    loadComponent: () => import('./features/legal/imprint/imprint.page'),
    data: {
      titleKey: 'imprint.title',
      descriptionKey: 'imprint.description',
      nav: { labelKey: 'nav.imprint', order: 10, area: 'footer' },
    } satisfies AppRouteData,
  },
  {
    path: RouteKey.Privacy,
    loadComponent: () => import('./features/legal/privacy/privacy.page'),
    data: {
      titleKey: 'privacy.title',
      descriptionKey: 'privacy.description',
      nav: { labelKey: 'nav.privacy', order: 20, area: 'footer' },
    } satisfies AppRouteData,
  },
  NOT_FOUND_PAGE,
];

export const routes: Routes = [
  {
    // Weiterleitung auf die Browsersprache (im Browser), sonst Standardsprache
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/language-redirect/language-redirect.page'),
    resolve: { lang: langResolver },
    // Sprachauswahl ohne eigenen Inhalt: nicht indexieren (Canonical liegt auf /de, /en, /es)
    data: {
      titleKey: 'home.title',
      descriptionKey: 'home.description',
      seo: { noindex: true },
    } satisfies AppRouteData,
  },
  {
    path: ':lang',
    canMatch: [langMatchGuard],
    component: AppShellComponent,
    resolve: { lang: langResolver },
    children: PAGES,
  },
  {
    // Unbekannter Pfad ohne gültiges Sprachpräfix: 404 in der Standardsprache, mit Shell
    path: '',
    component: AppShellComponent,
    resolve: { lang: langResolver },
    children: [NOT_FOUND_PAGE],
  },
];
