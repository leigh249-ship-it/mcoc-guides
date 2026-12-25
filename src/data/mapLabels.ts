// Puts each defender's name below, above or beside its marker, wherever it covers the least.
type Item = { t: number; i: number; big: boolean; lines: string[] };
type Spot = { x: number; y: number; a: 'middle' | 'start' | 'end' };
type Box = [number, number, number, number];
const CHAR = 7.2, LINE = 13;

const spots = ({ big, lines }: Item): Spot[] => {
  const r = big ? 21 : 17, tall = (lines.length - 1) * LINE;
  return [
    { x: 0, y: r + 15, a: 'middle' },
    { x: 0, y: -(r + 6) - tall, a: 'middle' },
    { x: r + 6, y: 4 - tall / 2, a: 'start' },
    { x: -(r + 6), y: 4 - tall / 2, a: 'end' },
  ];
};
export const labelBox = (at: number[], s: Spot, lines: string[]): Box => {
  const w = Math.max(...lines.map((l) => l.length)) * CHAR;
  const x = at[0] + s.x - (s.a === 'middle' ? w / 2 : s.a === 'end' ? w : 0);
  return [x, at[1] + s.y - 10, x + w, at[1] + s.y + (lines.length - 1) * LINE + 3];
};
const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

/** `px` tile positions, `items` the named fights, `markers` every tile with a marker, `start` the start tile (its label sits below it). */
export function placeLabels(px: number[][], items: Item[], markers: number[], start: number) {
  const discs = markers.map((t) => ({ t, b: [px[t][0] - 17, px[t][1] - 17, px[t][0] + 17, px[t][1] + 17] as Box }));
  const startLabel: Box = [px[start][0] - 24, px[start][1] + 18, px[start][0] + 24, px[start][1] + 38];
  const options = items.map((it) => spots(it).map((s) => ({ s, b: labelBox(px[it.t], s, it.lines) })));
  const pick = items.map(() => 0);
  // A small cost keeps names below their marker unless moving really helps.
  const cost = (n: number, k: number) => {
    const { b } = options[n][k];
    let c = [0, 25, 40, 40][k] + overlap(b, startLabel);
    for (const d of discs) if (d.t !== items[n].t) c += overlap(b, d.b);
    for (let m = 0; m < items.length; m++) if (m !== n) c += overlap(b, options[m][pick[m]].b);
    return c;
  };
  for (let pass = 0; pass < 6; pass++) {
    let moved = false;
    for (let n = 0; n < items.length; n++) {
      const best = [0, 1, 2, 3].reduce((a, k) => (cost(n, k) < cost(n, a) ? k : a), pick[n]);
      if (best !== pick[n]) { pick[n] = best; moved = true; }
    }
    if (!moved) break;
  }
  return new Map(items.map((it, n) => [it.i, options[n][pick[n]].s]));
}
