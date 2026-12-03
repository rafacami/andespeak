# Zertifizierung: Bergführer-Foto (4:5 Hochformat, 896x1120)

KI-Bild, TODO(content): durch ein echtes Foto der Bergführer ersetzen.

Exporte, kopiert nach `public/images/certification/`:
zertifizierung-guides-{320,480,640,896}.{avif,webp} + -640.jpg (Fallback)

## Umsetzung

- Pfade, Formate und `sizes`: `features/certification/certification-image.ts`.
  `sizes`: `(min-width: 1280px) 530px, (min-width: 768px) 42vw, calc(100vw - 2rem)`.
- Alt-Text in den Sprachdateien (`certification.imageAlt`).
- Oben auf der Seite: nicht lazy, `fetchpriority="high"` (LCP).
- Ausschnitte (`certification.page.scss`):
  - mobil 1:1, `object-position: 60% 80%` (ganze Figur sichtbar)
  - ab sm (480 px) 4:3, `object-position: 60% 30%` (Oberkörper)
  - ab md (768 px) ganzes Hochformat 4:5 links neben dem Text, sticky
