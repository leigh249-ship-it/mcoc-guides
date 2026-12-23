// Compares path guide defender names with the full quest maps.
const norm = (s: string) => s.toLowerCase().replace(/\(legacy\)|\bthe\b/g, '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');
const aliases: Record<string, string> = {"Captain Marvel (Movie)":"Captain Marvel","Scarlet Witch (Sigil)":"Scarlet Witch","Scarlet Witch (Classic)":"Scarlet Witch","Iron Man (Silver Centurion)":"Silver Centurion","Mister Knight":"Mr. Knight","Falcon":"Falcon (Joaquin Torres)","Scarlet Witch":"Scarlet Witch (Classic)","Magneto (White Suit)":"Magneto","Black Widow (Classic)":"Black Widow"};
export const sameDefender = (guide: string, map: string) => norm(guide) === norm(map) || norm(aliases[guide] ?? guide) === norm(map);

/** True when no single map route holds every defender in the guide path. */
export function offRoute(defenders: string[], map?: { fights: { d: string }[]; routes: number[][] }) {
  if (!map) return false;
  return !map.routes.some((r) => defenders.every((d) => r.some((x) => sameDefender(d, map.fights[x].d))));
}
