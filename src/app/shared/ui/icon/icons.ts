/**
 * Einheitliches Linien-Icon-Set (24×24, nur Konturen, Farbe über `currentColor`).
 * Eigene, schlichte Zeichnungen. Neues Icon = ein Eintrag hier, Name ist dann typgeprüft.
 */

/** Kreis als Pfad (alle Formen sind Pfade, damit das Template einfach bleibt). */
function circle(cx: number, cy: number, r: number): string {
  return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
}

/** Rechteck mit runden Ecken als Pfad. */
function rect(x: number, y: number, w: number, h: number, rx: number): string {
  const iw = w - 2 * rx;
  const ih = h - 2 * rx;
  return (
    `M${x + rx} ${y}h${iw}a${rx} ${rx} 0 0 1 ${rx} ${rx}v${ih}a${rx} ${rx} 0 0 1 ${-rx} ${rx}` +
    `h${-iw}a${rx} ${rx} 0 0 1 ${-rx} ${-rx}v${-ih}a${rx} ${rx} 0 0 1 ${rx} ${-rx}z`
  );
}

export const ICONS = {
  // Bergsteigerhelm
  helmet: [
    'M3 17h18',
    'M5 17v-2a7 7 0 0 1 14 0v2',
    'M12 8V5.5',
    'M8.5 9.5 7.5 7',
    'M15.5 9.5l1-2.5',
  ],
  handshake: [
    'm11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7-.9l.5.3a2 2 0 0 0 1.4.3L21 4',
    'm21 3 1 11h-2',
    'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
    'M3 4h8',
  ],
  camera: [
    'M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z',
    circle(12, 13, 3),
  ],
  clock: [circle(12, 12, 10), 'M12 6v6l4 2'],
  pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', circle(12, 10, 3)],
  'hand-heart': [
    'M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16',
    'm7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.9l-4.2 3.9',
    'm2 15 6 6',
    'M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.7 2.7 0 0 0 16 4a2.8 2.8 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12z',
  ],
  mail: [rect(2, 4, 20, 16, 2), 'm22 7-9 5.7a2 2 0 0 1-2 0L2 7'],
  phone: [
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  ],
  // Sprechblase mit Hörer (WhatsApp-ähnlich, ohne Markenlogo)
  whatsapp: [
    'M3 21l1.7-4.9A9 9 0 1 1 8 19.4z',
    'M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z',
  ],
  building: [
    rect(4, 2, 16, 20, 2),
    'M9 22v-4h6v4',
    'M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01',
  ],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
  award: [circle(12, 8, 6), 'm15.5 12.9 1.5 9.1-5-3-5 3 1.5-9.1'],
  mountain: ['m8 3 4 8 5-5 5 15H2z'],
  'chevron-down': ['m6 9 6 6 6-6'],
  alert: [circle(12, 12, 10), 'M12 8v4', 'M12 16h.01'],
  check: [circle(12, 12, 10), 'm9 12 2 2 4-4'],
} as const satisfies Record<string, readonly string[]>;

export type IconName = keyof typeof ICONS;
