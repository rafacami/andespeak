import { isPlatformServer } from '@angular/common';
import {
  inject,
  Injectable,
  InjectionToken,
  makeStateKey,
  PLATFORM_ID,
  TransferState,
} from '@angular/core';
import { type Observable, of, tap } from 'rxjs';
import type { Lang } from '../../site.config';
import type { ExpeditionRepository } from '../api/expedition.repository';
import type { Expedition } from '../models/expedition';

/** Die eigentliche Umsetzung (Mock oder Http), die hier umhüllt wird. */
export const EXPEDITION_SOURCE = new InjectionToken<ExpeditionRepository>('EXPEDITION_SOURCE');

/**
 * Übernimmt die beim Prerendering geladenen Expeditionen ins HTML (TransferState). Der Browser
 * nutzt sie beim ersten Aufruf direkt, ohne erneutes Laden und ohne Sprung in den Ladezustand.
 * Danach (Sprachwechsel, weitere Navigation) fragt er wieder die Quelle.
 */
@Injectable()
export class TransferStateExpeditionRepository implements ExpeditionRepository {
  private readonly source = inject(EXPEDITION_SOURCE);
  private readonly state = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  list(lang: Lang): Observable<Expedition[]> {
    return this.cached(`expeditions.list.${lang}`, () => this.source.list(lang));
  }

  get(slug: string, lang: Lang): Observable<Expedition | undefined> {
    return this.cached(`expeditions.get.${lang}.${slug}`, () => this.source.get(slug, lang));
  }

  private cached<T>(name: string, load: () => Observable<T>): Observable<T> {
    // `{ value }`, weil TransferState `undefined` nicht von «fehlt» unterscheidet
    const key = makeStateKey<{ value: T }>(name);
    if (this.isServer) {
      return load().pipe(tap((value) => this.state.set(key, { value })));
    }
    const hit = this.state.get(key, null);
    if (hit) {
      this.state.remove(key);
      return of(hit.value);
    }
    return load();
  }
}
