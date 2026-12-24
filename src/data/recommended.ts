// Which guides recommend each champion, for the "Recommended For" list on champion pages.
// Only the fields that pick champions are read (teams, counters, per-fight picks), never
// strategy or notes text, where a champion is often named as a threat or something to avoid.
import { allStoryQuests, questLabel } from './story';
import { carinaChallenges } from './carina';
import eventGuides from './eventGuides.json';
import abyss from './abyss-of-legends.json';
import labyrinth from './labyrinth-of-legends.json';
import realm from './realm-of-legends.json';
import road from './road-to-the-labyrinth.json';

export type RecommendedCategory = 'Story' | 'Special Quests' | "Carina's Challenges";
export interface Recommendation { title: string; url: string; category: RecommendedCategory; suicidesOnly: boolean }
interface Pick { text: unknown; suicides?: boolean }
interface Source { title: string; url: string; category: RecommendedCategory; picks: Pick[] }

// Short names the guides use, mapped to the champion page name.
const ALIASES: Record<string, string> = {
  Aegon: 'Ægon', G2099: 'Guillotine 2099', CGR: 'Cosmic Ghost Rider', Corvus: 'Corvus Glaive',
  'Prof X': 'Professor X', Kitty: 'Kitty Pryde', Kate: 'Kate Bishop', OML: 'Old Man Logan',
  Hood: 'The Hood', Serpent: 'The Serpent', Overseer: 'The Overseer',
  'Mr. Fantastic': 'Mister Fantastic', 'Mr. Negative': 'Mister Negative', 'Mr. Sinister': 'Mister Sinister',
  'Deathless Thanos': 'Thanos (Deathless)', 'Deathless She-Hulk': 'She-Hulk (Deathless)',
  'Deathless King Groot': 'King Groot (Deathless)', 'Deathless Guillotine': 'Guillotine (Deathless)',
  'Deathless Vision': 'Vision (Deathless)',
  'Immortal Abomination': 'Abomination (Immortal)', 'Immortal Hulk': 'Hulk (Immortal)', 'Immortal Iron Fist': 'Iron Fist (Immortal)',
  'Stark Spidey': 'Spider-Man (Stark Enhanced)', 'Stark Spider-Man': 'Spider-Man (Stark Enhanced)',
  'Stealth Spidey': 'Spider-Man (Stealth Suit)', 'Spider-Man Supreme': 'Spider-Man (Supreme)',
  'Spider-Man (Pavitr)': 'Spider-Man (Pavitr Prabhakar)', 'Miles Morales': 'Spider-Man (Miles Morales)',
  'Black Widow (CV)': 'Black Widow (Claire Voyant)', 'Black Widow Claire Voyant': 'Black Widow (Claire Voyant)',
  'Claire Voyant': 'Black Widow (Claire Voyant)', 'Black Widow Deadly Origin': 'Black Widow (Deadly Origin)',
  'Captain America (IW)': 'Captain America (Infinity War)', 'Captain America Infinity War': 'Captain America (Infinity War)',
  'Cap IW': 'Captain America (Infinity War)', 'Iron Man (IW)': 'Iron Man (Infinity War)',
  'Captain Marvel Classic': 'Captain Marvel (Classic)', 'Scarlet Witch Classic': 'Scarlet Witch (Classic)',
  'Vision Aarkus': 'Vision (Aarkus)', "Daredevil Hell's Kitchen": "Daredevil (Hell's Kitchen)",
  'Joaquin Torres': 'Falcon (Joaquín Torres)', 'Kamala Khan': 'Ms. Marvel (Kamala Khan)',
  'White Magneto': 'Magneto (House of X)', 'X-23': 'Wolverine (X-23)',
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Returns a function that lists the champions a piece of guide text picks.
export function championPicker(names: string[]) {
  const target = new Map<string, string>([...names.map((n) => [n, n] as const), ...Object.entries(ALIASES).filter(([, n]) => names.includes(n))]);
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${[...target.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
  // "Spider-Man (Stealth Suit — note)" is the champion followed by a note.
  const variants = names.filter((n) => / \(.+\)$/.test(n)).map((n) => n.match(/\((.+)\)$/)![1]);
  const noted = new RegExp(`\\((${[...new Set(variants)].map(escape).join('|')})\\s*(?:—|,| - )\\s*`, 'g');

  return (text: string): string[] => {
    const found: { name: string; at: number }[] = [];
    // Hide champion names (some contain brackets) before reading the sentence's own brackets.
    const masked = text.replace(noted, '($1) (').replace(re, (m, _n, at: number, all: string) => {
      const before = all.slice(0, at);
      const after = all.slice(at + m.length);
      // Named as the opponent, a synergy partner or a pre-fight, not as the pick.
      const other = /(?:\b(?:for|vs\.?|against|with|via)|\bw\/)\s+(?:the\s+)?$/i.test(before)
        || /^(?:['’]s (?:Challeng|synergy)| synergy| pre-?fight| \(pre-?fight| \(Orochi)/i.test(after);
      found.push({ name: other ? '' : target.get(m)!, at: 0 });
      return `§${found.length - 1}§`;
    });
    // Names inside brackets count only for alternatives ("or X") and lists ("X, Y").
    const skip = new Set<number>();
    for (const [group] of masked.matchAll(/\((?:[^()]|\([^()]*\))*\)/g)) {
      const inner = group.slice(1, -1).trim();
      if (/^or /i.test(inner) || (/^§\d+§/.test(inner) && /[,+]/.test(inner))) continue;
      for (const m of inner.matchAll(/§(\d+)§/g)) skip.add(Number(m[1]));
    }
    return [...new Set(found.filter((f, i) => f.name && !skip.has(i)).map((f) => f.name))];
  };
}

const usable = (verdict?: string) => !/^not\b/i.test(verdict ?? '');
type Row = Record<string, any>;

function sources(): Source[] {
  const story: Source[] = allStoryQuests().filter((e) => e.act.act >= 6).map(({ act, quest: q }) => ({
    title: `${questLabel(act.act, q)} · ${q.title}`,
    url: `/story/quest/${q.id}`,
    category: 'Story',
    picks: [
      { text: q.standard?.teams },
      ...(usable(q.suicides?.verdict) ? [{ text: q.suicides?.teams, suicides: true }] : []),
      { text: q.pathGuide?.recommendedTeam },
      ...(q.pathGuide?.paths ?? []).flatMap((p) => [{ text: p.team }, ...p.fights.flatMap((f) => [{ text: f.primaryChamp }, { text: f.backupChamp }])]),
      ...q.bosses.flatMap((b) => (b.recommendedCounters ?? []).map((c) => ({ text: c.champion }))),
    ],
  }));

  const carina: Source[] = carinaChallenges.map((c: Row) => ({
    title: c.name,
    url: `/carina/${c.id}`,
    category: "Carina's Challenges",
    picks: [
      { text: c.standard?.teams },
      ...(usable(c.suicides?.verdict) ? [{ text: c.suicides?.teams, suicides: true }, { text: c.suicides?.alternateTeamGuide, suicides: true }] : []),
      { text: c.pathGuide?.recommendedTeam },
      ...(c.pathGuide?.pathFights ?? []).flatMap((f: Row) => [{ text: f.primaryChamp }, { text: f.backupChamp }]),
    ],
  }));

  const events: Source[] = Object.entries(eventGuides as Record<string, Row>).map(([id, g]) => ({
    title: g.title,
    url: `/special-quests/guide/${id}`,
    category: 'Special Quests',
    picks: g.bosses.flatMap((b: Row) => b.counters.map((c: Row) => ({ text: c.champion }))),
  }));

  const legends: Source[] = (
    [['abyss-of-legends', 'Abyss of Legends', abyss], ['labyrinth-of-legends', 'Labyrinth of Legends', labyrinth],
      ['realm-of-legends', 'Realm of Legends', realm], ['road-to-the-labyrinth', 'Road to the Labyrinth', road]] as [string, string, Row][]
  ).map(([slug, title, d]) => ({
    title,
    url: `/special-quests/${slug}`,
    category: 'Special Quests',
    picks: [
      ...(d.team ?? d.teamBlueprint ?? []).map((t: Row) => ({ text: t.topPicks })),
      ...(d.fights ?? d.chapter4Fights ?? []).flatMap((f: Row) => [
        { text: f.standard?.primaryChamps }, { text: f.standard?.backupChamps },
        ...(usable(f.suicides?.verdict) ? [{ text: f.suicides?.teams, suicides: true }] : []),
      ]),
      ...(d.defenders ?? []).map((x: Row) => ({ text: x.counters })),
      ...(d.wolverineCounters ?? []).map((x: Row) => ({ text: x.champion })),
      ...(d.chapters1to3 ?? []).map((x: Row) => ({ text: x.recommendedChamps })),
      ...(d.keyNodeCounters ?? []).map((x: Row) => ({ text: x.topCounters })),
      ...(d.suicidesGuide?.bestFullRunSuicidesTeams ?? d.suicides?.teams ?? []).map((t: Row) => ({ text: t.roster, suicides: true })),
    ],
  }));

  return [...story, ...events, ...legends, ...carina];
}

/** Champion id → the guides that recommend that champion, in site order. */
export function buildRecommended(champions: { id: string; name: string }[]) {
  const ids = new Map(champions.map((c) => [c.name, c.id]));
  const pick = championPicker([...ids.keys()]);
  const result = new Map<string, Recommendation[]>();
  for (const s of sources()) {
    const here = new Map<string, boolean>(); // champion id → only picked for Suicides
    for (const p of s.picks) {
      const texts = Array.isArray(p.text) ? p.text : [p.text];
      for (const text of texts) {
        if (typeof text !== 'string') continue;
        for (const name of pick(text)) {
          const id = ids.get(name)!;
          here.set(id, (here.get(id) ?? true) && !!p.suicides);
        }
      }
    }
    for (const [id, suicidesOnly] of here) {
      if (!result.has(id)) result.set(id, []);
      result.get(id)!.push({ title: s.title, url: s.url, category: s.category, suicidesOnly });
    }
  }
  return result;
}
