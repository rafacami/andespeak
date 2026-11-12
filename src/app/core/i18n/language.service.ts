import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { map, type Observable } from 'rxjs';
import { isLang, type Lang, SITE_CONFIG } from '../../site.config';

/** Aktive Sprache als Signal; hält Transloco und `<html lang>` synchron. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly current = signal<Lang>(SITE_CONFIG.defaultLang);
  readonly lang = this.current.asReadonly();

  /** Lädt die Übersetzungen und aktiviert die Sprache (für Resolver, damit Prerendering fertigen Text hat). */
  use(lang: Lang): Observable<Lang> {
    return this.transloco.load(lang).pipe(
      map(() => {
        this.transloco.setActiveLang(lang);
        this.current.set(lang);
        this.document.documentElement.lang = lang;
        return lang;
      }),
    );
  }

  /** Bevorzugte Sprache des Browsers, sonst Standardsprache. Auf dem Server immer Standardsprache. */
  detectPreferred(): Lang {
    if (!isPlatformBrowser(this.platformId)) {
      return SITE_CONFIG.defaultLang;
    }
    const nav = this.document.defaultView?.navigator;
    const candidates = nav?.languages?.length ? nav.languages : [nav?.language ?? ''];
    for (const tag of candidates) {
      const base = tag.toLowerCase().split('-')[0];
      if (isLang(base)) {
        return base;
      }
    }
    return SITE_CONFIG.defaultLang;
  }
}
