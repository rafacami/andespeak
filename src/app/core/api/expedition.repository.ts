import { InjectionToken } from '@angular/core';
import type { Observable } from 'rxjs';
import type { Expedition } from '../models/expedition';
import type { Lang } from '../../site.config';

/**
 * Zugriff auf Expeditionen. Komponenten kennen nur diese Schnittstelle, nie HTTP oder JSON.
 * Umsetzung: `MockExpeditionRepository` jetzt, `HttpExpeditionRepository` mit dem Backend.
 */
export interface ExpeditionRepository {
  /** Alle veröffentlichten Expeditionen in Anzeigereihenfolge, lokalisiert. */
  list(lang: Lang): Observable<Expedition[]>;
  /** Eine veröffentlichte Expedition oder `undefined`, wenn es sie nicht gibt. */
  get(slug: string, lang: Lang): Observable<Expedition | undefined>;
}

export const EXPEDITION_REPOSITORY = new InjectionToken<ExpeditionRepository>(
  'EXPEDITION_REPOSITORY',
);
