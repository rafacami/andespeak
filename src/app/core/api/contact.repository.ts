import { InjectionToken } from '@angular/core';
import type { Observable } from 'rxjs';
import type { ContactRequest, ContactResult } from '../models/contact-request';

/** Versand des Kontaktformulars. Fehler kommen als `ContactResult` mit `ok: false`, nie als Exception. */
export interface ContactRepository {
  submit(request: ContactRequest): Observable<ContactResult>;
}

export const CONTACT_REPOSITORY = new InjectionToken<ContactRepository>('CONTACT_REPOSITORY');
