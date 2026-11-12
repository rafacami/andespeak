import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Wurzel: nur das Router-Outlet. Header/Footer liegen in der AppShell (Route `:lang`). */
@Component({
  selector: 'ap-root',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<router-outlet />',
})
export class App {}
