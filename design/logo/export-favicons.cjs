// Erzeugt Favicons aus dem Logo-PNG.
// Einmaliges Hilfsskript, sharp ist bewusst KEINE Projekt-Abhängigkeit:
//   npx --yes -p sharp@0.34 node design/logo/export-favicons.cjs design/logo/andespeak-logo.png public
// Erzeugt favicon.ico (16/32/48, PNG-kodiert), icon-192.png und apple-touch-icon.png (180, deckend).

const fs = require('node:fs');
const sharp = require('sharp');
const [src, outDir] = process.argv.slice(2);
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
// Hintergrund für das Apple-Icon: --color-bg aus _tokens.scss (iOS füllt Transparenz schwarz)
const appleBg = '#f6f2e9';

const png = (input, size, background = transparent) =>
  sharp(input)
    .resize(size, size, { kernel: 'lanczos3', fit: 'contain', background })
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
    .toBuffer();

// ICO-Container mit PNG-Einträgen (von allen aktuellen Browsern unterstützt)
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

(async () => {
  const trimmed = await sharp(src).trim().png().toBuffer();
  const icoImages = [];
  for (const size of [16, 32, 48]) icoImages.push({ size, data: await png(trimmed, size) });
  fs.writeFileSync(`${outDir}/favicon.ico`, toIco(icoImages));

  fs.writeFileSync(`${outDir}/icon-192.png`, await png(trimmed, 192));

  // Apple: deckend, mit etwas Rand, damit das runde Siegel nicht an die abgerundeten Ecken stösst
  const inner = await png(trimmed, 160);
  const apple = await sharp({ create: { width: 180, height: 180, channels: 4, background: appleBg } })
    .composite([{ input: inner, gravity: 'center' }])
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
    .toBuffer();
  fs.writeFileSync(`${outDir}/apple-touch-icon.png`, apple);

  for (const f of ['favicon.ico', 'icon-192.png', 'apple-touch-icon.png'])
    console.log(f, fs.statSync(`${outDir}/${f}`).size, 'bytes');
})();
