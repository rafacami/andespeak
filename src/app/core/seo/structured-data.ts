import type { Lang, SiteConfig } from '../../site.config';

/** Ein JSON-LD-Objekt (schema.org). */
export type JsonLd = Readonly<Record<string, unknown>>;

/** Absolute URL aus einem Pfad relativ zur Domain. */
export function absoluteUrl(site: SiteConfig, path: string): string {
  return path.startsWith('http')
    ? path
    : `${site.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Organisation als Reisebüro, ausschliesslich aus `site.config.ts`.
 * Nur wahre, sichtbare Angaben: keine Bewertungen, keine Preise.
 */
export function organizationSchema(site: SiteConfig, lang: Lang): JsonLd {
  const { contact } = site;
  const logo = site.logo?.largeSrc ?? site.logo?.src;
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': `${site.baseUrl}/#organization`,
    name: site.companyName,
    url: `${site.baseUrl}/${lang}`,
    ...(logo ? { logo: absoluteUrl(site, logo) } : {}),
    email: contact.email,
    telephone: contact.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.city,
      addressCountry: contact.address.countryCode,
    },
    availableLanguage: [...site.languages],
    ...(site.social.length ? { sameAs: site.social.map((s) => s.url) } : {}),
  };
}

/** JSON für ein `<script>`-Element: `<` maskieren, damit kein `</script>` den Block beendet. */
export function serializeJsonLd(data: JsonLd | readonly JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
