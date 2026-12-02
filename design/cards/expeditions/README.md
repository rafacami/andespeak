# Expeditions-Karten: Gipfelbilder (quadratisch 1:1)

Ablage: `public/images/expeditions/`
Dateien: expedition-cotopaxi-{320,480,640,780}.{avif,webp} + -640.jpg (Fallback)
         expedition-chimborazo-{320,480,640,780}.{avif,webp} + -640.jpg (Fallback)

## Template (in ExpeditionCard)

<picture>
  <source type="image/avif"
    srcset="images/expeditions/expedition-{{ slug }}-320.avif 320w, images/expeditions/expedition-{{ slug }}-480.avif 480w,
            images/expeditions/expedition-{{ slug }}-640.avif 640w, images/expeditions/expedition-{{ slug }}-780.avif 780w"
    sizes="(min-width: 768px) 450px, 100vw">
  <source type="image/webp"
    srcset="... gleiche Liste mit .webp ..." sizes="(min-width: 768px) 450px, 100vw">
  <img src="images/expeditions/expedition-{{ slug }}-640.jpg" width="780" height="780"
       [alt]="expedition.imageAlt" loading="lazy" decoding="async">
</picture>

Auf der Home-Seite liegen die Karten unter dem Hero und sind meist unterhalb des sichtbaren Bereichs: lazy laden.
Bildpfade und Alt-Text gehören ins Repository (Feld `image` und `imageAlt` pro Expedition), nicht ins Template.

## SCSS

.card__img { inline-size: 100%; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-md); display: block; }
