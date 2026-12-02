import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Allgemeine Karte (Fläche, Goldrahmen, Schatten) für frei zusammengestellten Inhalt.
 * Container für Container Queries: Inhalte richten sich nach der Kartenbreite, nicht nach dem Viewport.
 * Spezialisierte Karten nutzen stattdessen das Sass-Mixin `surfaces.card` auf ihrem eigenen Element.
 */
@Component({
  selector: 'ap-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styles: `
    @use 'surfaces';

    :host {
      @include surfaces.card;
      display: block;
      container-type: inline-size;
      padding: var(--space-4);
    }
  `,
})
export class CardComponent {}
