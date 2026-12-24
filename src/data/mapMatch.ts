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
