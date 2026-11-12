import { Injectable } from '@angular/core';
import type { Translation, TranslocoLoader } from '@jsverse/transloco';
import { from, type Observable, of } from 'rxjs';
import { isLang, type Lang } from '../../site.config';

/**
 * Lädt Übersetzungen als lazy JS-Chunks per dynamischem Import statt per HTTP.
 * Funktioniert identisch im Browser, beim SSR und beim Prerendering (kein Server/Fetch nötig).
 */
const TRANSLATIONS: Record<Lang, () => Promise<{ default: Translation }>> = {
  de: () => import('../../../assets/i18n/de.json'),
  en: () => import('../../../assets/i18n/en.json'),
  es: () => import('../../../assets/i18n/es.json'),
};

@Injectable({ providedIn: 'root' })
export class BundledTranslocoLoader implements TranslocoLoader {
  getTranslation(lang: string): Observable<Translation> {
    return isLang(lang) ? from(TRANSLATIONS[lang]().then((m) => m.default)) : of({});
  }
}
