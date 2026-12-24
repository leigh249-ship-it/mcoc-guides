// Which guides recommend each champion, for the "Recommended For" list on champion pages.
// Only the fields that pick champions are read (teams, counters, per-fight picks), never
// strategy or notes text, where a champion is often named as a threat or something to avoid.
import { championPicker } from './championPicker';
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
