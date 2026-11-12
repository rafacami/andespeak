import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';

@Component({
  selector: 'ap-not-found-page',
  imports: [TranslocoPipe, RouterLink, LinkPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container placeholder">
      <h1>{{ 'notFound.heading' | transloco }}</h1>
      <p class="lead">{{ 'notFound.text' | transloco }}</p>
      <p>
        <a [routerLink]="RouteKey.Home | apLink">{{ 'notFound.backHome' | transloco }}</a>
        ·
        <a [routerLink]="RouteKey.Expeditions | apLink">{{
          'notFound.toExpeditions' | transloco
        }}</a>
      </p>
    </section>
  `,
  styleUrl: '../placeholder.scss',
})
export default class NotFoundPage {
  protected readonly RouteKey = RouteKey;
}
