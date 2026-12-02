import { inject, Injectable } from '@angular/core';
import { delay, map, type Observable, of } from 'rxjs';
import type { Lang } from '../../../site.config';
import type { ExpeditionRepository } from '../../api/expedition.repository';
import type { Expedition } from '../../models/expedition';
import { toExpeditionList } from '../expedition.mapper';
import { EXPEDITIONS_MOCK } from './expeditions.mock-data';
import { MOCK_DELAY_MS } from './mock-delay';

/** Expeditionen aus `expeditions.mock-data.ts`, auch beim Prerendering verfügbar. */
@Injectable()
export class MockExpeditionRepository implements ExpeditionRepository {
  private readonly delayMs = inject(MOCK_DELAY_MS);

  list(lang: Lang): Observable<Expedition[]> {
    return of(EXPEDITIONS_MOCK).pipe(
      delay(this.delayMs),
      map((dtos) => toExpeditionList(dtos, lang)),
    );
  }

  get(slug: string, lang: Lang): Observable<Expedition | undefined> {
    return this.list(lang).pipe(map((list) => list.find((x) => x.slug === slug)));
  }
}
