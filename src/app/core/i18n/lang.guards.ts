import { inject } from '@angular/core';
import type { CanMatchFn, ResolveFn } from '@angular/router';
import { isLang, type Lang, SITE_CONFIG } from '../../site.config';
import { LanguageService } from './language.service';

/** `:lang` passt nur auf unterstützte Sprachen (de/en/es). */
export const langMatchGuard: CanMatchFn = (_route, segments) => isLang(segments[0]?.path);

/** Aktiviert die Sprache aus `:lang` (oder die Standardsprache) und lädt deren Übersetzungen vor dem Rendern. */
export const langResolver: ResolveFn<Lang> = (route) => {
  const param: unknown = route.paramMap.get('lang');
  return inject(LanguageService).use(isLang(param) ? param : SITE_CONFIG.defaultLang);
};
