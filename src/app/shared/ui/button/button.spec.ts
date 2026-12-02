import { Component } from '@angular/core';
import { renderWithI18n } from '../testing';
import { ButtonComponent } from './button';

@Component({
  imports: [ButtonComponent],
  template: `
    <a apButton class="dl" icon="download" href="/factsheets/x.pdf">PDF</a>
    <button apButton class="submit" type="submit" variant="accent" [block]="true" disabled>
      Senden
    </button>
  `,
})
class HostComponent {}

describe('ButtonComponent', () => {
  it('behält das native Element und zeigt das Icon links vom Text', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const link = el.querySelector<HTMLAnchorElement>('a.dl');
    expect(link?.classList).toContain('btn');
    expect(link?.getAttribute('href')).toBe('/factsheets/x.pdf');
    expect(link?.firstElementChild?.tagName.toLowerCase()).toBe('ap-icon');
    expect(link?.textContent?.trim()).toBe('PDF');
  });

  it('setzt Variante und volle Breite als Klassen, Attribute bleiben am Button', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const btn = el.querySelector<HTMLButtonElement>('button.submit');
    expect(btn?.classList).toContain('btn--accent');
    expect(btn?.classList).toContain('btn--block');
    expect(btn?.type).toBe('submit');
    expect(btn?.disabled).toBe(true);
    expect(btn?.querySelector('ap-icon')).toBeNull();
  });
});
