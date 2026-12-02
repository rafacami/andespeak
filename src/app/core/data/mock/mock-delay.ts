import { InjectionToken } from '@angular/core';

/**
 * Künstliche Antwortzeit der Mock-Repositories in ms, damit Ladezustände sichtbar und getestet
 * werden. In Tests auf 0 setzen.
 */
export const MOCK_DELAY_MS = new InjectionToken<number>('MOCK_DELAY_MS', {
  factory: () => 150,
});
