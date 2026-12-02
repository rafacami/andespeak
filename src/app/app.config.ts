import {
  type ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { PAGES, routes } from './app.routes';
import { provideData } from './core/data/provide-data';
import { provideI18n } from './core/i18n/provide-i18n';
import { PAGE_ROUTES } from './core/routing/app-route-data';
import { provideSeo } from './core/seo/provide-seo';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideClientHydration(withEventReplay()),
    provideI18n(),
    provideSeo(),
    provideData(),
    { provide: PAGE_ROUTES, useValue: PAGES },
  ],
};
