// Story quest data: Acts 6-9 and the Epilogue from the act JSON exports (src/data/story.json),
// Acts 1-5 from src/data/story-acts-1-5.json. Placeholder values ("UNKNOWN", "not captured") are stripped at import,
// so everything in here is real data. To update, re-run the import with newer exports.
import data from './story.json';
import earlyData from './story-acts-1-5.json';
import { championPicker } from './championPicker';

export interface Boss {
  name: string; chapterBoss: boolean; championId?: string; class?: string; tags?: string[];
  originalAppearance?: string; questNotes?: string;
  bossNodes?: { name: string; effect: string }[];
  keyImmunitiesAndResistances?: { immunities?: string[]; resistances?: string[] };
  coreMechanicsSummary?: Record<string, string>;
  coreAbilities?: { name: string; effect: string }[];
  specials?: Record<string, string>;
  phases?: { phase: number; name?: string; hpRange?: string; healthCap?: string; mechanics?: string; removalRule?: string; strategy?: string }[];
  forms?: { name: string; treatedAs?: string; mechanics?: string }[];
  suicideFriendly?: boolean; suicideNotes?: string;
  coreMechanics?: string; weakness?: string;
  recommendedCounters?: { champion: string; why?: string; url?: string }[];
  countersNote?: string;
  countersSource?: { label: string; url: string };
}
export interface PathFight { fightNumber: number; defender: string; classes?: string; pathNodes?: string[]; primaryChamp?: string; backupChamp?: string; notes?: string }
export interface PathGuide { recommendedTeam?: string; globalNotes?: string; tipsEstimated?: boolean; paths: { name: string; partial?: boolean; team?: string; notes?: string; fights: PathFight[] }[] }
export interface StoryQuest {
  id: string; act: number | string; chapter: number; questNumber: number; title: string;
  energyPerTile?: number; questType?: string; choiceNodeBeforeBoss?: boolean; releaseDate?: string;
  routes?: { label: string; classGate?: string }[];
  progressionReq?: string; classOrTagGates?: string; keyNotes?: string;
  difficulty?: { score: number; label: string; why?: string };
  standard?: { teams?: string; strategy?: string };
  suicides?: { verdict?: string; teams?: string; strategy?: string; masteryTweaks?: string; hazards?: string; basis?: string };
  pathGuide?: PathGuide;
  source?: { label: string; url: string; note?: string };
  rewards?: Record<string, string[]>;
  bosses: Boss[];
}
export interface StoryChapter {
  id: string; chapter: number; title: string; releaseDate?: string; milestone?: string;
  energyCompletion?: number; energyExploration?: number;
  rewards?: Record<string, string[]>; quests: StoryQuest[];
}
export interface StoryAct {
  act: number; title: string; releaseDate?: string; energyPerTile?: number; progressionUnlock?: string;
  actRewards?: string[]; actMechanics?: Record<string, string>; globalNodes?: { name: string; effect: string }[];
  energyPerChapterCompletion?: number; energyPerChapterExploration?: number; summary?: string;
  rarityRestriction?: string; progressionUnlocks?: string[]; majorUpdates?: string[]; rewards?: Record<string, string[]>;
  chapters: StoryChapter[];
}

export const storyActs = [earlyData, data].flatMap((d) => (d as unknown as { acts: StoryAct[] }).acts);
export const getAct = (n: number) => storyActs.find((a) => a.act === n);
export const allStoryQuests = () =>
  storyActs.flatMap((a) => a.chapters.flatMap((c) => c.quests.map((q) => ({ act: a, chapter: c, quest: q }))));
/** The champions a quest's own path and boss picks name most often, for quests with no written team. */
export function topPicks(q: StoryQuest, names: string[], count = 6) {
  const pick = championPicker(names);
  const texts = [
    ...(q.pathGuide?.paths ?? []).flatMap((p) => [p.team, ...p.fights.flatMap((f) => [f.primaryChamp, f.backupChamp])]),
    ...q.bosses.flatMap((b) => (b.recommendedCounters ?? []).map((c) => c.champion)),
  ];
  const tally = new Map<string, number>();
  for (const t of texts) for (const n of t ? pick(t) : []) tally.set(n, (tally.get(n) ?? 0) + 1);
  // Only champions picked more than once, and only when there are enough of them to be worth listing.
  const repeat = [...tally].filter(([, n]) => n > 1);
  return repeat.length < 3 ? [] : repeat.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, count).map(([n]) => n);
}
export const questLabel = (act: number, q: StoryQuest) =>
  act === 10 ? `Epilogue ${q.chapter}.${q.questNumber}` : `Act ${act}.${q.chapter}.${q.questNumber}`;
export const questTypeLabel = (q: StoryQuest) =>
  q.questType === 'boss-choice' ? `Choose 1 of ${q.bosses.length} bosses`
  : q.questType === 'returning-chapter-boss' ? 'Returning chapter boss'
  : q.questType === 'chapter-boss' ? 'Chapter boss' : q.questType === 'single-boss' ? 'Single boss' : '';
export const difficultyStyle = (score?: number) => (score ?? 0) >= 4 ? 'text-red-300 border-red-500/40 bg-red-500/10' : (score ?? 0) === 3 ? 'text-amber-300 border-amber-500/40 bg-amber-500/10' : 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10';
export const verdictStyle = (v?: string) => /^not/i.test(v ?? '') ? 'text-red-300 border-red-500/40 bg-red-500/10' : 'text-amber-300 border-amber-500/40 bg-amber-500/10';
export const pretty = (k: string) =>
  k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
export const storyCount = (act: number) => getAct(act)?.chapters.reduce((n, c) => n + c.quests.length, 0) ?? 0;
