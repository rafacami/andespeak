// @ts-check
/**
 * Läuft nach `ng build` (npm-Skript `postbuild`) und erzeugt im Build-Ordner:
 *  - sitemap.xml  aus allen vorgerenderten Seiten: <loc> = Canonical, hreflang-Alternativen aus dem <head>.
 *                 Seiten mit `noindex` oder ohne Canonical fehlen automatisch.
 *  - robots.txt   mit Verweis auf die Sitemap (Domain aus den Canonicals, also aus site.config.ts).
 *  - 404.html     Fallback für unbekannte Pfade (Client-Rendering der 404-Seite, noindex).
 *                 Der Host muss sie mit HTTP-Status 404 ausliefern.
 *
 * Quelle der Wahrheit bleiben die Routendaten: Der SeoService schreibt daraus beim Prerendering
 * Canonical, hreflang und Robots in jede Seite, dieses Skript liest nur das fertige HTML.
 *
 * Aufruf: node scripts/postbuild-seo.mjs [Build-Ordner]
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.argv[2] ?? 'dist/andespeak/browser';

if (!existsSync(join(outDir, 'index.html'))) {
  console.error(`postbuild-seo: ${outDir}/index.html fehlt – zuerst bauen.`);
  process.exit(1);
}

/** @param {string} dir @returns {string[]} */
function findPages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return findPages(path);
    return name === 'index.html' ? [path] : [];
  });
}

/** @param {string} tag @returns {Record<string, string>} */
function attributes(tag) {
  /** @type {Record<string, string>} */
  const attrs = {};
  for (const m of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) attrs[m[1].toLowerCase()] = decode(m[2]);
  return attrs;
}

/** @param {string} s */
function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

/** @param {string} s */
function xml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** @typedef {{ loc: string, alternates: { hreflang: string, href: string }[] }} Entry */

/** @param {string} file @returns {Entry | null} */
function readPage(file) {
  const head = readFileSync(file, 'utf8').split('</head>')[0];
  const metas = [...head.matchAll(/<meta\b[^>]*>/g)].map((m) => attributes(m[0]));
  const noindex = metas.some((m) => m.name === 'robots' && /noindex/i.test(m.content ?? ''));
  const links = [...head.matchAll(/<link\b[^>]*>/g)].map((m) => attributes(m[0]));
  const canonical = links.find((l) => l.rel === 'canonical')?.href;
  if (noindex || !canonical) return null;
  const alternates = links
    .filter((l) => l.rel === 'alternate' && l.hreflang && l.href)
    .map((l) => ({ hreflang: l.hreflang, href: l.href }));
  return { loc: canonical, alternates };
}

const entries = findPages(outDir)
  .map(readPage)
  .filter(/** @returns {e is Entry} */ (e) => e !== null)
  .sort((a, b) => a.loc.localeCompare(b.loc));

const unique = [...new Map(entries.map((e) => [e.loc, e])).values()];
if (unique.length === 0) {
  console.error('postbuild-seo: keine indexierbaren Seiten mit Canonical gefunden.');
  process.exit(1);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...unique.map((e) =>
    [
      '  <url>',
      `    <loc>${xml(e.loc)}</loc>`,
      ...e.alternates.map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${xml(a.hreflang)}" href="${xml(a.href)}"/>`,
      ),
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n');

const origin = new URL(unique[0].loc).origin;
const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${origin}/sitemap.xml`, ''].join('\n');

writeFileSync(join(outDir, 'sitemap.xml'), sitemap);
writeFileSync(join(outDir, 'robots.txt'), robots);

const csr = join(outDir, 'index.csr.html');
if (existsSync(csr)) {
  const html = readFileSync(csr, 'utf8').replace(
    '</head>',
    '  <meta name="robots" content="noindex">\n</head>',
  );
  writeFileSync(join(outDir, '404.html'), html);
}

console.log(`postbuild-seo: sitemap.xml (${unique.length} URLs), robots.txt, 404.html → ${outDir}`);
