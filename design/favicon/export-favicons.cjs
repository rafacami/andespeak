// Übernimmt die gelieferten Favicon-Designs aus design/favicon/ nach public/.
// Ohne Abhängigkeiten (nur Node mit zlib):
//   node design/favicon/export-favicons.cjs design/favicon public
//
// Quellen (vom Design geliefert):
//   favicon.ico      16/32/48 px  → unverändert kopiert
//   favicon.png      512 px       → icon-192.png (flächengemittelt verkleinert)
//   favicon-180.png  180 px       → apple-touch-icon.png (unverändert kopiert)
//
// Der PNG-Teil kann nur 8-Bit-RGBA ohne Interlacing (so liefert das Design die Dateien).

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const [srcDir, outDir] = process.argv.slice(2);
if (!srcDir || !outDir) {
  console.error('Aufruf: node export-favicons.cjs <quellordner> <zielordner>');
  process.exit(1);
}

function readPng(file) {
  const buf = fs.readFileSync(file);
  let pos = 8;
  let width = 0;
  let height = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      if (data[8] !== 8 || data[9] !== 6 || data[12] !== 0) {
        throw new Error(`${file}: nur 8-Bit-RGBA ohne Interlacing unterstützt`);
      }
    } else if (type === 'IDAT') {
      idat.push(data);
    }
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * 4;
  const px = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= 4 ? px[y * stride + x - 4] : 0;
      const b = y > 0 ? px[(y - 1) * stride + x] : 0;
      const c = x >= 4 && y > 0 ? px[(y - 1) * stride + x - 4] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) v += paeth(a, b, c);
      px[y * stride + x] = v & 0xff;
    }
  }
  return { width, height, px };
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

/** Flächenmittel mit vormultipliziertem Alpha (keine dunklen Säume an transparenten Kanten). */
function resize({ width, height, px }, size) {
  const out = Buffer.alloc(size * size * 4);
  const sx = width / size;
  const sy = height / size;
  for (let oy = 0; oy < size; oy++) {
    for (let ox = 0; ox < size; ox++) {
      let r = 0,
        g = 0,
        b = 0,
        a = 0,
        w = 0;
      const y0 = oy * sy,
        y1 = y0 + sy,
        x0 = ox * sx,
        x1 = x0 + sx;
      for (let y = Math.floor(y0); y < Math.ceil(y1); y++) {
        const wy = Math.min(y + 1, y1) - Math.max(y, y0);
        for (let x = Math.floor(x0); x < Math.ceil(x1); x++) {
          const wgt = wy * (Math.min(x + 1, x1) - Math.max(x, x0));
          const i = (y * width + x) * 4;
          const al = px[i + 3] * wgt;
          r += px[i] * al;
          g += px[i + 1] * al;
          b += px[i + 2] * al;
          a += al;
          w += wgt;
        }
      }
      const o = (oy * size + ox) * 4;
      if (a > 0) {
        out[o] = Math.round(r / a);
        out[o + 1] = Math.round(g / a);
        out[o + 2] = Math.round(b / a);
      }
      out[o + 3] = Math.round(a / w);
    }
  }
  return { width: size, height: size, px: out };
}

function writePng(file, { width, height, px }) {
  const stride = width * 4;
  const rows = [];
  for (let y = 0; y < height; y++) {
    // Pro Zeile den Filter mit der kleinsten Summe wählen (übliche Heuristik)
    let best = null;
    for (let f = 0; f <= 4; f++) {
      const line = Buffer.alloc(stride + 1);
      line[0] = f;
      let sum = 0;
      for (let x = 0; x < stride; x++) {
        const v = px[y * stride + x];
        const a = x >= 4 ? px[y * stride + x - 4] : 0;
        const b = y > 0 ? px[(y - 1) * stride + x] : 0;
        const c = x >= 4 && y > 0 ? px[(y - 1) * stride + x - 4] : 0;
        const pred = [0, a, b, (a + b) >> 1, paeth(a, b, c)][f];
        const d = (v - pred) & 0xff;
        line[x + 1] = d;
        sum += d < 128 ? d : 256 - d;
      }
      if (!best || sum < best.sum) best = { sum, line };
    }
    rows.push(best.line);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.set([8, 6, 0, 0, 0], 8);
  const idat = zlib.deflateSync(Buffer.concat(rows), { level: 9 });
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  fs.writeFileSync(
    file,
    Buffer.concat([
      signature,
      chunk('IHDR', ihdr),
      chunk('IDAT', idat),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  );
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(zlib.crc32(body));
  return Buffer.concat([len, body, crc]);
}

fs.copyFileSync(path.join(srcDir, 'favicon.ico'), path.join(outDir, 'favicon.ico'));
fs.copyFileSync(path.join(srcDir, 'favicon-180.png'), path.join(outDir, 'apple-touch-icon.png'));
writePng(path.join(outDir, 'icon-192.png'), resize(readPng(path.join(srcDir, 'favicon.png')), 192));

for (const f of ['favicon.ico', 'icon-192.png', 'apple-touch-icon.png']) {
  console.log(f, fs.statSync(path.join(outDir, f)).size, 'bytes');
}
