// Mastery data. Names, requirements, unlock cores and effects come from the MCOC wiki
// (Masteries page). Max ranks and node positions come from the in-game trees.
// All max ranks confirmed in-game.

export type Tree = 'offense' | 'defense' | 'proficiencies';
export type Cores = { stony?: number; carbo?: number; cls?: { name: string; n: number } };

export interface Mastery {
  id: string;
  tree: Tree;
  name: string;
  short: string;
  max: number | null;
  x: number; // pixel position on the tree stage (node centre)
  y: number;
  req?: string; // prerequisite mastery id (needs rank 1)
  gate?: number; // points required in this tree
  level: number; // summoner level
  cores: Cores;
  effect: string; // rank 1 effect, from the wiki
  maxEffect?: string; // maximum-rank effect, where the wiki gives it
  cls?: string; // class-specific mastery
}

const S = (n: number): Cores => ({ stony: n });
const C = (n: number): Cores => ({ carbo: n });
const K = (name: string, n: number): Cores => ({ cls: { name, n } });
const none: Cores = {};

export const masteries: Mastery[] = [
  // ---------------- OFFENSE ----------------
  { id: 'strength', tree: 'offense', name: 'Strength', short: 'STR', max: 9, x: 90, y: 150, level: 7, cores: none, effect: 'Increase the Attack of all Champions by 6.', maxEffect: 'Max +33 Attack' },
  { id: 'greater-strength', tree: 'offense', name: 'Greater Strength', short: 'GST', max: 9, x: 170, y: 150, req: 'strength', level: 8, cores: none, effect: 'Increase the Attack of all Champions by 1.6% of their base Attack.', maxEffect: 'Max +8%' },
  { id: 'pierce', tree: 'offense', name: 'Pierce', short: 'PRC', max: 3, x: 250, y: 120, req: 'greater-strength', level: 9, cores: S(2), effect: 'Critical Hits from your Champions ignore an additional 5.0% Armor and Resistances.', maxEffect: 'Max 15.0%' },
  { id: 'courage', tree: 'offense', name: 'Courage', short: 'CRG', max: 3, x: 250, y: 182, req: 'greater-strength', level: 8, cores: none, effect: "Your Champions passively increase Attack during their attacks by 10.0% while they're below 50% Health.", maxEffect: 'Max 20.0%' },
  { id: 'lesser-precision', tree: 'offense', name: 'Lesser Precision', short: 'LPR', max: 5, x: 330, y: 90, req: 'pierce', level: 10, cores: none, effect: 'Increase the Critical Rating of all Champions by 25.0.', maxEffect: 'Max 125.0' },
  { id: 'precision', tree: 'offense', name: 'Precision', short: 'PRE', max: 5, x: 410, y: 90, req: 'lesser-precision', level: 12, cores: S(5), effect: 'Increase the Critical Rating of all Champions by 85.0.', maxEffect: 'Max 425.0' },
  { id: 'lesser-cruelty', tree: 'offense', name: 'Lesser Cruelty', short: 'LCR', max: 5, x: 330, y: 152, req: 'pierce', level: 10, cores: none, effect: 'Increase the Critical Damage Rating of all Champions by 30.0.', maxEffect: 'Max 150.0' },
  { id: 'cruelty', tree: 'offense', name: 'Cruelty', short: 'CRU', max: 5, x: 410, y: 152, req: 'lesser-cruelty', level: 12, cores: S(5), effect: 'Increase the Critical Damage Rating of all Champions by 95.0.', maxEffect: 'Max 475.0' },
  { id: 'extended-fury', tree: 'offense', name: 'Extended Fury', short: 'EXF', max: 4, x: 330, y: 238, gate: 4, level: 9, cores: none, effect: "Increase the duration of your Champion's Fury Buffs by 0.2 second(s).", maxEffect: 'Max 0.8 second(s)' },
  { id: 'enhanced-fury', tree: 'offense', name: 'Enhanced Fury', short: 'ENF', max: 4, x: 410, y: 238, req: 'extended-fury', level: 13, cores: none, effect: "Increase the Potency of your Champion's Fury Buffs by 2.0%.", maxEffect: 'Max 8.0%' },
  { id: 'pure-skill', tree: 'offense', name: 'Pure Skill', short: 'PSK', max: 5, x: 490, y: 120, gate: 15, level: 15, cores: K('Skill', 5), cls: 'Skill', effect: 'With extensive field training, Skill Champions ignore an additional 4.0% enemy Armor and Resistances with Critical Hits.', maxEffect: 'Max 64.0%' },
  { id: 'mutagenesis', tree: 'offense', name: 'Mutagenesis', short: 'MUT', max: 5, x: 490, y: 208, gate: 15, level: 15, cores: K('Mutant', 5), cls: 'Mutant', effect: 'Rapid mutagenesis in your Mutant Champions causes Bleed Debuffs to expire 0.5 second(s) faster.', maxEffect: 'Max 2.5 second(s)' },
  { id: 'glass-cannon', tree: 'offense', name: 'Glass Cannon', short: 'GC', max: 3, x: 565, y: 90, gate: 15, level: 17, cores: S(3), effect: 'Increase the Attack of all Champions by 2.4% of their base Attack, but reduce their maximum Health by 2.4% of their base Health.', maxEffect: 'Max 7.2%' },
  { id: 'recoil', tree: 'offense', name: 'Recoil', short: 'REC', max: 3, x: 645, y: 90, req: 'glass-cannon', level: 18, cores: C(1), effect: 'Your Champions increase Attack during Special Attacks by 30.0%, but they sacrifice 5.0% Health for each activation of Special Attack 1 and 2.', maxEffect: 'Max 60.0% and 10.0%' },
  { id: 'liquid-courage', tree: 'offense', name: 'Liquid Courage', short: 'LC', max: 3, x: 725, y: 60, req: 'recoil', level: 20, cores: C(1), effect: 'Increase the Attack of all Champions by 10.0%, but they suffer a permanent Poison Debuff that drains 0.6% Health each second.', maxEffect: 'Max 30.0% and 0.6%' },
  { id: 'double-edge', tree: 'offense', name: 'Double Edge', short: 'DE', max: 3, x: 725, y: 120, req: 'recoil', level: 20, cores: C(2), effect: 'Increase the Attack of all Champions by 10.0%, but up to 10.0% Health is lost by a Bleed Debuff over 8.0 seconds.', maxEffect: 'Max 30.0%, 20.0%, and 16.0' },
  { id: 'despair', tree: 'offense', name: 'Despair', short: 'DSP', max: 3, x: 565, y: 208, gate: 15, level: 17, cores: C(2), effect: 'Debuffs applied to enemies reduce their healing and Regeneration effects by 5.0% each.', maxEffect: 'Up to a max of 100%' },
  { id: 'deep-wounds', tree: 'offense', name: 'Deep Wounds', short: 'DW', max: 5, x: 645, y: 182, req: 'despair', level: 18, cores: { carbo: 1, stony: 2 }, effect: "Bleed Debuffs your Champions inflict lasts 0.5s longer. If they have more Current Health than their Opponent, Bleed Debuffs inflict an instant Bleed dealing 0.2% of the Opponent's Max Health as Direct Damage." },
  { id: 'assassin', tree: 'offense', name: 'Assassin', short: 'ASN', max: 5, x: 725, y: 210, req: 'deep-wounds', level: 19, cores: { carbo: 1, stony: 2 }, effect: "Against enemies below 18% Health, your Champions gain 20.0% Attack and decrease enemies' defensive Ability Accuracy by 12.0%. If enemies start the fight below 18%, your Champions also gain 30% offensive Ability Accuracy." },
  { id: 'unfazed', tree: 'offense', name: 'Unfazed', short: 'UNF', max: 5, x: 645, y: 238, req: 'despair', level: 18, cores: { carbo: 1, stony: 2 }, effect: 'When an enemy Evades, your Champions have a 17.0% chance to stack +150.0 Critical Damage Rating for their next Critical Hit and become Unstoppable for 1.0 second(s).' },

  // ---------------- DEFENSE ----------------
  { id: 'vitality', tree: 'defense', name: 'Vitality', short: 'VIT', max: 9, x: 60, y: 148, level: 7, cores: none, effect: 'Increase the Health of all Champions by 24.' },
  { id: 'greater-vitality', tree: 'defense', name: 'Greater Vitality', short: 'GVI', max: 9, x: 140, y: 148, req: 'vitality', level: 8, cores: none, effect: 'Increase the Health of all Champions by 1.6%.' },
  { id: 'salve', tree: 'defense', name: 'Salve', short: 'SLV', max: 3, x: 218, y: 90, req: 'greater-vitality', level: 8, cores: S(2), effect: 'Your Champions recover 1.0 Health twice per second for 60 seconds. No effect on robots.' },
  { id: 'recovery', tree: 'defense', name: 'Recovery', short: 'RCV', max: 3, x: 297, y: 90, req: 'salve', level: 11, cores: none, effect: 'Increase the amount of Health your Champions recover by 5.0% from all sources.' },
  { id: 'energy-resistance', tree: 'defense', name: 'Energy Resistance', short: 'ERS', max: 4, x: 258, y: 148, req: 'greater-vitality', level: 11, cores: none, effect: 'Increase Resistance against Energy damage by 1.0% for all Champions.' },
  { id: 'physical-resistance', tree: 'defense', name: 'Physical Resistance', short: 'PRS', max: 4, x: 337, y: 148, req: 'energy-resistance', level: 10, cores: S(1), effect: 'Increase Resistance against Physical damage by 1.0% for all Champions.' },
  { id: 'block-proficiency', tree: 'defense', name: 'Block Proficiency', short: 'BLP', max: 4, x: 218, y: 205, req: 'greater-vitality', level: 9, cores: none, effect: 'Increase the Block Proficiency of your Champions by 2.0%.' },
  { id: 'perfect-block', tree: 'defense', name: 'Perfect Block', short: 'PFB', max: 4, x: 297, y: 205, req: 'block-proficiency', level: 10, cores: none, effect: 'While Blocking, your Champions have a 1.0% chance to perform a Perfect Block.' },
  { id: 'stand-your-ground', tree: 'defense', name: 'Stand Your Ground', short: 'SYG', max: 5, x: 375, y: 205, req: 'perfect-block', level: 11, cores: S(1), effect: 'While Blocking, your Champions have a 17.0% chance to resist a Block Break.' },
  { id: 'collar-tech', tree: 'defense', name: 'Collar Tech', short: 'CLT', max: 5, x: 455, y: 118, gate: 15, level: 15, cores: K('Tech', 5), cls: 'Tech', effect: 'Retrofit Tech Champions with a field that inhibits enemy Power Gain by 4.0%.' },
  { id: 'serum-science', tree: 'defense', name: 'Serum Science', short: 'SRS', max: 5, x: 455, y: 205, gate: 15, level: 15, cores: K('Science', 5), cls: 'Science', effect: 'Give Science Champions a Serum of +2.0% Energy Resistance.' },
  { id: 'willpower', tree: 'defense', name: 'Willpower', short: 'WIL', max: 3, x: 535, y: 90, gate: 15, level: 17, cores: C(2), effect: 'For each new type of detrimental effect your Champions suffer, they regenerate 0.5% Health per second and gain +2.0% Armor until that effect expires. No effect on robots.' },
  { id: 'coagulate', tree: 'defense', name: 'Coagulate', short: 'COA', max: 3, x: 615, y: 60, req: 'willpower', level: 19, cores: C(1), effect: 'Decrease the effectiveness of enemy Bleed effects, reducing their damage by 10.0%.' },
  { id: 'suture', tree: 'defense', name: 'Suture', short: 'SUT', max: 3, x: 693, y: 60, req: 'coagulate', level: 20, cores: C(1), effect: 'Reduce the duration of enemy Bleed effects by 10.0%.' },
  { id: 'inequity', tree: 'defense', name: 'Inequity', short: 'INQ', max: 3, x: 615, y: 120, req: 'willpower', level: 18, cores: C(2), effect: 'Reduce incoming Attack damage by 2.0% for each detrimental effect on the target.' },
  { id: 'resonate', tree: 'defense', name: 'Resonate', short: 'RSN', max: 3, x: 693, y: 120, req: 'inequity', level: 19, cores: C(2), effect: 'Contact with Physical Attacks resonates in enemies, reducing their Attack by 7.0% for 7.0 seconds.' },

  // ---------------- PROFICIENCIES ----------------
  { id: 'wisdom', tree: 'proficiencies', name: 'Wisdom', short: 'WIS', max: 3, x: 90, y: 60, level: 6, cores: none, effect: 'Earn +10 XP with all Summoner XP rewards.' },
  { id: 'intelligence', tree: 'proficiencies', name: 'Intelligence', short: 'INT', max: 5, x: 170, y: 60, req: 'wisdom', level: 7, cores: S(1), effect: 'Increase all Summoner XP rewards by 4.0%.' },
  { id: 'pittance', tree: 'proficiencies', name: 'Pittance', short: 'PIT', max: 3, x: 330, y: 60, level: 12, cores: S(2), effect: 'Earn +1 Gold with all Gold rewards.' },
  { id: 'prosperity', tree: 'proficiencies', name: 'Prosperity', short: 'PRO', max: 3, x: 410, y: 60, req: 'pittance', level: 13, cores: none, effect: 'Increase all Gold rewards by 0.4%.' },
  { id: 'limber', tree: 'proficiencies', name: 'Limber', short: 'LMB', max: 5, x: 170, y: 175, level: 9, cores: none, effect: 'Rigorous mental and physical training reduces the duration of enemy Stun effects by 8.0%.' },
  { id: 'parry', tree: 'proficiencies', name: 'Parry', short: 'PRY', max: 3, x: 90, y: 175, req: 'limber', level: 10, cores: S(3), effect: 'Timing a Block right when attacked reduces damage by 20.0%. If contact is made, Stun attackers for up to 1.5 second(s). Stun duration increases with Perfect Block Chance.' },
  { id: 'stupefy', tree: 'proficiencies', name: 'Stupefy', short: 'STP', max: 3, x: 250, y: 118, req: 'parry', level: 11, cores: none, effect: 'When your Champions inflict Stun, it lasts for 0.1 additional second(s).' },
  { id: 'petrify', tree: 'proficiencies', name: 'Petrify', short: 'PTR', max: 3, x: 290, y: 175, req: 'parry', level: 11, cores: none, effect: 'When your Champions inflict Stun, they also reduce enemy Health and Power gains by up to 10.0% for the duration of the Stun.' },
  { id: 'pacify', tree: 'proficiencies', name: 'Pacify', short: 'PCF', max: 3, x: 370, y: 175, req: 'petrify', level: 12, cores: none, effect: 'When your Champions inflict Stun, they also reduce enemy ability triggers by 10.0% for the duration of the Stun.' },
  { id: 'dexterity', tree: 'proficiencies', name: 'Dexterity', short: 'DEX', max: 3, x: 250, y: 232, req: 'limber', level: 10, cores: S(2), effect: 'Evade all attacks while Dodging back. Dodging an attack in this way grants +10.0% Critical Rate for your next attack.' },
  { id: 'cosmic-awareness', tree: 'proficiencies', name: 'Cosmic Awareness', short: 'CAW', max: 5, x: 490, y: 90, gate: 11, level: 15, cores: K('Cosmic', 5), cls: 'Cosmic', effect: 'Imbue Cosmic Champions with perception rivalling Heimdall, reducing enemy Armor Up effectiveness by 2.5%.' },
  { id: 'mystic-dispersion', tree: 'proficiencies', name: 'Mystic Dispersion', short: 'MDI', max: 5, x: 490, y: 175, gate: 11, level: 15, cores: K('Mystic', 5), cls: 'Mystic', effect: 'Your Mystic Champions accrue 2.0% Power each time an enemy beneficial effect expires.' },
  ...(['Cosmic', 'Tech', 'Mystic', 'Mutant', 'Science', 'Skill'] as const).map((c, i): Mastery => ({
    id: 'detect-' + c.toLowerCase(), tree: 'proficiencies', name: 'Detect ' + c, short: 'D' + c.slice(0, 2).toUpperCase(),
    max: 3, x: 570 + (i % 3) * 78, y: 60 + Math.floor(i / 3) * 70, gate: 11, level: 16, cores: K(c, 10), cls: c,
    effect: `Reveal the hidden Class of ${c} enemies up to 1.0 steps away on a Quest Map. This information is shared with allies.`,
  })),
  { id: 'scouter-lens', tree: 'proficiencies', name: 'Scouter Lens', short: 'SCL', max: 3, x: 570, y: 200, gate: 11, level: 16, cores: C(1), effect: 'Reveal the hidden Hero Rating and Star Rating of enemies up to 1.0 steps away on a Quest Map. This information is shared with allies.' },
];

export const treeInfo: Record<Tree, { label: string; width: number; height: number }> = {
  offense: { label: 'Offense', width: 800, height: 290 },
  defense: { label: 'Defense', width: 780, height: 260 },
  proficiencies: { label: 'Proficiencies', width: 800, height: 290 },
};

// Point sources (wiki): up to 63 Mastery points.
export const pointSources = [
  '1 point for each Summoner Level gained from Levels 7-60, 65, and 70',
  '1 point for completing each Chapter of Act 4',
  '1 point for completing The Necropolis',
  '1 point from the Radiance Store',
];

// The "Suicides" loadout, as set up in-game (60 points).
export const suicidesLoadout: Record<string, number> = {
  strength: 1, 'greater-strength': 1, courage: 1, pierce: 1, 'lesser-precision': 1, precision: 4, 'lesser-cruelty': 1, cruelty: 5,
  'glass-cannon': 1, recoil: 1, 'liquid-courage': 3, 'double-edge': 3, despair: 3, 'deep-wounds': 5, assassin: 1,
  vitality: 1, 'greater-vitality': 1, salve: 1, recovery: 3, 'energy-resistance': 1, 'physical-resistance': 4, 'block-proficiency': 4, willpower: 3, coagulate: 2,
  limber: 1, parry: 3, stupefy: 3, dexterity: 1,
};
