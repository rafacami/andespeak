# Expeditions-Karten: Gipfelbilder (quadratisch 1:1)

Originale (Quellen): `cotopaxi.jpg`, `chimborazo.jpg` (KI-Bilder, TODO(content): durch echte Fotos ersetzen).

Exporte, kopiert nach `public/images/expeditions/`:
expedition-cotopaxi-{320,480,640,780}.{avif,webp} + -640.jpg (Fallback)
expedition-chimborazo-{320,480,640,780}.{avif,webp} + -640.jpg (Fallback)

## Umsetzung

- Pfade, Formate und übersetzte Alt-Texte stehen in den Mock-Daten
  (`core/data/mock/expeditions.mock-data.ts`, Funktion `cardImage()`), nicht im Template.
- `ExpeditionCard` rendert daraus ein `<picture>` mit AVIF/WebP-Quellen und JPG-Fallback.
- `sizes` (in `expedition-card.ts`): `(min-width: 768px) 400px, calc(100vw - 4rem)`
  (mobil: Bildschirmbreite minus Seitenrand und Kartenpolster).
- Darstellung: gestapelt 3:2 (`object-fit: cover`), ab Kartenbreite sm (480 px) Bild links im Format 1:1.
- Die erste Karte auf «Expeditionen» lädt sofort (`priority`), alle anderen lazy.
