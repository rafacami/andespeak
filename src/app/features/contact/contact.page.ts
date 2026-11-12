import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// TODO(content): Platzhalter – Seiteninhalt folgt in Schritt 6.
@Component({
  selector: 'ap-contact-page',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container placeholder">
      <h1>{{ 'contact.hero.title' | transloco }}</h1>
      <p class="lead">{{ 'contact.hero.subtitle' | transloco }}</p>
      <p>{{ 'common.placeholder' | transloco }}</p>
    </section>
  `,
  styleUrl: '../placeholder.scss',
})
export default class ContactPage {}
