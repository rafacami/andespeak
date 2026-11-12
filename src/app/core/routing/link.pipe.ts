import { inject, Pipe, type PipeTransform } from '@angular/core';
import { LanguageService } from '../i18n/language.service';
import { pageCommands, type RouteKey } from './route-key';

/**
 * Lokalisierter Link auf eine Seite: `[routerLink]="RouteKey.Contact | apLink"`.
 * Nicht pure, damit ein Sprachwechsel (Signal) den Link aktualisiert.
 */
@Pipe({ name: 'apLink', pure: false })
export class LinkPipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(key: RouteKey): string[] {
    return pageCommands(this.language.lang(), key);
  }
}
