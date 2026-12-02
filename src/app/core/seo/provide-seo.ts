import { inject, Injectable, type Provider } from '@angular/core';
import { type RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SeoService } from './seo.service';

/**
 * Der Router ruft die TitleStrategy nach jeder Navigation auf (nach den Resolvern,
 * also mit geladenen Übersetzungen) – auch beim Prerendering. Hier hängt der SeoService ein.
 */
@Injectable()
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.seo.updateFromRouter(snapshot);
  }
}

export function provideSeo(): Provider[] {
  return [{ provide: TitleStrategy, useClass: SeoTitleStrategy }];
}
