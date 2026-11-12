import { ChangeDetectionStrategy, Component, type ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { FooterComponent } from '../footer/footer';
import { HeaderComponent } from '../header/header';

/** Einzige Stelle für Header und Footer – jede Seite rendert nur ihren Inhalt im Outlet. */
@Component({
  selector: 'ap-app-shell',
  imports: [RouterOutlet, TranslocoPipe, HeaderComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShellComponent {
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** Skip-Link ohne Hash-Navigation (würde mit <base href> die Seite neu laden). */
  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }
}
