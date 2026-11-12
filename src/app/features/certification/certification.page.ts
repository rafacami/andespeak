import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// TODO(content): Platzhalter – Seiteninhalt folgt in Schritt 6.
@Component({
  selector: 'ap-certification-page',
  imports: [TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container placeholder">
      <h1>{{ 'certification.heading' | transloco }}</h1>
      <p>{{ 'common.placeholder' | transloco }}</p>
    </section>
  `,
  styleUrl: '../placeholder.scss',
})
export default class CertificationPage {}
