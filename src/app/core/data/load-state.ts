import { inject, Injector, type Signal } from '@angular/core';
import { pendingUntilEvent, toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  catchError,
  distinctUntilChanged,
  map,
  type Observable,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import type { Lang } from '../../site.config';
import { LanguageService } from '../i18n/language.service';

/** Zustand einer Ladung für die View. «empty» entscheidet die View selbst (z. B. leere Liste). */
export type LoadState<T> =
  | { readonly status: 'loading' }
  | { readonly status: 'error' }
  | { readonly status: 'data'; readonly value: T };

/**
 * Lädt Daten für die aktive Sprache und lädt bei einem Sprachwechsel neu.
 * - Synchron verfügbare Daten (TransferState nach Prerendering) erscheinen ohne Ladezustand.
 * - Beim SSR/Prerendering wartet Angular, bis die Daten da sind (`pendingUntilEvent`).
 * - Fehler werden zum Zustand `error`, nie zur Exception.
 * Im Injection-Kontext aufrufen (Feld-Initialisierer einer Komponente).
 */
export function loadForLang<T>(request: (lang: Lang) => Observable<T>): Signal<LoadState<T>> {
  const injector = inject(Injector);
  const lang = inject(LanguageService).lang;
  const lang$ = toObservable(lang).pipe(startWith(lang()), distinctUntilChanged());

  const state$ = lang$.pipe(
    switchMap((l) =>
      request(l).pipe(
        pendingUntilEvent(injector),
        map((value): LoadState<T> => ({ status: 'data', value })),
        catchError(() => of<LoadState<T>>({ status: 'error' })),
        startWith<LoadState<T>>({ status: 'loading' }),
      ),
    ),
  );
  return toSignal(state$, { requireSync: true });
}
