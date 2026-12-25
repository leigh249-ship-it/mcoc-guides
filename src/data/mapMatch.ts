// Compares path guide defender names with the full quest maps.
const norm = (s: string) => s.toLowerCase().replace(/\(legacy\)|\bthe\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');
const aliases: Record<string, string> = {"Captain Marvel (Movie)":"Captain Marvel","Scarlet Witch (Sigil)":"Scarlet Witch","Scarlet Witch (Classic)":"Scarlet Witch","Iron Man (Silver Centurion)":"Silver Centurion","Mister Knight":"Mr. Knight","Falcon":"Falcon (Joaquin Torres)","Scarlet Witch":"Scarlet Witch (Classic)","Magneto (White Suit)":"Magneto (House of X)","Black Widow (Classic)":"Black Widow"};
export const sameDefender = (guide: string, map: string) => norm(guide) === norm(map) || norm(aliases[guide] ?? guide) === norm(map);

type MapFight = { d: string; n?: string[] };
/**
 * True when the map's own node data backs the path: every defender is on the map, none of their
 * recorded nodes contradict the guide, and the last fight carries exactly the path's nodes. The map often records
 * a path's nodes only on its last fight, and its route list mixes paths, so this is checked first.
 */
function laneConfirmed(path: { defender: string; pathNodes?: string[] }[], fights: MapFight[]) {
  const own = (f: MapFight) => (f.n ?? []).filter((n) => !n.startsWith('Slipstream'));
  return path.every(({ defender, pathNodes = [] }, i) => fights.some((f) => {
    if (!sameDefender(defender, f.d)) return false;
    const nodes = own(f);
    if (!nodes.every((n) => pathNodes.includes(n))) return false;
    return i < path.length - 1 || (nodes.length > 0 && nodes.length === pathNodes.length);
  }));
}

/** True when the map gives no support for the guide path: not one route, and not one set of path nodes. */
export function offRoute(path: { defender: string; pathNodes?: string[] }[], map?: { fights: MapFight[]; routes: number[][] }) {
  if (!map || laneConfirmed(path, map.fights)) return false;
  const defenders = path.map((f) => f.defender);
  return !map.routes.some((r) => defenders.every((d) => r.some((x) => sameDefender(d, map.fights[x].d))));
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
