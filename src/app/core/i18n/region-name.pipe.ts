import { inject, Pipe, type PipeTransform } from '@angular/core';
import { SITE_CONFIG } from '../../site.config';
import { LanguageService } from './language.service';

/**
 * Ländername in der aktiven Sprache: `{{ 'CH' | apRegion }}` → «Schweiz», «Switzerland», «Suiza».
 * Nicht pure, damit ein Sprachwechsel neu übersetzt.
 */
@Pipe({ name: 'apRegion', pure: false })
export class RegionNamePipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(countryCode: string): string {
    const locale = SITE_CONFIG.locales[this.language.lang()];
    return new Intl.DisplayNames([locale], { type: 'region' }).of(countryCode) ?? countryCode;
  }
}
