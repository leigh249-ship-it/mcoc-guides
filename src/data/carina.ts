// Carina's Challenges data, imported from carina-challenges.json (src/data/carina.json).
// To update the site, replace carina.json with a newer export of the same shape.
import data from './carina.json';

export interface CarinaChallenge {
  id: string; volumeId: string; volume: string; number: number; name: string;
  releaseDateLabel: string; progressionReq: string; questPath: string;
  rosterRestriction: string; keyNotes?: string | null; rewardsSummary?: string | null;
  difficulty: { score: number; label: string; rating: string };
  standard: { teams: string; strategy: string };
  suicides: {
    verdict: string; verdictKey: string; teams: string; alternateTeamGuide?: string | null;
    strategy: string; masteryTweaks?: string | null; hazards?: string | null;
  };
  pathGuide?: PathGuide;
  videos?: { url: string; title: string; by: string }[];
}
export interface PathFight {
  fightNumber: number; defender: string; approxHp?: string | null;
  primaryChamp?: string | null; backupChamp?: string | null; notes?: string | null;
}
export interface PathGuide {
  pathName: string; unit?: string; mapId?: string; legendsMap?: { quest: string; route: string }; recommendedTeam?: string | null; globalNotes?: string | null; pathFights: PathFight[];
}
export interface CarinaVolume {
  id: string; name: string; releaseDateLabel: string; progressionMin: string;
  challengeCount: number; milestonesNote?: string | null;
}

export const carinaMeta = data.meta;
export const carinaVolumes = data.volumes as CarinaVolume[];
export const carinaChallenges = data.challenges as unknown as CarinaChallenge[];
export const suicidesGuide = data.suicidesGuide as {
  summary: { totalChallenges: number; optimal: number; viable: number; notRecommended: number };
  masterySetup: { topic: string; recommendedRankOrRule: string; whyItMatters: string }[];
};

export const carinaMenu = [
  { label: "All Carina's Challenges", href: '/carina' },
  ...carinaVolumes.map((v) => ({ label: v.name, href: `/carina/${v.id}` })),
  { label: 'Suicides Guide', href: '/carina/suicides-guide' },
];

export const verdictStyle: Record<string, string> = {
  optimal: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  viable: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  notRecommended: 'text-red-300 border-red-500/40 bg-red-500/10',
  not_recommended: 'text-red-300 border-red-500/40 bg-red-500/10',
};
