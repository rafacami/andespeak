import { provideZonelessChangeDetection, type Type } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { LanguageService } from '../../core/i18n/language.service';
import { provideI18n } from '../../core/i18n/provide-i18n';
import type { Lang } from '../../site.config';

/** Nur für Specs: rendert eine Komponente mit geladener Sprache (echte Übersetzungsdateien). */
export async function renderWithI18n<T>(
  component: Type<T>,
  lang: Lang = 'de',
): Promise<ComponentFixture<T>> {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), provideI18n(), provideRouter([])],
  });
  await firstValueFrom(TestBed.inject(LanguageService).use(lang));
  const fixture = TestBed.createComponent(component);
  await fixture.whenStable();
  return fixture;
}
