import { inject, Pipe, type PipeTransform } from '@angular/core';
import { SITE_CONFIG } from '../../site.config';
import { LanguageService } from './language.service';

export type DisplayUnit = 'meter' | 'day';

const formatters = new Map<string, Intl.NumberFormat>();

function formatter(locale: string, unit: DisplayUnit): Intl.NumberFormat {
  const key = `${locale}|${unit}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(locale, {
      style: 'unit',
      unit,
      unitDisplay: unit === 'meter' ? 'short' : 'long',
    });
    formatters.set(key, fmt);
  }
  return fmt;
}

/** Zahl mit Einheit in der aktiven Sprache formatieren (CH-Deutsch: «5'897 m», «7 Tage»). */
export function formatUnit(value: number, unit: DisplayUnit, locale: string): string {
  return formatter(locale, unit).format(value);
}

/**
 * `{{ 5897 | apUnit: 'meter' }}` → «5'897 m» (de), «5,897 m» (en).
 * Nicht pure, damit ein Sprachwechsel neu formatiert.
 */
@Pipe({ name: 'apUnit', pure: false })
export class UnitPipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(value: number, unit: DisplayUnit): string {
    return formatUnit(value, unit, SITE_CONFIG.locales[this.language.lang()]);
  }
}
