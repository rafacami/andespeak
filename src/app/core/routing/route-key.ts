import type { Lang } from '../../site.config';

/**
 * Sprechende, deutsche Pfade für alle Sprachen. Einzige Stelle, an der Pfad-Strings stehen.
 * In Templates nur über `RouteKey` + `apLink`-Pipe verlinken.
 */
export enum RouteKey {
  Home = '',
  Expeditions = 'expeditionen',
  Certification = 'zertifizierung',
  About = 'ueber-uns',
  Contact = 'kontakt',
  Imprint = 'impressum',
  Privacy = 'datenschutz',
}

/** Router-Commands für eine Seite in einer Sprache, z. B. `['/', 'de', 'kontakt']`. */
export function pageCommands(lang: Lang, path: string): string[] {
  return path ? ['/', lang, ...path.split('/')] : ['/', lang];
}
