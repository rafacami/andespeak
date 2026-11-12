// Schneidet das runde Siegel aus logo-original.jpg quadratisch aus und erzeugt WebP-Varianten.
// Einmaliges Hilfsskript, sharp ist bewusst KEINE Projekt-Abhängigkeit:
//   npx --yes -p sharp@0.34 node design/logo/crop-logo.cjs design/logo/logo-original.jpg public/images
// (oder sharp in einem temporären Ordner installieren). Erzeugt logo-{80,160,240}.webp.

const sharp = require('sharp');
const [src, outDir] = process.argv.slice(2);
(async () => {
  const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  const bg = [data[0], data[1], data[2]];
  let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * info.channels;
    const diff = Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]);
    if (diff > 90) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const side = Math.ceil(Math.max(x1 - x0, y1 - y0) + 8);
  const left = Math.round(cx - side / 2), top = Math.round(cy - side / 2);
  console.log({ bg, x0, y0, x1, y1, side, left, top });
  const sq = sharp(src).extract({ left, top, width: side, height: side });
  const buf = await sq.png().toBuffer();
  for (const size of [80, 160, 240]) {
    const out = `${outDir}/logo-${size}.webp`;
    const r = await sharp(buf).resize(size, size, { kernel: 'lanczos3' }).webp({ quality: 88, effort: 6 }).toFile(out);
    console.log(out, r.size, 'bytes');
  }
})();
