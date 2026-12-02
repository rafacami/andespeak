# Hero-Bild Home (Andespeak)

Ablage: `public/images/hero/` (alle Dateien dieses Ordners)

Zwei Bildausschnitte (Art Direction):
- Desktop/Tablet: 16:9, 1584x891 (Himmel oben ergänzt, damit Text auf ruhigem Marineblau steht)
- Mobil (bis 767px): 4:5, 900x1125 (Gipfel zentriert)
Himmelfarbe = rgb(21,37,71) = #152547 (fast `--color-primary`).

## Template (ap-hero)

<section class="hero">
  <picture>
    <source media="(max-width: 767px)" type="image/avif"
      srcset="images/hero/hero-mobile-480.avif 480w, images/hero/hero-mobile-720.avif 720w, images/hero/hero-mobile-900.avif 900w" sizes="100vw">
    <source media="(max-width: 767px)" type="image/webp"
      srcset="images/hero/hero-mobile-480.webp 480w, images/hero/hero-mobile-720.webp 720w, images/hero/hero-mobile-900.webp 900w" sizes="100vw">
    <source type="image/avif"
      srcset="images/hero/hero-desktop-800.avif 800w, images/hero/hero-desktop-1200.avif 1200w, images/hero/hero-desktop-1584.avif 1584w" sizes="100vw">
    <source type="image/webp"
      srcset="images/hero/hero-desktop-800.webp 800w, images/hero/hero-desktop-1200.webp 1200w, images/hero/hero-desktop-1584.webp 1584w" sizes="100vw">
    <img class="hero__img" src="images/hero/hero-desktop-1200.jpg" width="1584" height="891"
         alt="" fetchpriority="high" decoding="async">
  </picture>
  <div class="hero__content"> <!-- H1, Unterzeile, Text, CTA --> </div>
</section>

## SCSS

.hero { position: relative; background: #152547; color: #fff; overflow: hidden; }
.hero__img { display: block; inline-size: 100%; block-size: 100%; object-fit: cover; object-position: 50% 100%; }
.hero { min-block-size: clamp(30rem, 70vh, 48rem); }
.hero picture, .hero__img { position: absolute; inset: 0; }
.hero__content { position: relative; padding-block: var(--space-section); text-align: center; }
/* Naht oben weich: */
.hero__img { mask-image: linear-gradient(to bottom, transparent 0, #000 8%); }

Hinweise: Hero-Bild nicht lazy laden. `alt=""`, weil dekorativ (die H1 trägt den Inhalt).
Im JPG-Fallback (nur sehr alte Browser) wird auf Mobil das Desktop-Bild geladen: das ist gewollt, um die Dateizahl klein zu halten.
