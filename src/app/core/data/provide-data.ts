import type { Provider } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CONTACT_REPOSITORY } from '../api/contact.repository';
import { EXPEDITION_REPOSITORY } from '../api/expedition.repository';
import { MockContactRepository } from './mock/mock-contact.repository';
import { MockExpeditionRepository } from './mock/mock-expedition.repository';

/**
 * Einzige Stelle, an der die Umsetzung der Repositories gewählt wird (`environment.useMockApi`).
 *
 * TODO(backend): für `useMockApi: false` hier ergänzen
 * - `HttpExpeditionRepository` und `HttpContactRepository` (in `core/data/http/`)
 * - `provideHttpClient(withFetch(), withInterceptors([apiInterceptor]))` (Rückgabetyp dann
 *   `(Provider | EnvironmentProviders)[]`). Die HTTP-Transfer-Cache von `provideClientHydration`
 *   übernimmt die beim Prerendering geladenen Daten, der Browser lädt sie nicht erneut.
 */
export function provideData(useMock = environment.useMockApi): Provider[] {
  if (!useMock) {
    throw new Error(
      'provideData: Http-Repositories fehlen noch. Bis zum Backend environment.useMockApi auf true lassen.',
    );
  }
  return [
    { provide: EXPEDITION_REPOSITORY, useClass: MockExpeditionRepository },
    { provide: CONTACT_REPOSITORY, useClass: MockContactRepository },
  ];
}
