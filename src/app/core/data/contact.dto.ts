/**
 * Kontaktanfrage im Transportformat.
 * TODO(backend): an das echte API-Format anpassen, dann nur `contact.mapper.ts` nachziehen.
 */
export interface ContactRequestDto {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string | null;
  readonly message: string;
  /** Slug der Expedition, `individual` oder `null` */
  readonly expedition: string | null;
  readonly consent: boolean;
  readonly language: string;
}

export interface ContactResponseDto {
  readonly status: 'received' | 'rejected';
  readonly id?: string;
}
