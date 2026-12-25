// Node answers and champion picks for the Special Quest fight lists.
// Picks come from the immunities and abilities written on each champion page, so they update with them.
import answers from './nodeAnswers.json';

const table = answers as unknown as Record<string, [string, string[]?]>;
export const baseNode = (n: string) => n.replace(/\s*-\s*\d+(\.\d+)?$|(?<!Special)\s+\d+(\.\d+)?$|\s*\(\d+\)$/, '').trim();
export const nodeAnswer = (name: string) => table[baseNode(name)];

export type Champ = { id: string; name: string; class: string; tags: string[]; immunities: string[]; utility: string[] };

// Cosmic > Tech > Mutant > Skill > Science > Mystic > Cosmic (wiki "Class" page).
const BEATS: Record<string, string> = { Cosmic: 'Tech', Tech: 'Mutant', Mutant: 'Skill', Skill: 'Science', Science: 'Mystic', Mystic: 'Cosmic' };

const IMMUNITY: [string, string][] = [['bi', 'Bleed'], ['pi', 'Poison'], ['ii', 'Incinerate'], ['si', 'Shock'], ['ci', 'Coldsnap']];
const CONDITIONAL = /while|when|only|synergy|resist|reduc|pre-fight|rotating|conditional|tempest|curse|stasis|\bmode\b|\bif\b|against|takes|self-inflicted|\bat \d/i;

const EFFECTS: [string, RegExp][] = [
  ['bleed', /\bBleeds?\b/], ['poison', /\bPoisons?\b/], ['shock', /\bShocks?\b/], ['incinerate', /\bIncinerates?\b/],
  ['coldsnap', /\bColdsnaps?\b/], ['ab', /Armor Break|Armor Shatter(ed)?/], ['hb', /Heal Block\b/], ['nu', /Nullif(y|ies)|Stagger|Fate Seal/],
  ['pc', /Power (Drain|Burn|Lock|Steal)s?\b/], ['sl', /\bSlow\b/], ['ts', /True Strike/],
];
const NOT_INFLICTED = /immun|resist|incoming|purif|paus|(opponent|defender)['’]s (Bleed|Poison|Shock|Incinerate|Nullify)|cannot be/i;

const capsCache = new Map<string, Map<string, string>>();
/** What a champion brings, as need tag → the word to show. */
export function capsOf(c: Champ) {
  let caps = capsCache.get(c.id);
  if (caps) return caps;
  caps = new Map([[c.class, c.class]]); // nodes that ask for a class use its name as the need
  for (const entry of c.immunities) {
    if (CONDITIONAL.test(entry) || !(/immun/i.test(entry) || IMMUNITY.some(([, w]) => entry === w))) continue;
    for (const [tag, word] of IMMUNITY) if (entry.includes(word)) caps.set(tag, `${word} immune`);
  }
  for (const sentence of c.utility.flatMap((u) => u.split(/(?<=\.)\s+|;\s*/))) {
    if (/Purif(y|ies)/.test(sentence) && !/(opponent|defender)[^.]*Purif|cannot be purified/i.test(sentence)) caps.set('pu', 'Purify');
    if (/\b(gains?|grants?)\b[^.]*Unstoppable/i.test(sentence) && !/opponent/i.test(sentence)) caps.set('unst', 'Unstoppable');
    if (/(opponent|their)[^.]*(-\d+%[^.]*Ability Accuracy|Ability Accuracy[^.]*(reduced|-\d))|reduc(es|ing)[^.]*Ability Accuracy/i.test(sentence)
      && !/cannot be reduced/i.test(sentence)) caps.set('aar', 'Ability Accuracy reduction');
    if (NOT_INFLICTED.test(sentence)) continue;
    for (const [tag, re] of EFFECTS) {
      const hit = sentence.match(re);
      if (hit && !caps.has(tag)) caps.set(tag, hit[0].replace(/^Nullifies$/, 'Nullify').replace(/^(Bleed|Poison|Shock|Incinerate)s$/, '$1'));
    }
  }
  const dot = ['bleed', 'poison', 'shock', 'incinerate'].find((t) => caps!.has(t));
  if (dot) caps.set('dot', caps.get(dot)!);
  capsCache.set(c.id, caps);
  return caps;
}

const WEIGHT: Record<string, number> = { Skill: 2.5, Science: 2.5, Mystic: 2.5, Cosmic: 2.5, Tech: 2.5, Mutant: 2.5, coldsnap: 3, incinerate: 3, shock: 3, poison: 3, bleed: 3, bi: 2, pi: 2, ii: 2, si: 2, ci: 2, unst: 2 };
const DAMAGE = ['bleed', 'poison', 'shock', 'incinerate'];
const ANSWER_TO: Record<string, string> = { bleed: 'bi', poison: 'pi', shock: 'si', incinerate: 'ii' };

/** Immunities that shut off the damage a defender deals with their own abilities. */
export const kitNeeds = (defender?: Champ) => new Set(defender ? DAMAGE.filter((t) => capsOf(defender).has(t)).map((t) => ANSWER_TO[t]) : []);

// Nodes that make an answer useless.
const SHUTS_OFF: Record<string, string[]> = {
  Powerful: ['pc'], 'Power Bond': ['pc'], 'Power Struggle': ['pc'], 'Occult Immunity - Heavy': ['nu'], 'Empyreal Defiance': ['nu'], 'Mystic Ward': ['nu'],
  'Force of Will': ['aar'], 'Adamant Axiom': ['aar'], 'Cold Turkey': ['pu'], 'WEAPON - Exceptional X-Gene': ['pu'], 'True Lies': ['ts'],
  'Unhealthy Interactions': ['hb'], 'Empathic Lock': ['pc', 'hb', 'nu'],
};

/** What the fight's nodes call for, minus what the defender or another node shuts off. */
export function fightNeeds(nodes: string[], defender?: Champ) {
  const needs = new Set(nodes.flatMap((n) => nodeAnswer(n)?.[1] ?? []));
  const drop = (...tags: string[]) => tags.forEach((t) => needs.delete(t));
  const names = nodes.map(baseNode);
  for (const word of [...(defender?.immunities.filter((i) => !CONDITIONAL.test(i)) ?? []), ...names.filter((n) => n.startsWith('Immunity ('))]) {
    for (const t of DAMAGE) if (word.toLowerCase().includes(t)) drop(t);
    if (word.includes('Armor Break')) drop('ab');
    if (word.includes('Damaging Effects')) drop(...DAMAGE, 'dot');
    if (word.includes('(Debuffs)')) drop(...DAMAGE, 'dot', 'ab', 'hb', 'nu');
  }
  for (const n of names) if (SHUTS_OFF[n]) drop(...SHUTS_OFF[n]);
  return needs;
}

export type Pick = { id: string; name: string; why: string[]; score: number };

/**
 * Up to `count` champions from `pool`: most of the fight's needs first, then class advantage,
 * then how many guides on this site already use them. `kit` needs come from the defender and count for less.
 */
export function pickChampions(pool: Champ[], needs: Set<string>, defender: Champ | undefined, popularity: (id: string) => number, count = 4, requireMatch = true, kit = new Set<string>()): Pick[] {
  const noImmunity = needs.has('noimm');
  return pool
    .map((c) => {
      const caps = capsOf(c);
      if (noImmunity && (caps.has('pu') || IMMUNITY.some(([t]) => caps.has(t)))) return null;
      const met = [...needs].filter((t) => caps.has(t));
      const advantage = !!defender && BEATS[c.class] === defender.class;
      const disadvantage = !!defender && BEATS[defender.class] === c.class;
      const answers = [...kit].filter((t) => !needs.has(t) && caps.has(t));
      if (requireMatch && !met.length && !answers.length && !advantage) return null;
      const score = met.reduce((sum, t) => sum + 10 * (WEIGHT[t] ?? 1), 0) + 7 * answers.length + (advantage ? 6 : 0) - (disadvantage ? 4 : 0) + Math.min(popularity(c.id), 40) / 8;
      const why = [...new Set([...met, ...answers].map((t) => caps.get(t)!))].slice(0, 3);
      return { id: c.id, name: c.name, why: advantage ? [...why, 'class advantage'] : why, score };
    })
    .filter((p): p is Pick => !!p)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, count);
}

const TAG_NAMES: Record<string, string> = {
  'Offensive: DOT': 'Offensive: Damage Over Time', 'Spider-Verse: Heroes': 'Spider-Verse Heroes', 'Dimensional Beings': 'Dimensional Being',
};

/** Champions that meet a "Tag + Tag" gate, or null when this site has no data for part of it. */
export function gatePool(pool: Champ[], gate: string, years: Record<string, number>) {
  const parts = gate.split(' + ').map((p) => TAG_NAMES[p] ?? p);
  const known = new Set(pool.flatMap((c) => c.tags));
  if (parts.some((p) => !/^20\d\d$/.test(p) && !known.has(`#${p}`))) return null;
  return pool.filter((c) => parts.every((p) => (/^20\d\d$/.test(p) ? years[c.name] === Number(p) : c.tags.includes(`#${p}`))));
}
