// Class Collectives: rank bonuses and rewards from Kabam's announcement
// (https://playcontestofchampions.com/news/collectives/), points from Kabam's
// Collectives livestream (https://www.youtube.com/watch?v=EDHzxW1oOkI).

/** Ranks that give the same bonus in every class. */
export const sharedRanks: Record<number, string> = {
  1: 'Base Health +3%',
  2: 'Base Attack Rating +3%',
  5: 'Class Advantage effect +5%',
  6: 'Base Health +3%',
  7: 'Base Attack Rating +3%',
  11: 'Base Health +6%',
  14: 'Base Health +6% and Base Attack Rating +6%',
  16: 'Base Attack Rating +6%',
  19: 'Combat Adrenaline Rate +10%',
  21: 'Base Health +6%',
  23: 'Combat Spirit Rate +25%',
  24: 'Might Generation +0.25 per second',
};

/** Empowered Grace Crystals per rank (Rank 25 gives a Greater Empowered Crystal instead). */
export const crystals: Record<number, number> = { 3: 1, 4: 2, 5: 3, 8: 4, 9: 6, 10: 10, 13: 4, 14: 6, 15: 10, 18: 4, 19: 6, 20: 10 };

/** Ranks that also give a class emote and title (I to V). */
export const cosmeticRanks = [5, 10, 15, 20, 25];

export interface ClassCollective {
  name: string;
  title: string;
  colour: string;
  /** Ranks where this class differs from the others. */
  ranks: Record<number, string>;
}

export const collectives: ClassCollective[] = [
  {
    name: 'Cosmic',
    title: 'Intergalactic',
    colour: 'text-sky-300',
    ranks: {
      3: 'Armor Penetration +100',
      4: 'Personal Armor Break potency +5%',
      8: 'Critical Damage Rating +80',
      9: 'With Class Advantage: Armor Penetration +300',
      10: 'Block Proficiency +400 while a personal Power Gain or Energize Buff is active',
      12: 'Block Proficiency +200',
      13: 'Personal Pierce potency +5%',
      15: 'Every 10th personal Incinerate or Bleed you inflict builds 100% Bonus Damage for your next hit',
      17: 'Block Penetration +50',
      18: 'Personal Aptitude and Intensify potency +5%',
      20: 'Your 20th, 40th and 80th personal Buff raise current Health by 3%, 2% and 1%',
      22: 'Energy Resistance +300',
      25: 'A personal True Strike, True Accuracy or Undermine builds 120% Bonus Damage for the last hit of a Special',
    },
  },
  {
    name: 'Tech',
    title: 'Mechanized',
    colour: 'text-blue-300',
    ranks: {
      3: 'Armor Rating +100',
      4: 'Personal Shock, Incinerate and Plasma potency +5%',
      8: "Opponent's Critical Penetration -5",
      9: 'With Class Advantage: Armor Rating +400',
      10: 'Block Proficiency +400 while a personal Rupture or Auto-Block is active',
      12: 'Block Proficiency +200',
      13: 'Personal Regeneration potency +5%',
      15: 'Every 10th personal Shock or Power Burn you inflict builds 100% Bonus Damage for your next hit',
      17: 'Block Penetration +50',
      18: 'Personal Cowardice potency +10%',
      20: 'Your 10th, 20th and 40th personal Armor Up raise current Health by 3%, 2% and 1%',
      22: 'Perfect Block Chance +5%',
      25: 'Inflicting a personal Heal Block builds 120% Bonus Damage for the last hit of a Special',
    },
  },
  {
    name: 'Mutant',
    title: 'Adapted',
    colour: 'text-amber-300',
    ranks: {
      3: 'Special Damage +5%',
      4: 'Personal Prowess potency +5%',
      8: 'Personal Daunted potency +5%',
      9: 'With Class Advantage: Critical Rating +200 during Special Attacks',
      10: 'Block Proficiency +400 while a personal Daunted or Power Efficiency is active',
      12: 'Block Proficiency +200',
      13: 'Personal Regeneration potency +5%',
      15: 'Every 10th personal Neuroshock or Bleed you inflict builds 100% Bonus Damage for your next hit',
      17: 'Block Penetration +50',
      18: 'Personal Neuroshock potency +5%',
      20: 'Your 10th, 20th and 40th personal Prowess raise current Health by 3%, 2% and 1%',
      22: 'With Class Advantage: Special Damage +5%',
      25: 'Activating a personal Regeneration or Unblockable builds 120% Bonus Damage for the last hit of a Special',
    },
  },
  {
    name: 'Skill',
    title: 'Battle-Worn',
    colour: 'text-red-300',
    ranks: {
      3: 'Critical Rating +100*',
      4: 'Personal Bleed potency +5%',
      8: 'Critical Damage Rating +100',
      9: 'With Class Advantage: Physical Resistance +150',
      10: 'Block Proficiency +400 while a personal Precision or Bleed is active',
      12: 'Block Proficiency +200',
      13: 'Personal Precision potency +5%',
      15: 'Every 15th Guaranteed Critical Hit gets 100% Bonus Damage on that hit',
      17: 'Block Penetration +100',
      18: 'Personal Cruelty potency +5%',
      20: "The 15th, 30th and 60th non-damaging Debuff from an opponent that fails (not by chance) raise current Health by 3%, 2% and 1%",
      22: 'Physical Resistance +300',
      25: 'Removing a Debuff with a personal Purify or Cleanse builds 120% Bonus Damage for the last hit of a Special',
    },
  },
  {
    name: 'Science',
    title: 'Scholarly',
    colour: 'text-emerald-300',
    ranks: {
      3: 'Physical and Energy Resistance +50',
      4: 'Personal Fury potency +2.5%',
      8: 'Critical Resistance +70',
      9: 'With Class Advantage: Physical and Energy Resistance +150',
      10: 'Block Proficiency +400 while a personal Fury or Weakness is active',
      12: 'Block Proficiency +300',
      13: 'Personal Weakness potency +5%',
      15: 'Every 15th personal burst of damage you deal builds 100% Bonus Damage for your next hit',
      17: 'Block Penetration +25',
      18: 'Personal Power Sting potency +2.5%',
      20: 'The 20th, 40th and 80th personal Debuff you inflict raise current Health by 3%, 2% and 1%',
      22: 'Physical Penetration +150',
      25: 'Inflicting a personal Wither or Petrify builds 120% Bonus Damage for the last hit of a Special',
    },
  },
  {
    name: 'Mystic',
    title: 'Supernatural',
    colour: 'text-purple-300',
    ranks: {
      3: 'Energy Resistance +100',
      4: 'Personal Poison potency +5%',
      8: 'Critical Damage Rating +50',
      9: 'With Class Advantage: Energy Resistance +300',
      10: 'Block Proficiency +400 while a personal Neutralize or Fate Seal is active',
      12: 'Block Proficiency +200',
      13: 'Personal Soul Barb potency +2.5%',
      15: 'Every 10th personal Poison or Degeneration* you inflict builds 100% Bonus Damage for your next hit',
      17: 'Block Penetration +50',
      18: 'Personal Degeneration potency +5%',
      20: "The 15th, 30th and 60th time an opponent's Buff fails (not by chance) raise current Health by 3%, 2% and 1%",
      22: 'Regeneration Rate +5%',
      25: 'Removing a Buff with a personal Nullify or Stagger builds 120% Bonus Damage for the last hit of a Special',
    },
  },
];

/** Total points a captain is worth at each rank. */
export const captainPoints = [
  { rank: 1, seven: 1000, six: 660 },
  { rank: 2, seven: 1020, six: 680 },
  { rank: 3, seven: 1070, six: 730 },
  { rank: 4, seven: 1170, six: 830 },
  { rank: 5, seven: 1470, six: null },
];
