// The quest maps list a path's nodes on its last fight only, though they are active in every fight on that path.
// Checked against the path guides for Acts 7-9, and against the wiki's "Linked" nodes for these Act 6 quests.
export type MapFight = { d: string; n: string[]; boss?: boolean };
export type StoryMap = { global: string[]; fights: MapFight[]; routes: number[][] };

const ACT_6_LINKED = ['6-3-2', '6-3-3', '6-3-5', '6-3-6'];
/** The wiki says these paths share nodes but does not name them, and the map data lists only the miniboss's nodes. */
export const ACT_6_UNLISTED = ['6-4-1', '6-4-2', '6-4-4', '6-4-5', '6-4-6'];
export const isAct6Linked = (id: string) => ACT_6_LINKED.includes(id);

/** For one route: each fight with no nodes of its own → the later fight that lists its path's nodes. */
export function pathNodeSource(id: string, map: StoryMap, route: number[]) {
  const source = new Map<number, number>();
  const fights = route.filter((x) => !map.fights[x].boss);
  const first = fights.findIndex((x) => map.fights[x].n.length);
  if (/^[789]-/.test(id)) {
    fights.forEach((x, i) => {
      const next = fights.slice(i).find((y) => map.fights[y].n.length);
      if (next !== undefined && next !== x) source.set(x, next);
    });
  } else if (isAct6Linked(id) && first >= fights.length / 2) {
    fights.slice(0, first).forEach((x) => source.set(x, fights[first]));
  }
  return source;
}

/** Every fight with no nodes of its own → all the fights that may list its path's nodes (more than one where paths cross). */
export function pathNodeSources(id: string, map: StoryMap) {
  const all = new Map<number, Set<number>>();
  for (const route of map.routes)
    for (const [fight, source] of pathNodeSource(id, map, route)) all.set(fight, (all.get(fight) ?? new Set()).add(source));
  return all;
}

const JOINED = 'After the paths join';
export type Block = { nodes: string[]; fights: number[] };
/** `merged`: several routes lead to this path's end, so a run meets only some of its fights. */
export type Group = { title: string; shared: number[]; blocks: Block[]; merged?: boolean };

/** The quest's fights in reading order: one group per set of path nodes, then route by route for fights with their own. */
export function fightGroups(id: string, map: StoryMap): Group[] {
  const linked = new Map<number, number[][]>();
  const shown = new Set<number>();
  const groups: Group[] = [];
  const normal: [number, number[]][] = [];
  map.routes.forEach((route, i) => {
    const source = pathNodeSource(id, map, route);
    const left: number[] = [];
    const ends = new Set(source.values());
    for (const x of route) if (!map.fights[x].boss && !source.has(x) && !ends.has(x)) left.push(x);
    for (const end of ends) linked.set(end, [...(linked.get(end) ?? []), [...[...source].filter(([, e]) => e === end).map(([x]) => x), end]]);
    if (left.length) normal.push([i, left]);
  });
  for (const [end, runs] of linked) {
    // Furthest position on any route, so the merged list still runs start to finish.
    const place = new Map<number, number>();
    for (const run of runs) run.forEach((x, i) => place.set(x, Math.max(place.get(x) ?? -Infinity, i - run.length)));
    const fights = [...place.keys()].sort((a, b) => place.get(a)! - place.get(b)!);
    fights.forEach((x) => shown.add(x));
    groups.push({ title: `Path ending at ${map.fights[end].d}`, shared: [], blocks: [{ nodes: map.fights[end].n, fights }], merged: runs.some((r) => r.length < fights.length) });
  }
  const isLinked = groups.length > 0;
  for (const [i, route] of normal) {
    const fresh = route.filter((x) => !shown.has(x));
    if (!fresh.length) continue;
    fresh.forEach((x) => shown.add(x));
    const blocks: Block[] = [];
    for (const x of fresh) {
      const last = blocks.at(-1);
      if (last && last.nodes.join('|') === map.fights[x].n.join('|')) last.fights.push(x);
      else blocks.push({ nodes: map.fights[x].n, fights: [x] });
    }
    const shared = route.filter((x) => !fresh.includes(x));
    // A lone fight or two left over from linked paths: the ones just before the boss.
    const joined = isLinked && !shared.length && fresh.length < 3;
    const before = joined && groups.find((g) => g.title === JOINED);
    if (before) before.blocks.push(...blocks);
    else groups.push({ title: joined ? JOINED : `Route ${i + 1} · starts at ${map.fights[map.routes[i][0]].d}`, shared, blocks });
  }
  const rest = map.fights.map((_, i) => i).filter((i) => !shown.has(i) && !map.fights[i].boss);
  if (rest.length) groups.push({ title: 'Other fights', shared: [], blocks: rest.map((x) => ({ nodes: map.fights[x].n, fights: [x] })) });
  return groups;
}
