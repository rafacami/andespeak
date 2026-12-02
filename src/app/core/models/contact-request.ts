import type { Lang } from '../../site.config';

/** Auswahl «Individuell» im Formular (keine bestimmte Expedition). */
export const INDIVIDUAL_INTEREST = 'individual';

/** Auswahl «Gewünschte Expedition»: Slug einer Expedition oder `INDIVIDUAL_INTEREST`. */
export type ExpeditionInterest = string;

/** Anfrage aus dem Kontaktformular (bereits validiert, Honeypot vom Formular ausgewertet). */
export interface ContactRequest {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone?: string;
  readonly message: string;
  /** `null`: keine Auswahl getroffen */
  readonly interest: ExpeditionInterest | null;
  /** Hinweis zur Datenschutzerklärung bestätigt */
  readonly privacyAccepted: boolean;
  /** Sprache der Seite, damit die Antwort in derselben Sprache kommt */
  readonly lang: Lang;
}

/** Ergebnis des Absendens. Fehler kommen als Wert, nicht als Exception, damit die View sie einfach zeigt. */
export type ContactResult =
  | { readonly ok: true; readonly reference?: string }
  | { readonly ok: false; readonly reason: 'network' | 'rejected' | 'unknown' };
