import { RenderMode, type ServerRoute } from '@angular/ssr';
import { PAGES } from './app.routes';
import { SITE_CONFIG } from './site.config';

const allLangs = async (): Promise<Record<string, string>[]> =>
  SITE_CONFIG.languages.map((lang) => ({ lang }));

/** Jede Seite aus `PAGES` wird für jede Sprache beim Build als HTML vorgerendert. */
const prerenderedPages: ServerRoute[] = PAGES.filter((page) => page.path !== '**').map((page) => ({
  path: page.path ? `:lang/${page.path}` : ':lang',
  renderMode: RenderMode.Prerender,
  getPrerenderParams: allLangs,
}));

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  ...prerenderedPages,
  // Unbekannte Pfade: clientseitig (404-Seite). Der Host liefert dafür 404.html (scripts/postbuild-seo.mjs) mit Status 404 aus.
  { path: '**', renderMode: RenderMode.Client },
];
