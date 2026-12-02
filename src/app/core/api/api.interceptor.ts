import type { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * GERÜST, noch nicht registriert. Wird mit dem Backend in `provideData()` aktiviert:
 * `provideHttpClient(withFetch(), withInterceptors([apiInterceptor]))`.
 *
 * - Relative URLs (`expeditions?lang=de`) bekommen `environment.apiBaseUrl` vorangestellt.
 * - Fehler werden durchgereicht; die Http-Repositories übersetzen sie in ihre Ergebnis-Typen.
 */
export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const url = /^https?:\/\//.test(req.url)
    ? req.url
    : `${environment.apiBaseUrl.replace(/\/$/, '')}/${req.url.replace(/^\//, '')}`;

  return next(req.clone({ url })).pipe(
    // TODO(backend): zentrale Fehlerbehandlung (Logging, Wiederholung bei Netzwerkfehlern)
    catchError((error: unknown) => throwError(() => error)),
  );
};
