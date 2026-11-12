# Andespeak Expeditions – Design-System & Seitenspezifikation

Quelle: 5 Gemini-Mockups (Home, Expeditionen + Über uns mobil, Über uns Desktop, Kontakt Desktop, Zertifizierung Desktop).
Die Mockups sind teils abgeschnitten und fehlerhaft: sie sind **Richtung, nicht Pixelvorgabe**. Fehlendes sinnvoll ergänzen, Fehler korrigieren (Abschnitt 8).
Alle Werte sind geschätzt und stehen zentral in `src/styles/_tokens.scss`. Änderungen (z. B. die echten Farben) nur dort.

## 1. Charakter
Hochwertig, ruhig, vertrauenswürdig, "Alpin-Expedition". Warmes Papier-Cremeweiss, tiefes Marineblau, Gold als Akzent. Viel Luft, klare Karten, grosse fette Überschriften. Keine verspielten Effekte.

## 2. Design-Tokens

```scss
:root {
  // Farben
  --color-bg:            #F6F2E9; // Seitenhintergrund (Creme/Papier)
  --color-surface:       #FBF8F1; // Karten, Header
  --color-primary:       #14264A; // Marineblau: Text, Buttons, Footer, Inputs
  --color-primary-hover: #1D3560;
  --color-on-primary:    #FFFFFF;
  --color-accent:        #B8935A; // Gold: Icons, Rahmen, Hervorhebung
  --color-accent-strong: #C9A35F; // Gold auf Marineblau (Submit-Text)
  --color-border:        #D9C9A8; // dünne Kartenrahmen
  --color-text:          #14264A;
  --color-text-muted:    #4A5570;
  --color-error:         #B3261E;

  // Typografie (fluid, mobile-first)
  --font-heading: 'Roboto', system-ui, sans-serif;           // 700
  --font-body:    'Roboto Condensed', 'Roboto', sans-serif;  // 400/700
  --fs-h1: clamp(1.75rem, 1.2rem + 2.8vw, 3.5rem);
  --fs-h2: clamp(1.5rem, 1.1rem + 1.8vw, 2.5rem);
  --fs-h3: clamp(1.25rem, 1.1rem + .8vw, 1.5rem);
  --fs-body: clamp(1rem, .95rem + .25vw, 1.125rem);
  --fs-nav: 1rem;

  // Abstände (8px-Raster, fluid für Sektionen)
  --space-1: .25rem; --space-2: .5rem; --space-3: 1rem;
  --space-4: 1.5rem; --space-5: 2rem; --space-6: 3rem;
  --space-section: clamp(2rem, 1.5rem + 3vw, 4.5rem);

  // Form
  --radius-sm: 8px;   // Buttons, Inputs
  --radius-md: 14px;  // Karten, Bilder
  --radius-lg: 20px;  // Seitencontainer
  --shadow-card: 0 4px 14px rgb(20 38 74 / .12);
  --border-card: 1px solid var(--color-border);

  --container-max: 1200px;
  --tap-target: 44px; // Mindestgrösse für Touch
}
```
Schriften self-hosten (Datenschutz), nicht von Google-CDN laden. Dunkelmodus: nicht vorgesehen.

## 3. App-Shell (auf JEDER Seite identisch)
Header, Hauptbereich und Footer gehören zur Shell-Komponente (`AppShellComponent`). Seiten rendern nur ihren Inhalt im `<router-outlet>`. **Kein Footer oder Header in Seitenkomponenten.** Footer und Header bekommen Texte und Kontaktdaten aus der zentralen Site-Konfiguration.

**Header** (sticky, `--color-surface`)
- Links: Wortmarke "ANDESPEAK EXPEDITIONS" (Roboto 700, Versalien).
- Navigation: Expeditionen · Zertifizierung · Über uns · Kontakt. Wird aus der Routen-Konfiguration erzeugt (siehe CLAUDE.md).
- Rechts: rundes Logo-Siegel (80px Desktop, 48–56px mobil), Sprachumschalter DE | EN | ES.
- Aktiver Link: marineblauer Pill mit weisser Schrift (die Gold-Unterstreichung im Kontakt-Mockup ist eine Abweichung, **Pill überall**).
- Unter 768px: Burger-Menü mit Vollbreiten-Panel, Links mindestens `--tap-target` hoch, Schliessen bei Navigation und Escape, korrekte ARIA-Attribute.

**Footer** (identisch auf allen Seiten): voller Streifen `--color-primary`, weisse Schrift, zentriert "**E-Mail:** … | **Tel:** …". Mobil untereinander statt nebeneinander. Platz für Impressum/Datenschutz-Links vorsehen (Routen anlegen, Inhalt später).

**Seiten-Hero** (Über uns, Kontakt): schmaler Banner mit Bergpanorama, H1 (Versalien, fett), Unterzeile. Als wiederverwendbare Komponente `PageHero`.

**Seitencontainer**: Inhalt zentriert, max. `--container-max`, seitlicher Innenabstand mobil mindestens 16px.

## 4. Komponenten

| Komponente | Beschreibung |
|---|---|
| `Button` primary | Marineblau, weisse Schrift, `--radius-sm`, Padding 12×24, mindestens `--tap-target` hoch, Hover/Fokus sichtbar. |
| `Button` download | wie primary, Download-Icon links ("PDF-Factsheet"). |
| `ExpeditionCard` | Rahmen+Schatten. Bild (quadratisch, `--radius-md`), Titel (H3), Dauer/Höhe, Highlights-Liste, Factsheet-Button. Layout über Container Queries: schmal = Bild oben, breit = Bild links. |
| `FeatureTile` | Karte mit Gold-Linienicon und fettem Titel (Lokale Expertise, Individuelle Betreuung, Authentische Erlebnisse). |
| `ValueItem` | Icon, Versal-Titel, Untertitel in Klammern, ohne Karte. |
| `CertBadge` | Logo/Icon, Versal-Titel (z. B. ASEGUIM) und Kurzbeschreibung (Zertifizierung). |
| `ContactInfoCard` | Karte: Icon links, Titel, Wert (E-Mail, WhatsApp/Tel, Adresse). Mailto/tel/WhatsApp-Links. |
| `PhotoGrid` | 2×2 Fotos mit `--radius-md`, mobil ebenfalls 2×2. |
| `FormField` | Marineblau gefüllt, Gold-Rand 1px, weisse Eingabe, Label für Screenreader sichtbar oder `aria-label`. Fehler: `--color-error` + Meldung. Schriftgrösse ≥16px (verhindert Zoom auf iOS). |
| `SectionHeading` | zentrierte H2. |

Icons: einheitlicher Gold-Linienstil als SVG (Helm, Handschlag, Kamera, Uhr, Pin, Hand mit Herz, Umschlag, Telefon, WhatsApp, Gebäude, Download, Auszeichnung). Eine `Icon`-Komponente mit Sprite oder Inline-SVG, Farbe `--color-accent`.

## 5. Seiten

### Home (`/:lang`)
1. Hero: Bergbild (Chimborazo/Vulkan) auf Creme→Marine-Verlauf. H1 "Höhenbergsteigen in den Anden", Unterzeile "High Altitude Expeditions Ecuador", Text "Ihr Wunschdatum, Ihre Privat-Expedition – professionell geführt von lokalen UIAGM/ASEGUIM-Bergführern.", CTA "Zu den Expeditionen". Text muss auf dem Bild lesbar bleiben (Overlay/Verlauf), mobil Bild nicht abschneiden: Gipfel im Fokus (`object-position`).
2. Darunter zwei `ExpeditionCard` (Cotopaxi, Chimborazo). Mobil untereinander, Desktop nebeneinander.

### Expeditionen (`/:lang/expeditionen`)
- H1 "Unsere Hochgebirgs-Expeditionen"
- `ExpeditionCard`-Liste aus dem Repository:
  - Cotopaxi Classic (5'897 m, 7 Tage): Gipfelsturm, Stufen-Akklimatisierung, Fünftausender-Einstieg
  - Chimborazo Classic (6'263 m, 6 Tage): Höchster Punkt Ecuadors, Anspruchsvoller Gipfel, Private Gruppenführung
  - **Combo-Expedition** (im Mockup abgeschnitten, Name aus dem Kontaktformular abgeleitet): Platzhalter mit `TODO(content)`.
  - "Individuell" ist keine Karte, sondern ein Hinweis mit Link zum Kontakt.

### Zertifizierung (`/:lang/zertifizierung`)
Zweispaltig: links grosses Foto (Bergführer auf Gletscher, `--radius-md`), rechts H1 "Unsere Bergführer: International zertifizierte Professionalität", drei Textabsätze, dann drei `CertBadge` (IFMGA/UIAGM, ASEGUIM, siehe Korrektur in Abschnitt 8), CTA-Button "Unsere Standards kennenlernen" (führt zur Kontaktseite, solange es keine eigene Standards-Seite gibt). Mobil: Foto oben, Text, Badges untereinander, Button volle Breite.
Inhalt (sinngemäss): Sicherheit hat höchste Priorität, ausschliesslich professionelle Bergführer; Lizenzen der IFMGA/UIAGM und lokale Zertifizierung der ASEGUIM; hohe Standards bei Sicherheit, Eisklettern, Rettungstechnik und Risikomanagement. Alles übersetzbar über die Sprachdateien.

### Über uns (`/:lang/ueber-uns`)
- `PageHero`: "Hinter Andespeak: Leidenschaft für die Anden" / "Wir sind die lokale Brücke zu Ihren Träumen am Berg".
- Desktop zweispaltig: links `PhotoGrid` (4 Teamfotos), rechts 3 Absätze (Gründungsidee, zertifizierte Guides, Flexibilität/Betreuung). Darunter 3 `FeatureTile`.
- Mobil: Fotos oben, Text, Tiles untereinander.

### Kontakt (`/:lang/kontakt`)
- `PageHero`: "Ihre Expedition startet hier: Kontakt" / "Wir beraten Sie persönlich und individuell für Ihr Abenteuer am Berg".
- Links Einleitungstext, rechts Formular: Vorname, Nachname, E-Mail, Telefon (optional), Nachricht, Select "Gewünschte Expedition" (Cotopaxi, Chimborazo, Combo, Individuell), Button "Jetzt Anfrage senden" (Goldschrift auf Marine). Mobil einspaltig, Formular unter dem Text.
- Darunter 3 `ContactInfoCard` (E-Mail, WhatsApp/Tel, Postadresse), mobil untereinander.

### Weitere Routen (Gerüst, Inhalt später)
`/:lang/impressum`, `/:lang/datenschutz`, 404-Seite (`**`).

## 6. Responsive (mobile-first)
- Zuerst für 360px Breite entwerfen, dann erweitern. Breakpoints: 480 / 768 / 1024 / 1280, nur wo das Layout es braucht.
- Kein horizontales Scrollen auf keiner Breite. Bilder `max-width: 100%`, `height: auto`.
- Touch-Ziele mindestens 44×44px, genug Abstand zwischen Links.
- Fluide Schrift und Abstände über `clamp()` (Tokens). Layouts mit CSS Grid/Flex, `gap`, `minmax()`, `auto-fit`.
- Zweispaltige Bereiche wechseln unter 768px auf einspaltig.
- Container Queries für Karten, damit sie in jedem Umfeld stimmen.
- Beim Testen: 360, 390, 768, 1024, 1440px.

## 7. Bilder
- Echte Fotos später: pro Bild `width`/`height`, `NgOptimizedImage`, `srcset` (mehrere Breiten), WebP/AVIF.
- Hero: eager laden und `fetchpriority="high"`. Alles andere lazy.
- Immer sinnvolle Alt-Texte (übersetzt). Dekorative Bilder `alt=""`.
- Mockup-Bilder sind KI-generiert und teils abgeschnitten: nur als Platzhalter nutzen, nicht beschneiden, um Fehler nachzubauen.

## 8. Fehler & Inkonsistenzen in den Mockups (korrigieren, nicht übernehmen)
- "Ueber uns" und "Über uns" gemischt: überall **"Über uns"** (Route `/ueber-uns`).
- Worttrennung "ge-geführt" im Home-Text: korrekt "geführt".
- Interne Anweisung "(keine Namen, nur Qualifikation)" im Über-uns-Text: **entfernen**.
- Das Logo-Siegel ist in mobilen Mockups verzerrt: echte Logo-Datei verwenden.
- Doppelte Navigation in den Desktop-Mockups ist ein Darstellungsfehler: nur eine Navigation.
- Aktiver Link wechselt zwischen Pill und Unterstreichung: **Pill**.
- Footer fehlt auf Home, Expeditionen und Zertifizierung: **überall derselbe Footer** (Shell).
- Du/Sie gemischt: überall **Sie**.
- Schweizer Rechtschreibung: kein "ß" ("Lawinenkunde" bleibt, aber "Verantwortung", "Strasse", "gross" mit ss), Zahlen mit Hochkomma (5'897 m). Die Mockups nutzen Punkt (5.897) und ß.
- Zertifizierung: "IFMGA" und "UIAGM" sind dieselbe Organisation (englischer bzw. französischer Name). Das Mockup führt sie teils doppelt und teils getrennt auf: **einen** Eintrag "IFMGA / UIAGM" und einen Eintrag "ASEGUIM". Die UIAGM ist international, nicht "European Certification-body". Tippfehler "Certifiication" und gemischte Sprachen (englische Beschreibungen in deutschem Text) in Übersetzungen sauber lösen.
- Zertifizierung nennt "Lawinenkunde": bei Vulkan- und Gletscherexpeditionen in Ecuador prüfen, ob das passt. Vom Auftraggeber bestätigen lassen.
- Platzhalter vor Livegang bestätigen: Telefon "+41 XX XXX XX XX", E-Mail info@andespeak-expeditions.com, Adresse Bahnhofstrasse 1, 8001 Zürich.
- Bilder sind KI-generiert (Teams, Gipfel, Bergführer): durch eigene Fotos ersetzen. Echte Zertifikats-Logos nur mit Erlaubnis der Organisationen verwenden.
- Faktenaussagen wie "weltweit anerkannte Lizenzen" und "UIAGM/ASEGUIM-Bergführer" müssen der Realität entsprechen, bevor sie live gehen.
