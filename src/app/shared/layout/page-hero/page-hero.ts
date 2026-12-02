import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type { AppRouteData } from '../../../core/routing/app-route-data';

/**
 * Schmaler Seitenbanner mit Bergpanorama und der H1 der Seite.
 * Texte und Bild kommen aus den Routendaten (`data.hero` in `app.routes.ts`), die Seite
 * setzt nur `<ap-page-hero />` ein. Ohne `hero.image` zeichnet ein SVG-Panorama den Hintergrund.
 */
@Component({
  selector: 'ap-page-hero',
  imports: [NgOptimizedImage, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.scss',
})
export class PageHeroComponent {
  protected readonly hero = (inject(ActivatedRoute).snapshot.data as Partial<AppRouteData>).hero;
}
