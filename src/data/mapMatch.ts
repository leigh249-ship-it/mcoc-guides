// Compares path guide defender names with the full quest maps.
const norm = (s: string) => s.toLowerCase().replace(/\(legacy\)|\bthe\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');
const aliases: Record<string, string> = {"Captain Marvel (Movie)":"Captain Marvel","Scarlet Witch (Sigil)":"Scarlet Witch","Scarlet Witch (Classic)":"Scarlet Witch","Iron Man (Silver Centurion)":"Silver Centurion","Mister Knight":"Mr. Knight","Falcon":"Falcon (Joaquin Torres)","Scarlet Witch":"Scarlet Witch (Classic)","Magneto (White Suit)":"Magneto (House of X)","Black Widow (Classic)":"Black Widow"};
export const sameDefender = (guide: string, map: string) => norm(guide) === norm(map) || norm(aliases[guide] ?? guide) === norm(map);

type Layout = { s: number; e: number[]; p?: number[]; f: number[] };
/** True when the path cannot be walked on the map: from the start, meeting exactly these fights in this order. */
export function offRoute(path: { defender: string }[], fights?: { d: string }[], map?: Layout) {
  if (!fights || !map) return false;
  const next: Record<number, number[]> = {};
  const link = (a: number, b: number) => (next[a] ??= []).push(b);
  for (let i = 0; i < map.e.length; i += 2) { link(map.e[i], map.e[i + 1]); link(map.e[i + 1], map.e[i]); }
  for (let i = 0; i < (map.p ?? []).length; i += 2) link(map.p![i], map.p![i + 1]); // portals go one way
  const fightAt = new Map(map.f.map((t, i) => [t, fights[i].d]));
  const used = new Set([map.s]);
  const walk = (tile: number, met: number): boolean => met === path.length || (next[tile] ?? []).some((t) => {
    if (used.has(t)) return false;
    const fight = fightAt.get(t);
    if (fight && !sameDefender(path[met].defender, fight)) return false;
    used.add(t);
    const found = walk(t, met + (fight ? 1 : 0));
    used.delete(t);
    return found;
  });
  return !walk(map.s, 0);
}

/**
 * The first map route that has every named defender in order, with the fights they are.
 * Failing that, the route that differs in a single fight, with the two names in `differs`.
 */
export function matchRoute(path: string[], names: string[], routes: number[][]): { route: number; fights: number[]; differs?: { guide: string; map: string } } | undefined {
  const clean = (s: string) => s.replace(/^Ex\. /, '').replace(/ \(Boss\)$/, '');
  for (const [route, r] of routes.entries()) {
    let i = 0;
    const fights = path.map((d) => { while (i < r.length && !sameDefender(clean(d), clean(names[r[i]]))) i++; return r[i++]; });
    if (fights.every((x) => x !== undefined)) return { route, fights };
  }
  for (const [route, fights] of routes.entries()) {
    if (fights.length !== path.length) continue;
    const off = path.flatMap((d, i) => (sameDefender(clean(d), clean(names[fights[i]])) ? [] : [i]));
    if (off.length === 1) return { route, fights, differs: { guide: clean(path[off[0]]), map: clean(names[fights[off[0]]]) } };
  }
  return undefined;
}
