import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { filter } from 'rxjs';
import { LinkPipe } from '../../../core/routing/link.pipe';
import { NavigationService } from '../../../core/routing/navigation.service';
import { RouteKey } from '../../../core/routing/route-key';
import { SITE_CONFIG } from '../../../site.config';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher';

@Component({
  selector: 'ap-header',
  imports: [RouterLink, RouterLinkActive, TranslocoPipe, LinkPipe, LanguageSwitcherComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'closeOnEscape()',
  },
})
export class HeaderComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly RouteKey = RouteKey;
  protected readonly nav = inject(NavigationService).main;
  protected readonly menuOpen = signal(false);

  private readonly toggleButton = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.menuOpen.set(false));
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeOnEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      this.toggleButton().nativeElement.focus();
    }
  }
}
