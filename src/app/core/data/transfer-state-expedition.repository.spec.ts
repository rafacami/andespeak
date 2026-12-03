import { PLATFORM_ID, TransferState, makeStateKey } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import type { ExpeditionRepository } from '../api/expedition.repository';
import type { Expedition } from '../models/expedition';
import {
  EXPEDITION_SOURCE,
  TransferStateExpeditionRepository,
} from './transfer-state-expedition.repository';

const X: Expedition = {
  slug: 'x',
  name: 'X',
  summary: 'S',
  altitudeM: 5000,
  durationDays: 3,
  highlights: [],
};

describe('TransferStateExpeditionRepository', () => {
  let calls: number;

  function setup(platform: 'server' | 'browser'): TransferStateExpeditionRepository {
    calls = 0;
    const source: ExpeditionRepository = {
      list: () => {
        calls++;
        return of([X]);
      },
      get: () => {
        calls++;
        return of(undefined);
      },
    };
    TestBed.configureTestingModule({
      providers: [
        TransferStateExpeditionRepository,
        { provide: EXPEDITION_SOURCE, useValue: source },
        { provide: PLATFORM_ID, useValue: platform },
      ],
    });
    return TestBed.inject(TransferStateExpeditionRepository);
  }

  it('Server: lädt aus der Quelle und legt das Ergebnis in den TransferState', async () => {
    const repo = setup('server');
    expect(await firstValueFrom(repo.list('de'))).toEqual([X]);
    expect(TestBed.inject(TransferState).get(makeStateKey('expeditions.list.de'), null)).toEqual({
      value: [X],
    });
  });

  it('Browser: nutzt den TransferState einmal, danach wieder die Quelle', async () => {
    const repo = setup('browser');
    TestBed.inject(TransferState).set(makeStateKey<unknown>('expeditions.list.de'), { value: [X] });

    expect(await firstValueFrom(repo.list('de'))).toEqual([X]);
    expect(calls).toBe(0);
    await firstValueFrom(repo.list('de'));
    expect(calls).toBe(1);
  });

  it('übernimmt auch «nicht gefunden» (undefined) aus dem TransferState', async () => {
    const repo = setup('browser');
    TestBed.inject(TransferState).set(
      makeStateKey<unknown>('expeditions.get.de.gibt-es-nicht'),
      {},
    );
    expect(await firstValueFrom(repo.get('gibt-es-nicht', 'de'))).toBeUndefined();
    expect(calls).toBe(0);
  });
});
