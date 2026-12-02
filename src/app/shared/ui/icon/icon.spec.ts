import { Component } from '@angular/core';
import { renderWithI18n } from '../testing';
import { IconComponent } from './icon';
import { ICONS } from './icons';

@Component({
  imports: [IconComponent],
  template: `
    <ap-icon class="deco" name="mail" />
    <ap-icon class="named" name="award" size="xl" label="Zertifikat" />
  `,
})
class HostComponent {}

describe('IconComponent', () => {
  it('ist ohne Label dekorativ und zeichnet alle Pfade', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const svg = el.querySelector('.deco svg');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.hasAttribute('role')).toBe(false);
    expect(svg?.querySelectorAll('path').length).toBe(ICONS.mail.length);
  });

  it('hat mit Label einen zugänglichen Namen und setzt die Grösse', async () => {
    const el = (await renderWithI18n(HostComponent)).nativeElement as HTMLElement;
    const host = el.querySelector('.named');
    const svg = host?.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-label')).toBe('Zertifikat');
    expect(svg?.hasAttribute('aria-hidden')).toBe(false);
    expect(host?.getAttribute('data-size')).toBe('xl');
  });

  it('alle Icons bestehen aus gültigen Pfaddaten', () => {
    for (const [name, paths] of Object.entries(ICONS)) {
      expect(paths.length, name).toBeGreaterThan(0);
      for (const d of paths) {
        expect(d, name).toMatch(/^[Mm][\d\s.,\-a-zA-Z]+$/);
        expect(d, name).not.toMatch(/NaN|undefined/);
      }
    }
  });
});
