/** Simple drawings that show where something is, in the same style as the rest of the app. */

export type Thing = 'cat' | 'ball' | 'bird' | 'box' | 'table' | 'bench' | 'house' | 'tree';
export type Relation =
  | 'on'
  | 'under'
  | 'above'
  | 'below'
  | 'in'
  | 'in-front'
  | 'behind'
  | 'next-to'
  | 'between'
  | 'left'
  | 'right'
  | 'opposite'
  | 'near'
  | 'far'
  | 'around';

const WIDTH = 320;
const HEIGHT = 200;
const MIDDLE = WIDTH / 2;
/** Where things stand. */
const FLOOR = 170;

/** Everything is drawn with the middle of its bottom edge at 0, 0. */
const shapes: Readonly<Record<Thing, string>> = {
  cat: `
    <path d="M14 -6 q18 0 14 -20" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/>
    <path d="M-15 0 q-3 -30 15 -32 q18 2 15 32 z" fill="#2b2f36"/>
    <path d="M-14 -40 l1 -17 l9 7 h8 l9 -7 l1 17 q-1 14 -14 14 q-13 0 -14 -14z" fill="#2b2f36"/>
    <circle cx="-5" cy="-40" r="2.6" fill="#f2c14e"/><circle cx="5" cy="-40" r="2.6" fill="#f2c14e"/>`,
  ball: `
    <circle cy="-14" r="14" fill="#d64b3a"/>
    <path d="M-13 -19 q13 8 26 0 M-13 -9 q13 8 26 0" fill="none" stroke="#fff" stroke-width="3"/>`,
  bird: `
    <path d="M-30 -14 l14 -3 l-1 9 z" fill="#1f5f99"/>
    <ellipse cy="-13" rx="19" ry="12" fill="#2f86c9"/>
    <circle cx="17" cy="-22" r="9" fill="#2f86c9"/><path d="M25 -24 l11 4 l-11 3z" fill="#f2a93b"/>
    <circle cx="19" cy="-24" r="2" fill="#fff"/>
    <path d="M-10 -16 q8 -26 20 -24 q-2 18 -8 26 z" fill="#1f5f99"/>`,
  box: `
    <rect x="-42" y="-54" width="84" height="54" fill="#c98d4f"/>
    <rect x="-8" y="-54" width="16" height="54" fill="#e0b27c"/>
    <rect x="-46" y="-60" width="92" height="9" rx="2" fill="#a86f38"/>`,
  table: `
    <rect x="-60" y="-68" width="8" height="68" fill="#7a4b30"/><rect x="52" y="-68" width="8" height="68" fill="#7a4b30"/>
    <rect x="-72" y="-78" width="144" height="12" rx="3" fill="#9c6240"/>`,
  bench: `
    <rect x="-52" y="-40" width="8" height="40" fill="#48606e"/><rect x="44" y="-40" width="8" height="40" fill="#48606e"/>
    <rect x="-64" y="-50" width="128" height="12" rx="3" fill="#b9603f"/>`,
  house: `
    <rect x="-48" y="-66" width="96" height="66" fill="#efe4cc"/>
    <path d="M-58 -64 L0 -112 L58 -64z" fill="#b4583c"/>
    <rect x="-10" y="-34" width="20" height="34" rx="2" fill="#17408b"/>
    <rect x="-38" y="-50" width="18" height="20" fill="#8fc1d6"/><rect x="20" y="-50" width="18" height="20" fill="#8fc1d6"/>`,
  tree: `
    <rect x="-8" y="-52" width="16" height="52" fill="#7a4b30"/>
    <circle cy="-82" r="36" fill="#4f8f4b"/><circle cx="-24" cy="-64" r="22" fill="#5c9f56"/><circle cx="24" cy="-66" r="22" fill="#458243"/>`,
};

/** How high the top of a thing is, and how far it reaches to each side. */
const sizes: Readonly<Record<Thing, { readonly top: number; readonly side: number }>> = {
  cat: { top: 57, side: 22 },
  ball: { top: 28, side: 14 },
  bird: { top: 40, side: 32 },
  box: { top: 60, side: 46 },
  table: { top: 78, side: 72 },
  bench: { top: 50, side: 64 },
  house: { top: 112, side: 58 },
  tree: { top: 118, side: 46 },
};

function place(thing: Thing, x: number, y: number, scale = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">${shapes[thing]}</g>`;
}

export function drawScene(relation: Relation, thing: Thing, other: Thing): string {
  return `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${WIDTH}" height="${HEIGHT}" fill="#dcebf2"/>
    <rect y="140" width="${WIDTH}" height="60" fill="#b9d18c"/>
    ${arrange(relation, thing, other)}
  </svg>`;
}

function arrange(relation: Relation, thing: Thing, other: Thing): string {
  const { top, side } = sizes[other];
  const own = sizes[thing];
  const main = place(other, MIDDLE, FLOOR);
  switch (relation) {
    case 'on':
      return main + place(thing, MIDDLE, FLOOR - top + 1);
    case 'under':
      return place(thing, MIDDLE, FLOOR) + main;
    case 'above':
      return main + place(thing, MIDDLE, Math.max(own.top + 4, FLOOR - top - 22));
    case 'below':
      return place(other, MIDDLE, 62) + place(thing, MIDDLE, FLOOR);
    case 'in':
      // In a tree one sits among the leaves, and in a box one looks out over the edge.
      return other === 'tree' ? main + place(thing, MIDDLE, FLOOR - 74) : place(thing, MIDDLE, FLOOR - 28) + main;
    case 'in-front':
      return place(other, MIDDLE, FLOOR - 18) + place(thing, MIDDLE - 14, FLOOR + 18, 1.15);
    case 'behind':
      return place(thing, MIDDLE + (other === 'house' ? side : 24), FLOOR - (other === 'box' ? 34 : 14)) + main;
    case 'next-to':
      return main + place(thing, MIDDLE + side + own.side + 6, FLOOR);
    case 'left':
      return main + place(thing, MIDDLE - side - own.side - 14, FLOOR);
    case 'right':
      return main + place(thing, MIDDLE + side + own.side + 14, FLOOR);
    case 'between':
      return place(other, 66, FLOOR) + place(other, WIDTH - 66, FLOOR) + place(thing, MIDDLE, FLOOR);
    case 'opposite':
      return `${place(other, MIDDLE, 118, 0.95)}
        <rect y="124" width="${WIDTH}" height="34" fill="#7d878d"/>
        <path d="M0 141 H${WIDTH}" stroke="#fff" stroke-width="3" stroke-dasharray="18 12"/>
        ${place(thing, MIDDLE, 196, 0.72)}`;
    case 'near':
      return place(other, 116, FLOOR) + place(thing, 116 + side + own.side + 26, FLOOR + 6);
    case 'far':
      return place(other, 40, 146, 0.4) + place(thing, 278, 190);
    case 'around':
      return `<path d="M${MIDDLE - 78} ${FLOOR - 4} a78 20 0 0 1 156 0" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 7"/>
        ${place(other, MIDDLE, FLOOR, 0.85)}
        <path d="M${MIDDLE + 78} ${FLOOR - 4} a78 20 0 0 1 -112 18" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 7"/>
        ${place(thing, MIDDLE - 78, FLOOR + 14, 0.8)}
        <path d="M${MIDDLE + 70} ${FLOOR - 14} l9 12 l9 -12" fill="none" stroke="#fff" stroke-width="4"/>`;
  }
}
