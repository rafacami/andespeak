import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { PageHeroComponent } from '../../shared/layout/page-hero/page-hero';

// TODO(content): Platzhalter – Seiteninhalt folgt in Schritt 6.
@Component({
  selector: 'ap-contact-page',
  imports: [TranslocoPipe, PageHeroComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ap-page-hero />
    <section class="container placeholder">
      <p>{{ 'common.placeholder' | transloco }}</p>
    </section>
  `,
  styleUrl: '../placeholder.scss',
})
export default class ContactPage {}
