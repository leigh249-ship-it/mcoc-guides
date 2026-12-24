// Every quest and war node on the site, grouped so "Scared Stiff - 1, 2, 3" is one entry.
// Built from the quest maps, war map, tips (nodeAnswers.json) and the hand-written glossary (nodes.json),
// so it updates when they do.
import questMaps from './questMaps.json';
import eventMaps from './eventMaps.json';
import earlyMaps from './story-acts-1-5-maps.json';
import warMap from './alliance/warMap.json';
import eventGuides from './eventGuides.json';
import glossary from './nodes.json';
import { baseNode, nodeAnswer } from './fightPicks';

type MapFile = { nodes: Record<string, string>; quests: Record<string, { global: string[]; fights: { n: string[] }[] }> };
type Place = { label: string; href: string; area: string };
type GuideQuest = { map: string; globalNodes?: { name: string; text: string }[] };
type Written = { name: string; summary: string; counters?: string[] };

export interface NodeLevel { label: string; text: string; where?: string }
export interface NodeFamily {
  id: string; name: string; levels: NodeLevel[]; tip?: string; counters: string[]; places: Place[]; areas: string[];
}

export const AREAS: [string, string][] = [
  ['early', 'Story Acts 1–5'], ['6', 'Story Act 6'], ['7', 'Story Act 7'], ['8', 'Story Act 8'], ['9', 'Story Act 9'],
  ['e', 'Story Epilogue'], ['special', 'Special Quests'], ['war', 'Alliance War'],
];

const tidy = (name: string) => name.replace(/\s*–\s*/g, ' - ').replace('Déjà Vu', 'Déjà vu').trim();
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Ignores punctuation, so "Heal Block - Debuff" and "Heal Block (Debuff)" are one node.
const key = (name: string) => slug(baseNode(tidy(name)));

const written = new Map(Object.entries(glossary as Record<string, Written>).map(([id, n]) => [key(n.name), { id, ...n }]));
/** Anchor of a node on the glossary page. */
export const nodeAnchor = (name: string) => written.get(key(name))?.id ?? key(name);

// Quest id on a map → the page that covers it.
const guideOf = new Map<string, Place>();
for (const [id, g] of Object.entries(eventGuides as unknown as Record<string, { title: string; quests?: GuideQuest[] }>))
  for (const q of g.quests ?? []) guideOf.set(q.map, { label: g.title, href: `/special-quests/guide/${id}/`, area: 'special' });
const placeOf = (id: string): Place => {
  const guide = guideOf.get(id);
  if (guide) return guide;
  const [act, chapter, quest] = id.split('-');
  return {
    label: act === 'e' ? `Epilogue ${chapter}.${quest}` : `${act}.${chapter}.${quest}`,
    href: `/story/quest/${id}/`,
    area: Number(act) <= 5 ? 'early' : act,
  };
};
const WAR: Place = { label: 'Alliance War', href: '/alliance/war/#effects', area: 'war' };

// exact node name → its texts, each with the places that use it
const nodes = new Map<string, Map<string, Map<string, Place>>>();
const add = (name: string, rawText: string, place: Place) => {
  const text = rawText.replace(/\s+/g, ' ').trim();
  const n = tidy(name);
  if (!nodes.has(n)) nodes.set(n, new Map());
  const texts = nodes.get(n)!;
  if (!texts.has(text)) texts.set(text, new Map());
  texts.get(text)!.set(place.href, place);
};
for (const file of [earlyMaps, questMaps, eventMaps] as unknown as MapFile[])
  for (const [id, quest] of Object.entries(file.quests))
    for (const name of new Set([...quest.global, ...quest.fights.flatMap((f) => f.n)])) add(name, file.nodes[name], placeOf(id));
for (const [name, text] of Object.entries(warMap.effects as Record<string, string>)) add(name, text, WAR);
// Guide-wide rules that the maps leave out. Plain Health and Attack boosts aren't worth an entry.
for (const g of Object.values(eventGuides as unknown as Record<string, { quests?: GuideQuest[] }>))
  for (const q of g.quests ?? [])
    for (const n of q.globalNodes ?? []) if (!nodes.has(tidy(n.name)) && !/^(Health|Attack|Champion Boost)$/.test(n.name)) add(n.name, n.text, guideOf.get(q.map)!);

const numbers = (t: string) => new Set(t.replace(/,(?=\d{3})/g, '').match(/\d+(\.\d+)?/g) ?? []);
const within = (a: Set<string>, b: Set<string>) => [...a].every((x) => b.has(x));
/** The same node is often written twice (game wording and ours). Keep the one with more figures, or the shorter if equal. */
function pickTexts(texts: string[]) {
  const kept: string[] = [];
  for (const t of [...texts].sort((a, b) => numbers(b).size - numbers(a).size || a.length - b.length))
    if (!kept.some((k) => within(numbers(t), numbers(k)))) kept.push(t);
  return kept;
}

const families = new Map<string, NodeFamily>();
for (const [name, texts] of nodes) {
  const k = key(name);
  if (!families.has(k)) families.set(k, { id: nodeAnchor(name), name: baseNode(name), levels: [], counters: written.get(k)?.counters ?? [], tip: nodeAnswer(name)?.[0], places: [], areas: [] });
  const family = families.get(k)!;
  const kept = pickTexts([...texts.keys()]);
  const label = name.slice(family.name.length).replace(/^[\s-]+|[()]/g, '').trim();
  for (const text of kept) {
    const where = kept.length > 1 ? [...new Set([...texts.get(text)!.values()].map((p) => p.label))].join(', ') : undefined;
    family.levels.push({ label, text, where });
  }
  for (const places of texts.values()) for (const p of places.values()) if (!family.places.some((x) => x.href === p.href)) family.places.push(p);
}
// Hand-written entries for nodes that aren't on any map here.
for (const [k, n] of written)
  if (!families.has(k)) families.set(k, { id: n.id, name: n.name, levels: [{ label: '', text: n.summary }], tip: nodeAnswer(n.name)?.[0], counters: n.counters ?? [], places: [], areas: [] });

const areaOrder = AREAS.map(([id]) => id);
export const nodeFamilies = [...families.values()].map((f) => {
  // Levels with the same text are written once ("1, 2").
  const levels: NodeLevel[] = [];
  for (const l of f.levels.sort((a, b) => a.label.localeCompare(b.label, 'en', { numeric: true }))) {
    const same = levels.find((x) => x.text === l.text && x.where === l.where);
    if (same) same.label = [same.label, l.label].filter(Boolean).join(', ');
    else levels.push({ ...l });
  }
  if (levels.length > 1) for (const l of levels) if (!l.label && !l.where) l.label = 'No number';
  const places = f.places.sort((a, b) => areaOrder.indexOf(a.area) - areaOrder.indexOf(b.area) || a.label.localeCompare(b.label, 'en', { numeric: true }));
  return { ...f, levels, places, areas: areaOrder.filter((a) => places.some((p) => p.area === a)) };
}).sort((a, b) => a.name.replace(/^\W+/, '').localeCompare(b.name.replace(/^\W+/, ''), 'en', { numeric: true }));

const ids = new Set(nodeFamilies.map((f) => f.id));
if (ids.size !== nodeFamilies.length) throw new Error('nodeFamilies: two nodes share an anchor');
