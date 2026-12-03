import { type Lang, SITE_CONFIG } from '../../site.config';
import type { Expedition } from '../models/expedition';
import type { ExpeditionDto } from './expedition.dto';

/**
 * DTO → Model in der gewünschten Sprache. Fehlende Übersetzungen fallen auf die Standardsprache
 * zurück; fehlt auch die, ist das ein Datenfehler (`undefined`, die Expedition wird nicht gezeigt).
 * Das Factsheet fällt ebenso auf die Standardsprache zurück; `factsheet.lang` nennt die Sprache des PDFs.
 */
export function toExpedition(dto: ExpeditionDto, lang: Lang): Expedition | undefined {
  const fallback = dto.translations[SITE_CONFIG.defaultLang];
  const text = dto.translations[lang] ?? fallback;
  if (!text) {
    return undefined;
  }
  const own = dto.translations[lang]?.factsheetPath;
  const factsheet = own
    ? { url: own, lang }
    : fallback?.factsheetPath
      ? { url: fallback.factsheetPath, lang: SITE_CONFIG.defaultLang }
      : undefined;
  return {
    slug: dto.slug,
    name: text.name,
    summary: text.summary,
    altitudeM: dto.summitAltitudeMeters,
    durationDays: dto.durationDays,
    highlights: [...text.highlights],
    ...(dto.image
      ? {
          image: {
            src: dto.image.url,
            width: dto.image.width,
            height: dto.image.height,
            alt: text.imageAlt ?? '',
            ...(dto.image.sources ? { sources: dto.image.sources } : {}),
          },
        }
      : {}),
    ...(factsheet ? { factsheet } : {}),
  };
}

/** Veröffentlichte DTOs, sortiert und lokalisiert. */
export function toExpeditionList(dtos: readonly ExpeditionDto[], lang: Lang): Expedition[] {
  return dtos
    .filter((dto) => dto.published)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((dto) => toExpedition(dto, lang))
    .filter((x): x is Expedition => x !== undefined);
}
