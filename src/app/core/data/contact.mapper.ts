import type { ContactRequest, ContactResult } from '../models/contact-request';
import type { ContactRequestDto, ContactResponseDto } from './contact.dto';

/** Model → DTO. Texte werden getrimmt, leeres Telefon wird `null`. */
export function toContactRequestDto(request: ContactRequest): ContactRequestDto {
  const phone = request.phone?.trim();
  return {
    firstName: request.firstName.trim(),
    lastName: request.lastName.trim(),
    email: request.email.trim(),
    phone: phone ? phone : null,
    message: request.message.trim(),
    expedition: request.interest,
    consent: request.privacyAccepted,
    language: request.lang,
  };
}

/** Antwort-DTO → Ergebnis für die View. */
export function toContactResult(response: ContactResponseDto): ContactResult {
  return response.status === 'received'
    ? { ok: true, ...(response.id ? { reference: response.id } : {}) }
    : { ok: false, reason: 'rejected' };
}
