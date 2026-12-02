// Erzeugt die WebP-Varianten des Logos (mit Transparenz) aus dem gelieferten PNG.
// Einmaliges Hilfsskript, sharp ist bewusst KEINE Projekt-Abhängigkeit:
//   npx --yes -p sharp@0.34 node design/logo/export-logo.cjs design/logo/andespeak-logo.png public/images
// (oder sharp in einem temporären Ordner installieren). Erzeugt logo-{80,160,240}.webp.

const sharp = require('sharp');
const [src, outDir] = process.argv.slice(2);
(async () => {
  // Transparenten Rand entfernen, damit das Siegel die volle Fläche nutzt
  const trimmed = await sharp(src).trim().png().toBuffer();
  for (const size of [80, 160, 240]) {
    const out = `${outDir}/logo-${size}.webp`;
    const r = await sharp(trimmed)
      .resize(size, size, { kernel: 'lanczos3', fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 88, alphaQuality: 100, effort: 6 })
      .toFile(out);
    console.log(out, r.size, 'bytes');
  }
})();
