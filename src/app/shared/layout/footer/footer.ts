import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { NavigationService } from '../../../core/routing/navigation.service';
import { SITE_CONFIG } from '../../../site.config';

@Component({
  selector: 'ap-footer',
  imports: [RouterLink, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly legal = inject(NavigationService).footer;
  protected readonly year = new Date().getFullYear();
}
