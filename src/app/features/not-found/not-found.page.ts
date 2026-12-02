import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { ButtonComponent } from '../../shared/ui/button/button';
import { IconComponent } from '../../shared/ui/icon/icon';

/** 404: `noindex` über die Routendaten, HTTP-Status 404 liefert der Host über `404.html`. */
@Component({
  selector: 'ap-not-found-page',
  imports: [TranslocoPipe, RouterLink, LinkPipe, ButtonComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="container section not-found">
      <ap-icon name="mountain" size="xl" />
      <h1>{{ 'notFound.heading' | transloco }}</h1>
      <p class="lead">{{ 'notFound.text' | transloco }}</p>
      <div class="actions">
        <a apButton [routerLink]="RouteKey.Home | apLink">{{ 'notFound.backHome' | transloco }}</a>
        <a class="text-link" [routerLink]="RouteKey.Expeditions | apLink">{{
          'notFound.toExpeditions' | transloco
        }}</a>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      display: grid;
      justify-items: center;
      gap: var(--space-3);
      text-align: center;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--space-3) var(--space-5);
    }
  `,
})
export default class NotFoundPage {
  protected readonly RouteKey = RouteKey;
}
