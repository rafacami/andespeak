# CLAUDE.md – Andespeak Expeditions Frontend

Angular-Frontend für einen Vermittler von Hochgebirgs-Expeditionen in Ecuador (Betreiber in der Schweiz).
Design und Seiten: siehe `design-system.md` (verbindlich). Bei Widersprüchen gilt das Design-System. Die Mockup-Bilder sind Richtung, nicht Pixelvorgabe: Fehler und Abschneidungen nicht nachbauen (Abschnitt 8 im Design-System).

## Ziel
Ein solides Frontend jetzt. Ein Backend (REST) wird später angehängt, **ohne Komponenten umzuschreiben**. Möglichst viel soll über Konfiguration steuerbar sein statt über verstreuten Code. Die Seite soll in Suchmaschinen so gut wie möglich gefunden werden (Abschnitt SEO).

## Stack & moderne Mittel
- Aktuelle Angular-Version, nur **Standalone Components** (keine NgModules).
- **Signals** für State (`signal`, `computed`, `effect` sparsam), `input()`/`output()`/`model()` statt Decorators, `inject()` statt Konstruktor-Injection.
- **Neuer Template-Control-Flow** (`@if`, `@for` mit `track`, `@switch`), `@defer` für schwere oder unterhalb des sichtbaren Bereichs liegende Teile.
- Zoneless Change Detection (`provideZonelessChangeDetection()`), sofern die installierte Version es unterstützt; sonst `OnPush` überall.
- Router mit `withComponentInputBinding()`, `withViewTransitions()`, `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`, funktionale Guards/Resolver.
- Reactive Forms (typed).
- TypeScript `strict: true`, kein `any`.
- SCSS mit CSS-Variablen; modernes CSS: Grid, Flex, `clamp()`, Container Queries, `aspect-ratio`, logische Eigenschaften (`margin-inline`), `:focus-visible`.
- Schriften self-hosted (`@fontsource/roboto`, `@fontsource/roboto-condensed`), kein Google-CDN.

### UI-Bibliotheken
- Standard: **eigene Komponenten** nach Design-System (`shared/ui`). Kein Angular Material, kein Bootstrap.
- Angular Material oder Angular CDK nur mit **gutem Grund**, z. B. Datumsauswahl für Buchungen, komplexe Dialoge, Tabellen oder schwierige Barrierefreiheits-Muster. Dann gezielt nur das nötige Teil verwenden (CDK bevorzugen), mit den Design-Tokens einfärben und den Grund im Commit oder in der PR-Beschreibung nennen. Im Zweifel nachfragen, bevor eine Bibliothek hinzukommt.
- Allgemein: keine neuen Abhängigkeiten ohne guten Grund.

## Responsive Design (Pflicht)
- **Mobile-first.** Zuerst 360px-Smartphone, dann grössere Breiten per `min-width`-Media-Queries/Container Queries.
- Alle Seiten müssen auf Smartphone, Tablet und Desktop schön aussehen, ohne horizontales Scrollen. Geprüft bei 360, 390, 768, 1024, 1440px.
- Touch-Ziele mindestens 44×44px, Formularschrift mindestens 16px.
- Fluide Typografie und Abstände ausschliesslich über die Tokens (`clamp()`).
- Navigation: unter 768px Burger-Menü (zugänglich: ARIA, Tastatur, Escape, Fokus).
- Breakpoints stehen einmalig in `_tokens.scss`/`_breakpoints.scss`, nicht verstreut.

## Konfiguration an einem Ort
- **`app.routes.ts` ist die einzige Quelle der Wahrheit für Seiten.** Jede Seite wird dort mit typisierten Metadaten definiert (`data`), alles Weitere wird daraus abgeleitet:
  ```ts
  export interface AppRouteData {
    titleKey: string;            // i18n-Schlüssel für <title>
    descriptionKey: string;      // i18n-Schlüssel für Meta-Description (Pflicht!)
    nav?: { labelKey: string; order: number; area: 'main' | 'footer' };
    hero?: { titleKey: string; subtitleKey?: string; image?: string };
    seo?: { ogImage?: string; noindex?: boolean; schema?: 'organization' | 'trip' };
  }
  export const PAGES: Routes = [
    { path: '',              pathMatch: 'full', loadComponent: () => import('./features/home/home.page'),
      data: { titleKey: 'home.title', descriptionKey: 'home.description',
              nav: { labelKey: 'nav.home', order: 0, area: 'main' } } satisfies AppRouteData },
    { path: 'expeditionen',  loadComponent: ..., data: { ... } },
    { path: 'zertifizierung', ... }, { path: 'ueber-uns', ... }, { path: 'kontakt', ... },
    { path: 'impressum', ... }, { path: 'datenschutz', ... },
    { path: '**', loadComponent: () => import('./features/not-found/not-found.page'),
      data: { ..., seo: { noindex: true } } },
  ];
  ```
- Header-Navigation, Footer-Links, Seitentitel, Meta-Tags, Hero-Texte und die Sitemap werden **aus diesen Routendaten erzeugt**. Neue Seite = ein Eintrag in `app.routes.ts` plus Seitenkomponente plus Übersetzungen. Kein Code in Header/Footer anfassen.
- Routenpfade: deutsche, sprechende Pfade für alle Sprachen (`/en/expeditionen` ist okay). Pfade als Konstanten, Links über eine `routerLink`-Hilfe/`RouteKey`-Enum, keine Pfad-Strings in Templates.
- Struktur der Routen:
  ```
  ''  → redirect auf Browser-Sprache (de/en/es), sonst de
  ':lang' (canMatch: Sprache gültig) → AppShellComponent (Header, <router-outlet>, Footer)
      → PAGES (alle Seiten lazy, loadComponent)
  '**' → NotFound
  ```
- **Eine App-Shell**: Header und Footer gehören **ausschliesslich** in `AppShellComponent` und sind damit auf jeder Seite identisch. Seitenkomponenten enthalten weder Header noch Footer.
- **`site.config.ts`**: Firmenname, Domain (Basis-URL), Kontaktdaten (E-Mail, Telefon, WhatsApp, Adresse), unterstützte Sprachen, Standardsprache, Social-Links, Standard-Share-Bild. Footer, Kontaktseite, Meta-Tags und strukturierte Daten lesen daraus. Keine Kontaktdaten in Templates oder Übersetzungen duplizieren.
- Umgebungsabhängiges (`useMockApi`, `apiBaseUrl`) in `environment.ts`.
- Design-Werte nur in `_tokens.scss`, keine Hex-Werte oder Pixelmasse in Komponenten.

## Struktur
```
src/app/
  app.config.ts  app.routes.ts  site.config.ts
  core/
    models/          // Expedition, ContactRequest ... (reine Interfaces)
    api/             // Repository-Interfaces + InjectionTokens
    data/            // Mock-Implementierungen (später http/)
    i18n/            // Transloco-Setup, Sprach-Service, Lang-Guard
    seo/             // SeoService (Title, Meta, Canonical, hreflang, JSON-LD) liest Routendaten
  shared/
    ui/              // Button, Card, FormField, SectionHeading, Icon, CertBadge ...
    layout/          // AppShell, Header, Footer, PageHero, LanguageSwitcher
  features/
    home/ expeditions/ certification/ about/ contact/ legal/ not-found/
src/assets/i18n/     // de.json, en.json, es.json
src/styles/          // _tokens.scss, _reset.scss, _typography.scss, styles.scss
public/              // robots.txt, Bilder, factsheets/, og-image
```
Regel: `features/*` nutzen `shared` und `core`, nie umgekehrt, und kennen sich untereinander nicht. Eine Komponente pro Ordner, Dateinamen kebab-case, Selektor-Präfix `ap-`, Seitenkomponenten enden auf `.page.ts`.

## SEO (hohe Priorität)
Ziel: so gut auffindbar wie technisch und inhaltlich möglich. **Ein bestimmtes Ranking lässt sich nicht garantieren**, es hängt auch von Inhalten, Konkurrenz und Verlinkung ab. Die Technik muss aber sauber sein.

**Technik**
- **SSR mit Prerendering von Anfang an** (`@angular/ssr`, alle Routen und Sprachen werden beim Build als fertiges HTML erzeugt). Reine Client-Seiten sind für Suchmaschinen deutlich schlechter. Keine direkten `window`/`document`-Zugriffe in Komponenten (nur über Angular-Abstraktionen oder mit Platform-Check).
- Pro Seite und Sprache **eigener, einzigartiger** `<title>` (max. ca. 60 Zeichen) und **Meta-Description** (ca. 140–160 Zeichen), beide aus den Übersetzungen über die Routendaten. Der Hauptbegriff steht vorne, die Marke hinten.
- `<link rel="canonical">` pro Seite, `hreflang`-Links für de/en/es plus `x-default` (Deutsch), `<html lang>` korrekt.
- Open-Graph- und Twitter-Card-Tags (Titel, Beschreibung, Bild 1200×630, URL, Locale) für schöne Link-Vorschauen.
- **Strukturierte Daten (JSON-LD)**: Organisation/Reisebüro mit Name, Logo, Kontakt, Adresse, Sprachen (aus `site.config.ts`); pro Expedition ein passender Typ (z. B. `TouristTrip`) mit Name, Beschreibung, Dauer. Nur wahre, sichtbare Angaben, keine erfundenen Bewertungen oder Sterne.
- **`sitemap.xml`** (aus den Routendaten beim Build erzeugt, alle Sprachen mit hreflang) und **`robots.txt`** (Verweis auf die Sitemap). 404-Seite mit `noindex` und korrektem HTTP-Status 404, wenn der Server es erlaubt.
- Saubere, sprechende URLs, keine Hash-Routen, Weiterleitung von Varianten (mit/ohne Slash) auf eine Version.
- **Geschwindigkeit (Core Web Vitals)**: Hero-Bild priorisiert, Bilder in modernen Formaten mit `srcset`, Schriften self-hosted mit `font-display: swap`, kleines JS-Bundle (lazy Routen, wenige Abhängigkeiten), kein Layout-Springen (feste `width`/`height`). Ziel: Lighthouse mobil ≥ 90 in Performance, SEO, Best Practices und Barrierefreiheit.
- Überschriften: genau eine H1 pro Seite mit dem Hauptthema, danach logisch H2/H3. Aussagekräftige Alt-Texte und Linktexte (nicht "hier klicken"). Interne Verlinkung zwischen Expeditionen, Zertifizierung und Kontakt.

**Texte (Basis, Deutsch; EN/ES sinngemäss übersetzen, nicht wörtlich keyword-stopfen)**
Schreibregeln: klar, ehrlich, konkret, für Menschen geschrieben, jede Seite hat ein eigenes Thema, kein Keyword-Stuffing, keine Übertreibungen oder nicht belegbaren Behauptungen.

| Seite | Title | Meta-Description |
|---|---|---|
| Home | Höhenbergsteigen in den Anden – Andespeak Expeditions | Private Expeditionen auf Cotopaxi und Chimborazo in Ecuador. Wunschtermin, lokale UIAGM/ASEGUIM-Bergführer und persönliche Beratung aus der Schweiz. |
| Expeditionen | Expeditionen Ecuador: Cotopaxi & Chimborazo – Andespeak | Cotopaxi Classic (5'897 m, 7 Tage) und Chimborazo Classic (6'263 m, 6 Tage): private Gipfelexpeditionen mit zertifizierten Bergführern. |
| Zertifizierung | Zertifizierte Bergführer in Ecuador – Andespeak | Unsere Bergführer sind IFMGA/UIAGM- und ASEGUIM-zertifiziert. So sorgen wir für Sicherheit und hohe Standards auf jeder Expedition. |
| Über uns | Über uns: Ihr Partner für Anden-Expeditionen – Andespeak | Andespeak Expeditions verbindet Sie mit lokalen Bergführern in Ecuador: massgeschneiderte Expeditionen, flexible Termine, persönliche Betreuung. |
| Kontakt | Kontakt & Anfrage für Ihre Expedition – Andespeak | Anfrage für Ihre Expedition in Ecuador: Wir melden uns innerhalb von 24 Stunden. Per Formular, E-Mail oder WhatsApp. |

Die Aussagen zu Zertifizierungen, Reaktionszeit ("24 Stunden") und Standort müssen vom Auftraggeber bestätigt sein (`TODO(content)`), bevor die Seite live geht.

**Nach dem Livegang (nicht Teil des Codes, Hinweis an den Auftraggeber)**: Google Search Console und Bing Webmaster Tools einrichten, Sitemap einreichen; Google-Unternehmensprofil anlegen; echte Inhalte (Erfahrungsberichte, Tourenbeschreibungen, ggf. Blog) und Verlinkungen aufbauen. Das bringt für das Ranking oft mehr als jede Technik.

## Backend-Bereitschaft (wichtig)
- Komponenten sprechen **nie** HTTP und lesen nie direkt JSON. Sie nutzen ausschliesslich Repository-Interfaces:
  ```ts
  export interface ExpeditionRepository {
    list(lang: Lang): Observable<Expedition[]>;
    get(slug: string, lang: Lang): Observable<Expedition | undefined>;
  }
  export interface ContactRepository {
    submit(req: ContactRequest): Observable<ContactResult>;
  }
  export const EXPEDITION_REPOSITORY = new InjectionToken<ExpeditionRepository>('EXPEDITION_REPOSITORY');
  export const CONTACT_REPOSITORY = new InjectionToken<ContactRepository>('CONTACT_REPOSITORY');
  ```
- Jetzt: `Mock*Repository` (Daten in TS-Dateien, kleines `delay()`; Kontaktformular loggt und liefert Erfolg).
- Später: `Http*Repository` schreiben und in `app.config.ts` über `environment.useMockApi` austauschen. Basis-URL aus `environment.apiBaseUrl`. Beim Prerendering müssen Expeditionsdaten zur Build-Zeit verfügbar sein (Mock jetzt, später Backend-Abruf beim Build oder SSR zur Laufzeit).
- Models getrennt von DTOs, ein Mapper pro Repository.
- Ladezustände in Views: loading / error / empty / data (auch wenn Mocks sofort liefern).
- HTTP-Interceptor (Basis-URL, Fehler) nur als leeres Gerüst, erst aktiv mit Backend.
- Keine Secrets im Frontend.

## Mehrsprachigkeit
- Sprachen: **de (Standard), en, es** (Liste in `site.config.ts`). Bibliothek: **Transloco**, Übersetzungen lazy geladen, mit SSR/Prerendering kompatibel konfigurieren.
- Alle sichtbaren Texte in `assets/i18n/<lang>.json`, Schlüssel nach Feature (`home.hero.title`). Keine hartkodierten Texte in Templates.
- Sprache im URL-Präfix (`/de/...`). Sprachumschalter wechselt die Sprache und behält die aktuelle Seite bei.
- `<html lang>`, `<title>`, Meta-Description, Canonical und hreflang bei Sprach- und Routenwechsel setzen (aus Routendaten).
- Expeditionsinhalte kommen über das Repository bereits lokalisiert (`lang`-Parameter).
- Zahlen und Höhen mit `Intl.NumberFormat` je Sprache (CH-Deutsch: 5'897 m).
- Anrede **Sie**. Schweizer Rechtschreibung: kein "ß", sondern "ss". EN/ES vorerst als Entwurf kennzeichnen, vor Livegang prüfen lassen.

## Kontaktformular
- Typed Reactive Form. Pflicht: Vorname, Nachname, E-Mail, Nachricht. Optional: Telefon. Select "Gewünschte Expedition".
- Übersetzte Validierungsmeldungen nach Blur/Submit, Button beim Senden deaktiviert, Erfolg-/Fehlerzustand.
- Honeypot-Feld. Absenden nur über `ContactRepository`.
- Datenschutz-Hinweis/Checkbox vorsehen (Link auf Datenschutzseite).

## Barrierefreiheit
Semantisches HTML (`header`, `nav`, `main`, `footer`), Skip-Link, sichtbare Fokuszustände, Kontrast AA, Alt-Texte, `prefers-reduced-motion` beachten. Barrierefreiheit hilft auch dem SEO.

## Qualität
- ESLint (angular-eslint) + Prettier. `ng build` (inkl. Prerendering) und `ng lint` fehlerfrei.
- Tests: Repositories (Mock), Formularvalidierung, Routen-Konfiguration (jede Seite hat Titel und Meta-Description, beide einzigartig und in Längenlimit), SeoService, Shared-UI.
- Lighthouse-Prüfung vor Abschluss (siehe SEO, Ziel ≥ 90).
- Kleine, thematisch getrennte Commits.

## Arbeitsreihenfolge
1. ✅ Projekt mit SSR/Prerendering, Tokens, globale Styles, i18n und `site.config.ts`.
2. ✅ `app.routes.ts` mit allen Seiten (zunächst Platzhalterkomponenten) und `AppShell` mit Header/Footer, Burger-Menü, Sprachumschalter.
3. ✅ `SeoService` (Title, Meta, Canonical, hreflang, Open Graph, JSON-LD), Sitemap- und robots-Erzeugung.
4. ✅ Shared-UI (Button, Card, FormField, Icon, PageHero, CertBadge ...).
5. ✅ Repositories mit Mock-Daten.
6. ✅ Seiten: Home, Expeditionen, Zertifizierung, Über uns, Kontakt, rechtliche Seiten, 404.
7. ✅ Responsive-Prüfung auf allen Breiten, Barrierefreiheit, SEO-Prüfung (Lighthouse), Lint, Build.

## Projektstand & Notizen (von Claude laufend gepflegt)
**Anweisung an Claude:** Diesen Abschnitt, die Häkchen (✅) in der Arbeitsreihenfolge und die «Offenen Punkte» unten **selbständig und ohne Aufforderung** aktuell halten. Aktualisieren, sobald:
- ein Schritt der Arbeitsreihenfolge abgeschlossen ist (✅ setzen, «Aktueller Stand» anpassen),
- im Gespräch eine Entscheidung fällt, ein Thema zurückgestellt wird oder ein neuer offener Punkt entsteht,
- ein offener Punkt geklärt ist (dann streichen oder als erledigt vermerken).

Regeln: knapp, mit Datum (JJJJ-MM-TT), nur Projektwissen, das nicht schon aus Code oder Git-Log hervorgeht. Die Änderung an `CLAUDE.md` in den passenden thematischen Commit aufnehmen oder als eigenen `docs:`-Commit, wenn Commits erlaubt sind; sonst im Arbeitsbaum lassen und erwähnen. Am Ende einer Antwort kurz sagen, was hier geändert wurde.

**Aktueller Stand** (2026-12-02): Arbeitsreihenfolge 1–7 erledigt. Weiter geht es mit den «Offenen Punkten» (Inhalte, Fotos, Domain, Hosting) und später den Http-Repositories.

**Zurückgestellt / Notizen**
- 2026-12-02 Prüfung (Schritt 7): Lighthouse mobil auf allen 21 Seiten (lokaler Produktions-Build, ohne Fotos) Performance 99–100, Barrierefreiheit, Best Practices und SEO je 100, CLS 0. Kein horizontales Scrollen bei 360/390/768/1024/1440, axe-core ohne Befunde, Touch-Ziele ≥ 44 px. Nach echten Fotos und auf dem echten Hosting erneut messen. Kritisches CSS-Inlining (Beasties) ist in `angular.json` abgeschaltet: Es zeichnete die Seite zuerst mit unvollständigem CSS und verursachte Layout-Sprünge; das globale CSS ist nur ca. 5 kB. Ersatzschriften mit `size-adjust` in `_font-fallbacks.scss` verhindern Sprünge beim Laden der Webfonts (bei Schriftwechsel neu messen). Header einzeilig erst ab xl (1280 px), darunter zweizeilig; Kontaktkarten dreispaltig ab xl.
- 2026-12-02 Home-Hero nach `design/mockups/home.jpg`: KI-Bild aus `design/hero/home/` (zwei Ausschnitte, Marine-Himmel) liegt in `public/images/hero/`, Quellen in `features/home/home-hero-image.ts` (dort steht der md-Breakpoint als Literal, weil HTML-`media` keine Sass-Variablen kennt). Unter dem Text ist das Foto per `mask-image` unsichtbar (Kontrast), danach Verlauf Creme → Marine. Button auf dem Foto, Expeditionskarten überlappen den unteren Rand, ihre H2 ist nur für Screenreader sichtbar. TODO(content): durch ein echtes Foto ersetzen.
- 2026-12-03 Lighthouse nachgemessen (mit Hero-Foto und Kartenbildern, lokaler Produktions-Build, mobil): alle 21 Seiten 100/100/100/100, LCP max. 1,8 s (Home), CLS 0 – ausser `/en/ueber-uns` mit CLS 0.013 (reproduzierbar): Beim Nachladen von Roboto Condensed bricht der englische Text anders um. Bewusst nicht korrigiert (weit unter 0.1, Anpassen der Ersatzschrift könnte andere Seiten verschlechtern).
- 2026-12-02 Expeditionsbilder: quadratische KI-Bilder aus `design/cards/expeditions/` in `public/images/expeditions/`. Pfade, Formate (AVIF/WebP, JPG-Fallback) und übersetzte Alt-Texte stehen in den Mock-Daten (`cardImage()`), nicht im Template. `ImageAsset.sources` (neu) rendert die Karte als `<picture>`. NgOptimizedImage ist dort entfernt, weil `ngSrcset` ohne Bild-Loader nicht funktioniert. Die erste Karte auf «Expeditionen» lädt sofort, alle anderen lazy. TODO(content): echte Fotos.
- 2026-12-03 Zertifizierung: KI-Foto (Bergführer auf Gletscher) aus `design/cards/certification/` in `public/images/certification/`, Quellen und `sizes` in `features/certification/certification-image.ts`. Ausschnitte je Breite im SCSS (mobil 1:1, damit die Figur ganz bleibt; sm 4:3; ab md 4:5 sticky). Lighthouse mobil 99/100/100/100, LCP 2,0 s (das Foto). TODO(content): echtes Foto.
- 2026-12-03 Factsheets: PDFs liegen als `public/factsheets/<slug>-<lang>.pdf`, Pfad pro Sprache in `translations.<lang>.factsheetPath` der Mock-Daten. Fehlt die Sprache, verlinkt die Karte das deutsche PDF und nennt die Sprache im Button («PDF fact sheet (German)», `hreflang`). Vorhanden: Cotopaxi und Chimborazo Classic, je DE. Die gelieferten PDFs (Druck aus Firefox) hatten als Titel einen lokalen Dateipfad bzw. gar keinen. Per pypdf gesetzt: «<Name> – Factsheet», Autor Andespeak Expeditions, `Lang` de-CH. Bei neuen PDFs gleich vorgehen. 2026-12-07: Quelle der PDFs sind die HTML-Fassungen in `design/factsheets/` (bewusst nicht in `public/`, sonst wären sie auf der Website erreichbar), die der User bearbeitet und dann als PDF druckt. Deren Inhalte stammen aus den Originalen des lokalen Partners in `gotrekk-ecuador/` (spanische DOCX-Programme: Cotopaxi 7 Tage, Chimborazo 7 Tage, Combo 8 und 10 Tage, dazu drei Cotopaxi-Fotos, auf die die HTML-Dateien mit `../../gotrekk-ecuador/` verweisen; Logo aus `design/logo/`). Das Chimborazo-Factsheet zeigt bisher Cotopaxi-Fotos, ein Chimborazo-Foto fehlt. Grösse 4,6 MB (Cotopaxi) und 2,7 MB (Chimborazo) für je 2 Seiten, verkleinern wäre gut. TODO(content): Das Chimborazo-PDF nennt 9 Tage / 8 Nächte, Website und Design-System 6 Tage (Auftraggeber fragen).
- 2026-12-03 Combo: «Cotopaxi & Chimborazo Combo», 10 Tage, Höhe auf der Karte = höherer Gipfel (6'263 m). Name, Dauer und Ablauf stammen aus dem Factsheet, Kurztext und Highlights habe ich daraus abgeleitet. TODO(content): vom Auftraggeber bestätigen lassen, Foto fehlt (Platzhalter). Die Meta-Description von «Expeditionen» nennt jetzt alle drei, ohne Dauer (Chimborazo strittig). Abweichung vom Tabellentext oben. Startseite: Karten ab lg in einer Zeile (`auto-fit`), Karten gleich hoch, Buttons unten bündig. Im Combo-PDF fallen auf: Du-Form (Website: Sie), ein «ß» in «anschließend» (S. 1; die anderen PDFs und die Website haben keins), «Zwei Fünftausender-Gipfel», obwohl der Chimborazo über 6'000 m hoch ist, und unter «Impressionen vom Chimborazo» die Bildunterschrift «Gipfelglück auf 5.897 m», also die Höhe des Cotopaxi.
- 2026-12-02 Seiten: Fotos fehlen sonst überall (auf «Über uns» erscheint das Fotoraster erst, wenn `photos` Einträge hat). «Lawinenkunde» ist im Zertifizierungstext bewusst weggelassen, bis der Auftraggeber bestätigt (Offener Punkt 1). Der Button «Unsere Standards kennenlernen» führt laut Design-System zur Kontaktseite. Expeditionskarten verlinken mit `?expedition=<slug>` auf das Formular, das die Expedition vorauswählt. Impressum und Datenschutzerklärung sind Entwürfe aus `site.config.ts` mit `TODO(content)` (Offener Punkt 3, rechtlich prüfen lassen). Das Kontaktformular versendet mit dem Mock nichts. Ein Honeypot-Treffer zeigt Erfolg, ohne zu senden.
- 2026-12-02 Daten: Die Repositories wählt `core/data/provide-data.ts`. Bei `useMockApi: false` bricht der Start mit einer klaren Meldung ab, bis es Http-Repositories gibt. Der `apiInterceptor` ist ein Gerüst und noch nicht registriert. Die Combo-Expedition (`cotopaxi-chimborazo-combo`) ist seit 2026-12-03 veröffentlicht. Nach dem Prerendering übernimmt der Browser die Expeditionen aus dem TransferState (`TransferStateExpeditionRepository`), ohne erneut zu laden und ohne Sprung in den Ladezustand. Seiten laden Daten über `loadForLang()` (loading/error/data, lädt beim Sprachwechsel neu). JSON-LD `TouristTrip`: schema.org kennt für Trips keine Dauer, die Dauer steht deshalb nur sichtbar auf der Karte. `@id`/`url` zeigen auf `/expeditionen#<slug>`, die Karte trägt die passende ID.
- 2026-12-02 Shared-UI: Icons sind eigene Linienzeichnungen in `shared/ui/icon/icons.ts`. Das WhatsApp-Icon ist bewusst kein Markenlogo. `FormField` + `apFieldControl` zeigen Fehler erst nach Blur, beim Absenden `form.markAllAsTouched()` aufrufen. Labels stehen sichtbar über dem Feld statt im Feld wie im Mockup (Barrierefreiheit). Die Datenschutz-Checkbox nutzt `ap-checkbox-field`. `PageHero` liest `data.hero` aus der Route und rendert die H1. Ohne `hero.image` zeichnet er ein SVG-Panorama als Platzhalter. Das Model `core/models/expedition.ts` ist vorläufig und wird in Schritt 5 bei Bedarf angepasst. Höhen und Dauer formatiert die Pipe `apUnit` (Intl, de-CH ergibt 5'897 m).
- 2026-12-02 SEO: `SeoService` hängt über eine eigene `TitleStrategy` am Router (`core/seo/provide-seo.ts`), Seiten müssen nichts aufrufen. `sitemap.xml`, `robots.txt` und `404.html` erzeugt `scripts/postbuild-seo.mjs` nach `npm run build` aus den vorgerenderten Seiten (Canonical/hreflang/noindex). Nur `npm run build` löst es aus, nicht `ng build`. `sitemapPriority` wurde entfernt: Google ignoriert `<priority>`, und die Routen lassen sich in Node nicht ohne Angular-Compiler importieren. `/` (Sprachauswahl) ist `noindex`. Kanonische URLs ohne abschliessenden Slash. JSON-LD aus Seitendaten (`TouristTrip`) setzt die Seite über `SeoService.setPageStructuredData`, getrennt vom JSON-LD der Routendaten. Das Share-Bild `/og-image.jpg` fehlt noch (Offener Punkt 2).
- 2026-11-26 Logo: Der Auftraggeber hat ein transparentes PNG (511×511) geliefert, es liegt als Quelle in `design/logo/andespeak-logo.png`. Die Dateien `public/images/logo-{80,160,240}.webp` werden daraus erzeugt (`design/logo/export-logo.cjs`). Das alte JPG mit dem Zuschnitt ist entfernt. Ein SVG wäre noch schöner, ist aber nicht nötig.
- 2026-12-02 Favicons: eigenes Design (Berg mit Kondor auf Blau, ohne Siegel) in `design/favicon/`, vom User geliefert. `public/favicon.ico`, `icon-192.png` und `apple-touch-icon.png` erzeugt `design/favicon/export-favicons.cjs` (reines Node, ohne `sharp`, weil die Firmen-Registry `npx sharp` nicht ausliefert).

## Do / Don't
- Do: Platzhaltertexte mit `TODO(content)` markieren.
- Do: bei unklarem Inhalt nachfragen statt erfinden (besonders Fakten zu Zertifizierungen).
- Don't: Mockup-Fehler übernehmen (siehe `design-system.md`, Abschnitt 8).
- Don't: Header/Footer in Seiten, Pfade als Strings in Templates, Texte oder Kontaktdaten hartkodieren.
- Don't: Keyword-Stuffing, erfundene Bewertungen oder Behauptungen in Texten und strukturierten Daten.

## Offene Punkte (vom Auftraggeber)
1. Inhalte: Combo-Texte bestätigen (und PDF-Korrekturen), "Individuell", Lawinenkunde (passt es?), Aussagen zu IFMGA/UIAGM/ASEGUIM, "Antwort in 24 Stunden".
2. Domain (für Canonical, Sitemap, hreflang), echte Fotos, Share-Bild, Factsheet-PDFs (fehlen: EN/ES), Dauer Chimborazo (PDF 9 Tage, Website 6 Tage, Original des Partners 7 Tage), Foto vom Chimborazo für das Factsheet, Erlaubnis für Zertifikats-Logos.
3. Endgültige Kontaktdaten, Impressum und Datenschutz (Schweizer DSG, ggf. DSGVO).
4. Echte Farben und Schriften aus dem Design (Tokens anpassen).
5. Übersetzer/Prüfung für EN und ES.
6. Hosting, das Prerendering/SSR unterstützt. Anforderungen: `404.html` mit Status 404 für unbekannte Pfade, `/x/` per 301 auf `/x` (ohne Slash), idealerweise `/` per 301 auf `/de`.
