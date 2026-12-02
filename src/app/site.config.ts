/**
 * Zentrale Site-Konfiguration. Footer, Kontaktseite, Meta-Tags und strukturierte Daten lesen hieraus.
 * Kontaktdaten nie in Templates oder Übersetzungen duplizieren.
 */

export const LANGS = ['de', 'en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export interface SiteLogo {
  /** Pfad relativ zu `public/` (1x-Variante) */
  readonly src: string;
  /** Varianten für hochauflösende Displays, z. B. `/a.webp 1x, /b.webp 2x` */
  readonly srcset?: string;
  /** Grosse Variante (≥ 112 px) für strukturierte Daten (JSON-LD `logo`) */
  readonly largeSrc?: string;
  readonly width: number;
  readonly height: number;
}

export interface SiteConfig {
  readonly companyName: string;
  /** Basis-URL ohne abschliessenden Slash (Canonical, Sitemap, hreflang) */
  readonly baseUrl: string;
  readonly languages: readonly Lang[];
  readonly defaultLang: Lang;
  /** Locale für Intl.NumberFormat & Co. je Sprache (CH-Deutsch: 5'897 m) */
  readonly locales: Readonly<Record<Lang, string>>;
  /** Name jeder Sprache in der Sprache selbst (Sprachumschalter) */
  readonly languageNames: Readonly<Record<Lang, string>>;
  /** `null` = kein Logo, der Header zeigt dann nur die Wortmarke. */
  readonly logo: SiteLogo | null;
  readonly contact: {
    readonly email: string;
    /** Anzeigeformat */
    readonly phone: string;
    /** E.164 für tel:-Links, z. B. +41441234567 */
    readonly phoneE164: string;
    /** Nur Ziffern inkl. Ländervorwahl, für https://wa.me/<nummer> */
    readonly whatsapp: string;
    readonly address: {
      readonly street: string;
      readonly postalCode: string;
      readonly city: string;
      /** ISO-3166-1 Alpha-2 */
      readonly countryCode: string;
    };
  };
  readonly social: readonly { readonly name: string; readonly url: string }[];
  /** Standard-Share-Bild (1200×630) relativ zu `public/` */
  readonly defaultShareImage: string;
}

export const SITE_CONFIG: SiteConfig = {
  companyName: 'Andespeak Expeditions',
  baseUrl: 'https://andespeak-expeditions.com', // TODO(content): Domain bestätigen
  languages: LANGS,
  defaultLang: 'de',
  locales: { de: 'de-CH', en: 'en-GB', es: 'es-EC' },
  languageNames: { de: 'Deutsch', en: 'English', es: 'Español' },
  // Aus design/logo/andespeak-logo.png (transparent) erzeugt, Skript: design/logo/export-logo.cjs
  logo: {
    src: '/images/logo-80.webp',
    srcset: '/images/logo-80.webp 1x, /images/logo-160.webp 2x, /images/logo-240.webp 3x',
    largeSrc: '/images/logo-240.webp',
    width: 80,
    height: 80,
  },
  contact: {
    // TODO(content): alle Kontaktdaten sind Platzhalter aus dem Mockup
    email: 'info@andespeak-expeditions.com',
    phone: '+41 XX XXX XX XX',
    phoneE164: '+41000000000',
    whatsapp: '41000000000',
    address: {
      street: 'Bahnhofstrasse 1',
      postalCode: '8001',
      city: 'Zürich',
      countryCode: 'CH',
    },
  },
  social: [], // TODO(content): Social-Links
  defaultShareImage: '/og-image.jpg', // TODO(content): Share-Bild 1200×630
};

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}
