import {
  provideZonelessChangeDetection,
  type Provider,
  type EnvironmentProviders,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { PAGES, routes } from './app.routes';
import { MOCK_DELAY_MS } from './core/data/mock/mock-delay';
import { provideData } from './core/data/provide-data';
import { provideI18n } from './core/i18n/provide-i18n';
import { PAGE_ROUTES } from './core/routing/app-route-data';
import { provideSeo } from './core/seo/provide-seo';

/**
 * Nur für Specs: dieselben Provider wie die App (Routen, i18n, SEO, Mock-Daten ohne Verzögerung).
 * Vom App-Build ausgenommen (tsconfig.app.json).
 */
export function provideAppForTesting(): (Provider | EnvironmentProviders)[] {
  return [
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideI18n(),
    provideSeo(),
    provideData(true),
    { provide: MOCK_DELAY_MS, useValue: 0 },
    { provide: PAGE_ROUTES, useValue: PAGES },
  ];
}
