import { InjectionToken } from '@angular/core';
import type { Route, Routes } from '@angular/router';

export type NavArea = 'main' | 'footer';

/** Typisierte Metadaten jeder Seite. Header, Footer, Titel, Meta-Tags und Sitemap leiten sich davon ab. */
export interface AppRouteData {
  /** i18n-Schlüssel für <title> */
  titleKey: string;
  /** i18n-Schlüssel für die Meta-Description (Pflicht) */
  descriptionKey: string;
  nav?: { labelKey: string; order: number; area: NavArea };
  hero?: { titleKey: string; subtitleKey?: string; image?: string };
  seo?: {
    ogImage?: string;
    noindex?: boolean;
    /** 'organization': JSON-LD aus site.config; 'trip': die Seite setzt TouristTrip selbst (SeoService.setPageStructuredData) */
    schema?: 'organization' | 'trip';
  };
}

/** Eine Seite: Route mit Pflicht-Metadaten. */
export type AppRoute = Route & { path: string; data: AppRouteData };

/** Alle Seiten unter `/:lang` (aus `app.routes.ts`). */
export const PAGE_ROUTES = new InjectionToken<readonly AppRoute[]>('PAGE_ROUTES');

export function isAppRoute(route: Route): route is AppRoute {
  const data = route.data as Partial<AppRouteData> | undefined;
  return typeof route.path === 'string' && !!data?.titleKey && !!data.descriptionKey;
}

export function asAppRoutes(routes: Routes): AppRoute[] {
  return routes.filter(isAppRoute);
}
