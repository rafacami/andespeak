# Andespeak Expeditions – Frontend

Angular 22 (standalone, zoneless, Signals), SSR/Prerendering mit statischem Output, Transloco (de/en/es).
Verbindliche Vorgaben: [`CLAUDE.md`](CLAUDE.md) und [`design-system.md`](design-system.md).

## Voraussetzungen
Node.js ≥ 22, npm. Einmalig: `npm install`

## Befehle

| Befehl | Zweck |
|---|---|
| `npm start` | Dev-Server mit SSR und Live-Reload: http://localhost:4200 (anderer Port: `npm start -- --port 4201`) |
| `npm run build` | Produktions-Build inkl. Prerendering aller Seiten × Sprachen nach `dist/andespeak/browser` |
| `npm run serve:dist` | Den statischen Build lokal ausliefern: http://localhost:4300 |
| `npm test` | Unit-Tests (Vitest) |
| `npm run lint` | ESLint (angular-eslint) |
| `npm run format` | Prettier |

## Wo steht was?
- **Seiten**: `src/app/app.routes.ts` (`PAGES`) – einzige Quelle für Navigation, Footer-Links, Titel/Meta, Sitemap.
- **Pfade**: `src/app/core/routing/route-key.ts` (`RouteKey`), Links in Templates über die `apLink`-Pipe.
- **Firmen-/Kontaktdaten, Sprachen, Logo**: `src/app/site.config.ts`.
- **Design-Tokens**: `src/styles/_tokens.scss`, Breakpoints: `src/styles/_breakpoints.scss`.
- **Texte**: `src/assets/i18n/{de,en,es}.json` (EN/ES sind Entwürfe).
- **Umgebung** (`useMockApi`, `apiBaseUrl`): `src/environments/`.

## Neue Seite anlegen
1. Komponente `src/app/features/<name>/<name>.page.ts` (default export).
2. Pfad in `RouteKey` ergänzen, Eintrag in `PAGES` mit `titleKey`, `descriptionKey` (und optional `nav`).
3. Übersetzungen in allen drei Sprachdateien. Der Routentest prüft Vollständigkeit und Längen.
