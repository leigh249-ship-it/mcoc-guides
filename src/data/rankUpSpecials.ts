// Special rank-up costs, datamined figures from MCOC Vault (https://mcocvault.com).

// [stars, from rank, class catalysts]. Ranks not listed need Skill class catalysts only.
// Basic, Alpha and Gold are the same as for other champions.
export const karnakCosts: [number, number, string][] = [
  [3, 1, '1× T1 Skill, 1× T1 Cosmic'],
  [3, 3, '1× T2 Skill, 1× T2 Cosmic'],
  [4, 1, '2× T2 Skill, 1× T2 Cosmic'],
  [4, 3, '1× T3 Skill, 1× T3 Cosmic'],
  [4, 4, '2× T4 Skill, 1× T4 Cosmic'],
  [5, 1, '2× T3 Skill, 1× T3 Cosmic'],
  [5, 2, '2× T4 Skill, 1× T4 Cosmic'],
  [5, 3, '2× T4 Skill, 2× T4 Cosmic'],
  [5, 4, '3× T4 Skill, 3× T4 Cosmic'],
  [6, 1, '4× T4 Skill, 3× T4 Cosmic'],
  [6, 2, '1× T5 Skill, 4× T4 Skill, 4× T4 Cosmic'],
  [6, 3, '1× T5 Skill, 1× T5 Cosmic'],
  [6, 4, '2× T6 Skill, 1× T6 Cosmic, 2× T5 Skill, 1× T5 Cosmic'],
  [7, 1, '2× T6 Skill, 2× T6 Cosmic, 2× T5 Skill, 2× T5 Cosmic'],
  [7, 2, '3× T6 Skill, 2× T6 Cosmic, 3× T5 Skill, 2× T5 Cosmic'],
  [7, 3, '3× T6 Skill, 3× T6 Cosmic'],
  [7, 4, '4× T6 Skill, 3× T6 Cosmic'],
  [7, 5, '2× T7 Skill, 2× T7 Cosmic'],
];

// Champions Vault files under a "Superior" class, grouped by the class catalyst they take.
export const superiorGroups: { catalyst: string; champions: string[] }[] = [
  { catalyst: 'Skill', champions: ['Ares', 'Carina (Chronoserpent)', 'Chronoserpent', 'Doombot (Superior)', 'Glykhan'] },
  { catalyst: 'Cosmic', champions: ['Gwenmaster', 'Kang'] },
  { catalyst: 'Science', champions: ['Maestro'] },
  { catalyst: 'Mystic', champions: ['Nameless'] },
];

// Carina's 7-star rank-ups: Cygnus Catalysts for R1→R2 through R5→R6.
export const carinaCygnus = [2, 2, 3, 3, 4];
