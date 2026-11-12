import { type EnvironmentProviders, isDevMode } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { SITE_CONFIG } from '../../site.config';
import { BundledTranslocoLoader } from './transloco-loader';

export function provideI18n(): EnvironmentProviders[] {
  return provideTransloco({
    config: {
      availableLangs: [...SITE_CONFIG.languages],
      defaultLang: SITE_CONFIG.defaultLang,
      fallbackLang: SITE_CONFIG.defaultLang,
      reRenderOnLangChange: true,
      prodMode: !isDevMode(),
      missingHandler: { logMissingKey: true, useFallbackTranslation: false },
    },
    loader: BundledTranslocoLoader,
  });
}
