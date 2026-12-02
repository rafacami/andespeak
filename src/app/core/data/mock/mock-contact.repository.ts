import { inject, Injectable, isDevMode } from '@angular/core';
import { delay, map, type Observable, of } from 'rxjs';
import type { ContactRepository } from '../../api/contact.repository';
import type { ContactRequest, ContactResult } from '../../models/contact-request';
import type { ContactResponseDto } from '../contact.dto';
import { toContactRequestDto, toContactResult } from '../contact.mapper';
import { MOCK_DELAY_MS } from './mock-delay';

/**
 * Versendet nichts: zeigt das DTO in der Entwicklung in der Konsole und meldet Erfolg.
 * TODO(backend): durch `HttpContactRepository` ersetzen; bis dahin gehen Anfragen verloren.
 */
@Injectable()
export class MockContactRepository implements ContactRepository {
  private readonly delayMs = inject(MOCK_DELAY_MS);

  submit(request: ContactRequest): Observable<ContactResult> {
    const dto = toContactRequestDto(request);
    if (isDevMode()) {
      console.info('[MockContactRepository] Anfrage (nicht versendet):', dto);
    }
    const response: ContactResponseDto = { status: 'received', id: `mock-${Date.now()}` };
    return of(response).pipe(delay(this.delayMs), map(toContactResult));
  }
}
