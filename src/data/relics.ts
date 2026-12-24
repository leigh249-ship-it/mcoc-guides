// Battlecasts and first-batch Statcasts, summarised from Kabam's academy "Relics" page (values are for 6-star).
// `picks` matches the relic's name inside the bestRelic field of the champion pages.

export interface Battlecast {
  name: string;
  cls: 'Cosmic' | 'Mutant' | 'Mystic' | 'Science' | 'Skill' | 'Tech';
  released?: string;
  prestige?: number;
  striker: string;
  innate: string;
  abilities: [string, string][];
  attributes: string[];
  bonusFor?: string;
  picks?: RegExp;
}

export const battlecasts: Battlecast[] = [
  {
    name: 'Venom', cls: 'Cosmic', released: 'November 2022', prestige: 1731,
    striker: 'Last hit inflicts a Bleed Vulnerability Debuff: +18.41% Bleed potency for 16s.',
    innate: 'Each unique Buff on your champion adds an indefinite +16% Bleed Vulnerability to the opponent (up to 6 Buffs).',
    abilities: [
      ['Ravenous Strike', 'Per unique Buff (up to 6), Bleeds landed on a Bleeding opponent gain 0.24s duration and 2.4% Ability Accuracy.'],
      ['Merciless Strike', 'Per unique Buff (up to 6), hits on a Bleeding opponent gain 2.4% Critical Damage Rating and 4.8% flat Critical Rating.'],
    ],
    attributes: ['+2.4% Fury, Precision and Cruelty potency', '+4.8% Bleed potency', '-9.6% Mutation Buff duration and Cookin’ Meter charge timer'],
  },
  {
    name: 'Thor', cls: 'Cosmic', released: 'November 2022', prestige: 1735,
    striker: 'Last hit grants an Aptitude Buff: +18.41% Fury, Armor Up and Precision potency for 16s.',
    innate: 'Gaining your first indefinite Fury, Precision or Armor Up while Aptitude is active adds an indefinite +2.5% Aptitude. With all three, gain an indefinite Intensify: +28% potency for future Buffs.',
    abilities: [
      ['Ragnarok’s Vigor', 'A Fury grants +3.84% damage dealt for 6s. An indefinite Fury upgrades it to +10.8% for 12s, refreshed by new Buffs.'],
      ['Valhallan Fortitude', 'An Armor Up grants 4.8% damage reduction for 6s. An indefinite one upgrades it to 14.4% for 12s, refreshed by new Buffs.'],
    ],
    attributes: ['+4.8% Fury potency', '+4.8% Precision potency', '+4.8% Armor Up potency'],
  },
  {
    name: 'Ms. Marvel', cls: 'Cosmic', released: 'March 2023', prestige: 1733,
    striker: 'Final hit grants a 12s Precision Buff: +6.9% Critical Rating.',
    innate: 'Hits with True Damage or True Strike fill 1.6% Spirit gauge. Nova and Sersi: activating those Buffs pauses the relic’s Precision.',
    abilities: [
      ['Stellar Defender', 'An Auto-Block or Evade that fails for a reason other than chance takes a 14.4% Direct Damage burst. Nova: each Fury or True Strike gives Special Attacks a 16.8% chance of 3s Unblockable.'],
      ['Air Force Dynamo', 'True Damage or True Strike hits gain 9.6% Critical Rating. Sersi: Special 2 gains +28.81% Critical Rating while True Damage is active, consuming the Buff.'],
    ],
    attributes: ['+14.4% True Damage Buff duration', '+14.4% True Strike Buff duration', '+4.8% Critical Damage Rating'],
    bonusFor: 'Nova, Sersi',
  },
  {
    name: 'Gamora', cls: 'Cosmic', released: 'May 2023', prestige: 1745,
    striker: 'Final hit grants a Stoicism Buff: +23% Ability Accuracy for other Buffs for 10s.',
    innate: 'Each Fury or Cruelty that fails by chance gives +1% Fury and Cruelty Ability Accuracy for the fight (max 40%). Gamora, Hyperion and King Groot also gain from Ability Accuracy failures, +10% each.',
    abilities: [
      ['Master of 83.4%', 'Triggering Fury or Cruelty has a 9.6% chance (more if the Buff was not guaranteed) of a 4s Expertise Buff boosting Fury, Cruelty, Pierce and Precision by 16.68% (max 5).'],
      ['Godslayer Proficiency', 'Fury and Cruelty last 0.25s longer for each earlier one of that type this fight (max +5s). Gamora and King Groot gain 14.4% Spirit rate during Godslayer or Malice cooldowns.'],
    ],
    attributes: ['+7.2% Fury and Cruelty duration', '+4.8% Fury and Cruelty Ability Accuracy', '+2.4% Fury and Cruelty potency'],
    bonusFor: 'Gamora, Hyperion, King Groot',
  },
  {
    name: 'The Cosmic Egg', cls: 'Cosmic', released: 'October 2025',
    striker: 'Venom the Duck: the first hit activates every Symbiote Buff locked in the RNA Bank, which holds up to 6.',
    innate: 'RNA Mutation: Buffs activated from the RNA Bank last longer.',
    abilities: [['Toxic Armor Chance', 'Toxic Armor Buffs gain Ability Accuracy.']],
    attributes: ['Three slots, each choosing from RNA Fury, Precision, Power Rate, Armor Up, Regeneration or Perfect Block: start a fight with that Buff banked if none is there'],
  },
  {
    name: 'Storm', cls: 'Mutant', released: 'November 2022', prestige: 1736,
    striker: 'Grants a Rampage Buff: +6.9% Attack while Unblockable for 9s.',
    innate: 'Each hit landed while Unblockable gives +6.62% Prowess potency for the fight (max 10).',
    abilities: [
      ['Burst of Damage', 'The next Unblockable hit grants +7.2% Attack while Unblockable for 7s (25s cooldown). #Offensive: Burst champions get half as much again.'],
      ['Prowess Threshold', 'A Special Attack with 5+ Prowess inflicts -7.2% Energy Resistance for its length. Doubled for #Offensive: Burst champions.'],
    ],
    attributes: ['+9.6% Prowess duration', '+28.81% Unblockable duration', '-7.2% opponent Energy Resistance'],
  },
  {
    name: 'Wolverine', cls: 'Mutant', released: 'November 2022', prestige: 1738,
    striker: 'Grants a Rejuvenate Buff: +6.9% Regeneration Rate for 7s.',
    innate: 'After 15s total of Regeneration, gain an indefinite Vicious: +20% damaging Debuff potency (max 3).',
    abilities: [
      ['Bleed Accuracy', '+19.21% Bleed Ability Accuracy while Regenerating.'],
      ['Heal Block Resist', 'Once per fight, a 21.01% chance to Purify a Heal Block and gain a 14.4% Fury for 15s.'],
    ],
    attributes: ['+7.2% Regeneration duration', '+7.2% Bleed potency', '+4.8% Regeneration Rate'],
  },
  {
    name: 'Gambit', cls: 'Mutant', released: 'March 2023', prestige: 1740,
    striker: 'Final hit grants +27.61% Physical Resistance for 8s and a 9.2% Prowess for 9s. Rogue: the Striker also pauses the Replicated Buff timer.',
    innate: 'The Physical Resistance also gives 32% Critical Resistance, and Physical hits during it fill Spirit. Gambit, Nightcrawler and Rogue: it stays paused until they take Physical Damage.',
    abilities: [
      ['High Stakes Game', 'Physical Special hits burst for 24.01% of Attack. Gambit: converting 7 or fewer Kinetic Charges has a 9.6% chance per charge of 7s Unblockable.'],
      ['Prends Ma Savate', 'Physical Special hits have Critical Rating raised to 2400 if lower. Nightcrawler: failed Instant Bleeds build Bleed Vulnerability.'],
    ],
    attributes: ['+9.6% Physical Resistance', '-9.6% incoming Bleed potency', '+9.6% Critical Resistance'],
    bonusFor: 'Gambit, Nightcrawler, Rogue',
  },
  {
    name: 'Mister Sinister', cls: 'Mutant', released: 'July 2023', prestige: 1737,
    striker: 'Inflicts a harmless (0 damage) 4s Bleed on your own champion as it leaves, to set off Bleed reactions.',
    innate: '50% chance for the self-Bleed to trigger again. Colossus, Namor, Toad and Storm get a further guaranteed repeat.',
    abilities: [
      ['Precision Cuts', 'Being Bled, or immune to a Bleed, grants a 14s Precision. Colossus, Namor, Toad and Storm get a stronger one.'],
      ['Blunt Scalpel', 'Being Bled, or immune to a Bleed, grants a 14s Cruelty. Stronger on the same four.'],
    ],
    attributes: ['-15% opponent Bleed potency', '+2.82% Attack while Bleeding', '+10% Prowess potency'],
    bonusFor: 'Colossus, Namor, Toad, Storm',
  },
  {
    name: 'Juggernaut', cls: 'Mystic', released: 'November 2022', prestige: 1733,
    striker: 'Grants a Berserk Buff: +18.41% Attack while Unstoppable for 16s.',
    innate: 'Each Unstoppable hit gives +6% damage on Unstoppable hits and 1.6% Buff potency for the fight (max 10).',
    abilities: [
      ['Exemplar of Intensity', 'Gaining Unstoppable grants +9.6% Buff potency for 16s. #Defensive: Tank champions also gain 5% of a bar of Power.'],
      ['Exemplar of Vitality', 'Gaining Unstoppable grants +9.6% Regeneration Rate for 16s. #Defensive: Tank champions also regenerate 1.5% Health.'],
    ],
    attributes: ['+2.4% Fury potency', '+1.2% Regeneration potency', '+2.4% Combat Power Rate'],
  },
  {
    name: 'Scarlet Witch', cls: 'Mystic', released: 'November 2022', prestige: 1735,
    striker: 'Grants an Amplify Buff: +4.6% Ability Power Rate for 6s.',
    innate: 'Gaining a bar of Power while neither attacking nor being attacked adds 6% Special Attack damage (max 10). Doubled for #Rising Power champions.',
    abilities: [
      ['Blessing of Amplification', 'Using a Blessing grants +9.6% Ability Power Rate for 6s.'],
      ['Blessing of Rejuvenation', 'Using a Blessing grants +6% Regeneration Rate for 6s.'],
    ],
    attributes: ['+4.8% Armor Break potency', '+4.8% Special Attack damage', '+4.8% Ability Accuracy on Special hits'],
    bonusFor: '#Rising Power champions',
  },
  {
    name: 'Iron Fist', cls: 'Mystic', released: 'January 2023', prestige: 1736,
    striker: 'First hit inflicts Ineptitude: -22.86% potency on new Fury, Armor Up, Precision and Cruelty for 9s.',
    innate: 'The first hit of a Heavy deals 14.01% of Attack as Energy Damage. #Offensive: Burst champions repeat it per opponent Buff (max 8).',
    abilities: [
      ['Brooklyn Headbutt', 'Opponent Buffs store dormant Furies (max 8) that activate while you charge a Heavy. Much stronger for #Offensive: Burst.'],
      ['K’un Lun Lotus Whip', 'Single-hit Heavies cut opponent Combat Power Rate by 4.8%. #Offensive: Burst champions cut more per opponent Buff (max 4).'],
    ],
    attributes: ['+4.8% Attack on Heavy hits', '-4.8% opponent Buff potency', '+4.8% Block Proficiency'],
  },
  {
    name: 'Ghost Rider', cls: 'Mystic', released: 'July 2023', prestige: 1735,
    striker: 'Final hit inflicts a 20% Degeneration Vulnerability for 12s.',
    innate: 'The next Degeneration gains 35% potency and inflicts 35% Degeneration Vulnerability (16s cooldown). Purgatory, Ebony Maw and Mojo also Stagger.',
    abilities: [
      ['Vicious Judgment', 'Inflicting Degeneration Vulnerability or Stagger grants 10% Vicious for 14s (20% for Purgatory, Ebony Maw, Mojo).'],
      ['Ample Iniquity', 'The same trigger grants 10% Amplify for 14s (20% for the same three).'],
    ],
    attributes: ['+10% Direct damage potency', '+20% Stagger duration', '+10% Power Gain potency'],
    bonusFor: 'Purgatory, Ebony Maw, Mojo',
  },
  {
    name: 'Hulk', cls: 'Science', released: 'November 2022', prestige: 1732,
    striker: 'First hit inflicts -9.2% Physical Resistance for 16s.',
    innate: 'Gaining Regeneration, or inflicting Disorient or Stun (not Parry), adds an indefinite -4% Physical Resistance (max 10). Doubled for #Defensive: Tank.',
    abilities: [
      ['Clobber', 'Non-hit Physical Damage adds a 28.81% of Attack burst (10s cooldown, 0.5s on a Disoriented or Stunned opponent). Doubled for #Defensive: Tank.'],
      ['Stubborn', 'Gaining Regeneration grants +2.88% Physical Resistance and lowers the opponent’s by 2.88% for 20s. Doubled for #Defensive: Tank.'],
    ],
    attributes: ['+4.8% Regeneration potency', '+4.8% Physical Resistance', '-4.8% opponent Physical Resistance'],
    bonusFor: '#Defensive: Tank champions',
  },
  {
    name: 'Captain America (WWII)', cls: 'Science', released: 'January 2023', prestige: 1735,
    striker: 'Last hit grants an 18s Bulwark: +7.62% Block Proficiency.',
    innate: 'Blocking consecutive attacks makes your attacks burst for up to 16.15% of Attack as Physical Damage (27.66% for #Defensive: Guard), scaling with Block Proficiency.',
    abilities: [
      ['Forthright Defender', 'Inflicting Exhaustion grants +3.84% Block Proficiency for 8s (max 3).'],
      ['Counter-Puncher', 'Blocked hits store charges (max 5); your next hit spends one for a 7.2% of Attack burst (19.21% for #Defensive: Guard).'],
    ],
    attributes: ['-9.6% opponent Physical Resistance', '+4.8% Block Proficiency', '+3.36% Perfect Block chance'],
    bonusFor: '#Defensive: Guard champions',
  },
  {
    name: 'Spider-Man 2099', cls: 'Science', released: 'July 2023', prestige: 1751,
    striker: 'First hit inflicts 15% Physical Vulnerability for 16s.',
    innate: 'Physical Vulnerability gains 10% potency per Wither, Taunt or Enervate on the opponent (max 5).',
    abilities: [
      ['Vulnerability Dispersal', 'When a Buff is stopped by immunity, expires or is Nullified, inflict 10% Physical Vulnerability for 12s (max 2). Stronger for Spider-Gwen, Spider-Man and Miles Morales.'],
      ['Accelerated Dexterity', 'Immune to the next Dexterity Precision and inflict 15% Wither (8s cooldown, none for those three).'],
    ],
    attributes: ['-9.6% opponent Physical Resistance', '+10% Taunt and Enervate duration', '-10% opponent Ability Power Rate'],
    bonusFor: 'Spider-Gwen, Spider-Man, Miles Morales',
  },
  {
    name: 'Ant-Man', cls: 'Science', prestige: 1732,
    striker: 'Last hit inflicts Power Sting: the opponent takes 46.01% of Attack as Direct Damage if they use a Special.',
    innate: 'Each time Power Sting hurts the opponent, gain stacking Attack while they are Stung and a bigger Sting burst.',
    abilities: [
      ['Twin Stinger', 'A Power Sting adds a second one worth 19.21% of Attack for 16s (16s cooldown).'],
      ['Spite Stinger', 'A Power Sting also inflicts a 9.6% Taunt for 16s (16s cooldown).'],
    ],
    attributes: ['+9.6% Power Sting potency', '+9.6% Power Sting duration', '-4.8% opponent Special Attack damage'],
  },
  {
    name: 'Black Panther', cls: 'Skill', released: 'November 2022', prestige: 1731,
    striker: 'Last hit grants a Cruelty Buff: +18.41% Critical Damage Rating over 10s.',
    innate: 'Each guaranteed Critical Hit adds +20 flat Critical Damage Rating for the fight (max 48).',
    abilities: [
      ['Pin-Point', 'Critical Hits inflict -7.2% Physical Resistance for 4s (max 3).'],
      ['Anti-Evade', 'A failed Evade grants +7.2% Critical Damage Rating for 4s (max 3).'],
    ],
    attributes: ['-7.2% opponent Critical Resistance', 'Guaranteed Critical Hits burst for 4.8% of base Attack', '+7.2% Attack on Special 2 hits'],
  },
  {
    name: 'Winter Soldier', cls: 'Skill', released: 'November 2022', prestige: 1734,
    striker: 'First hit inflicts -18.41 Energy Resistance for 15s.',
    innate: 'Inflicting Incinerate grants +24% Critical Damage Rating; Coldsnap grants +6.4% Critical Rating (max 3 each).',
    abilities: [
      ['Empowered Coldsnap', 'Your next Heavy refreshes a Coldsnap, with +36.01% Coldsnap potency (30s cooldown).'],
      ['Empowered Incinerate', 'Incinerates of 5s or longer have a 60% chance to burst for 21.61% of Attack when they end or refresh.'],
    ],
    attributes: ['+4.8% Incinerate and Coldsnap potency', '+7.2% Block Penetration against Incinerate or Coldsnap', '-7.2% opponent Energy Resistance'],
  },
  {
    name: 'Valkyrie', cls: 'Skill', released: 'January 2023', prestige: 1735,
    striker: 'First hit grants 7.62% Block and Armor Penetration for 12s, even through Block, and hits into Block make opponents more defensive.',
    innate: 'Strikes into Block fill 1.32% Striker gauge and grant a 6.62% Fury for 6s (max 4).',
    abilities: [
      ['Scrapper of Sakaar', 'A Disoriented or Intimidated opponent also suffers -14.4% Physical Resistance.'],
      ['Elite Warrior of Asgard', 'Strikes into Block cut Defensive Ability Accuracy by 4.8%, plus 9.6% more with Fragility.'],
    ],
    attributes: ['-7.2% opponent Block Proficiency', '+14.4% Disorient duration', '+7.2% Intimidate duration'],
  },
  {
    name: 'Black Widow', cls: 'Skill', released: 'May 2023', prestige: 1738,
    striker: 'Final hit inflicts a Beeper Debuff that does nothing when its owner is struck (and beeps when it fails).',
    innate: 'Attacks that make an opponent ability fail through Ability Accuracy gain 24% Attack. Black Widow (Deadly Origin), Black Cat and Ronin also stack Cruelty.',
    abilities: [
      ['Learned Intelligence', 'Opponent defensive failures grant indefinite +2.4% Critical Rating. Black Widow (Deadly Origin) and Black Cat also cut Defensive Ability Accuracy.'],
      ['Guerilla Tactics', '+14.4% Disorient and Sabotage duration. Black Widow (Deadly Origin) and Ronin pause them while not attacking.'],
    ],
    attributes: ['+9.6% Sabotage duration', '+14.4% Evade Ability Accuracy', '-1.44% flat opponent Defensive Ability Accuracy'],
    bonusFor: 'Black Widow (Deadly Origin), Black Cat, Ronin',
  },
  {
    name: 'Vision', cls: 'Tech', released: 'November 2022', prestige: 1732,
    striker: 'Inflicts Smother for 12s: healing while Heal Blocked bursts for Energy Damage.',
    innate: 'Once Heal Block has denied 32% of the opponent’s max Health, inflict +6% damaging effect duration (max 3).',
    abilities: [
      ['Cauterizing Strikes', 'Below 40% Health, Heal Block Debuffs last 14.4% longer and Passives 24.01% longer.'],
      ['A.I. Tactician', 'Heal Blocking a Regenerating opponent grants a 7.2% Fury for 15s, stronger if the Heal Block is Passive.'],
    ],
    attributes: ['+7.2% Heal Block Passive duration', '+4.8% Incinerate, Poison, Shock and Plasma potency', '+3.84% Block Proficiency against a Heal Blocked opponent'],
  },
  {
    name: 'Hulkbuster', cls: 'Tech', released: 'November 2022', prestige: 1732,
    striker: 'Inflicts +4.6% Shock potency vulnerability for 12s.',
    innate: 'After 10 Shocks on the opponent, inflict -12% Energy Resistance for 15s.',
    abilities: [
      ['Shock Repulsors', 'The next Shock gains 48.01% duration and potency (25s cooldown).'],
      ['Hulk Inhibitor', 'With 3+ Shocks running, inflict -5.76% Combat Power Rate.'],
    ],
    attributes: ['+2.88% Shock potency', '+7.2% Unstoppable Buff duration', '+3.2% Armor Up potency'],
  },
  {
    name: 'Sentinel', cls: 'Tech', released: 'March 2023', prestige: 1735,
    striker: 'Final hit inflicts 13.8% Incinerate Vulnerability for 14s.',
    innate: 'Incinerating an already Incinerated opponent fills 1.6% Spirit. Green Goblin and Sentinel gain 40% Incinerate potency.',
    abilities: [
      ['Experimental ISO Armaments', 'Incinerated opponents lose 14.4% Attack. Green Goblin also gains Incinerate accuracy from Cunning.'],
      ['We Are Sentinel', 'Basic attacks have a 19.21% chance to pause an Incinerate for 3.5s. Sentinel at max Analysis Charges gets a longer Striker effect.'],
    ],
    attributes: ['-9.6% opponent Energy Resistance', '+9.6% Incinerate duration', '+9.6% Attack against Mutants'],
    bonusFor: 'Green Goblin, Sentinel',
  },
  {
    name: 'Green Goblin', cls: 'Tech', released: 'May 2023', prestige: 1722,
    striker: 'Grants Power Efficiency: Specials cost 9.2% less for 5s.',
    innate: 'Attacks that Power Drain can inflict a 24% Weakness (20% chance on Basics, 60% on Specials). Green Goblin, Doctor Octopus and Vulture inflict Incinerate or Poison instead.',
    abilities: [
      ['Joy in One’s Work', 'Power Draining attacks fill 2.4% Spirit, and help Green Goblin’s charges and Doctor Octopus’s research.'],
      ['Attack the Heart', '+7.2% Debuff Ability Accuracy and duration, with much more accuracy for Green Goblin’s and Vulture’s own tricks.'],
    ],
    attributes: ['-7.2% opponent Special Attack damage', '+2.4% damaging Debuff potency', '+2.4% Regeneration Rate'],
    bonusFor: 'Green Goblin, Doctor Octopus, Vulture',
  },
];

// Every Statcast statue: one class and primary stat, with five secondary variants.
// Stats from MCOC Vault's game data; the first batch matches Kabam's academy page apart from the two Mystic sets noted on the page.
const stat: Record<string, string> = {
  AP: 'Armor Penetration', AR: 'Armor', BP: 'Block Proficiency', CD: 'Critical Damage', CR: 'Critical Rating', CS: 'Critical Resistance',
  EP: 'Energy Penetration', ER: 'Energy Resistance', PP: 'Physical Penetration', PR: 'Physical Resistance', SD: 'Special Damage',
};

export const statcastSets = `
Piercing Cosmic|Hulkling|Armor Penetration|Finesse=CR, Talent=SD, Insulation=ER, Ferocity=CD, Blocking=BP
Armoured Cosmic|Superior Iron Man|Armor|Finesse=CR, Talent=SD, Insulation=ER, Ferocity=CD, Blocking=BP
Shielded Cosmic|Heimdall|Block Proficiency|Penetration=AP, Impact=PP, Conduction=EP, Ferocity=CD, Protection=AR
Sturdy Cosmic|Terrax|Critical Resistance|Penetration=AP, Impact=PP, Conduction=EP, Ferocity=CD, Protection=AR
Expert Mutant|Magneto|Special Damage|Penetration=AP, Ferocity=CD, Insulation=ER, Toughness=PR, Blocking=BP
Armoured Mutant|Colossus|Armor|Penetration=AP, Ferocity=CD, Insulation=ER, Toughness=PR, Blocking=BP
Conductive Mutant|Domino|Energy Penetration|Impact=PP, Ferocity=CD, Insulation=ER, Toughness=PR, Protection=AR
Sturdy Mutant|Apocalypse|Critical Resistance|Impact=PP, Ferocity=CD, Insulation=ER, Toughness=PR, Protection=AR
Shielded Mystic|The Destroyer|Block Proficiency|Finesse=CR, Ferocity=CD, Insulation=ER, Blunting=CS, Protection=AR
Insulated Mystic|Kushala|Energy Resistance|Finesse=CR, Ferocity=CD, Toughness=PR, Blunting=CS, Protection=AR
Armoured Mystic|Unstoppable Colossus|Armor|Impact=PP, Talent=SD, Ferocity=CD, Blunting=CS, Blocking=BP
Conductive Mystic|Doctor Doom|Energy Penetration|Impact=PP, Talent=SD, Ferocity=CD, Blunting=CS, Blocking=BP
Shielded Science|Captain America (Infinity War)|Block Proficiency|Finesse=CR, Ferocity=CD, Insulation=ER, Blunting=CS, Protection=AR
Tough Science|Thing|Physical Resistance|Finesse=CR, Ferocity=CD, Insulation=ER, Blunting=CS, Protection=AR
Impactful Science|Morbius|Physical Penetration|Conduction=EP, Toughness=PR, Blunting=CS, Protection=AR, Blocking=BP
Insulated Science|Human Torch|Energy Resistance|Conduction=EP, Toughness=PR, Blunting=CS, Protection=AR, Blocking=BP
Precise Skill|Bullseye|Critical Rating|Ferocity=CD, Talent=SD, Insulation=ER, Blunting=CS, Protection=AR
Tough Skill|Punisher|Physical Resistance|Ferocity=CD, Talent=SD, Insulation=ER, Blunting=CS, Protection=AR
Cruel Skill|Karnak|Critical Damage|Finesse=CR, Impact=PP, Conduction=EP, Toughness=PR, Protection=AR
Insulated Skill|Moondragon|Energy Resistance|Finesse=CR, Impact=PP, Conduction=EP, Toughness=PR, Protection=AR
Cruel Tech|Prowler|Critical Damage|Finesse=CR, Talent=SD, Insulation=ER, Toughness=PR, Protection=AR
Sturdy Tech|Iron Man|Critical Resistance|Finesse=CR, Talent=SD, Insulation=ER, Toughness=PR, Protection=AR
Impactful Tech|Spider-Man (Stark Enhanced)|Physical Penetration|Penetration=AP, Conduction=EP, Toughness=PR, Blunting=CS, Protection=AR
Insulated Tech|Red Skull|Energy Resistance|Penetration=AP, Conduction=EP, Toughness=PR, Blunting=CS, Protection=AR
`
  .trim()
  .split('\n')
  .map((line) => {
    const [set, statue, primary, list] = line.split('|');
    const variants = list.split(', ').map((v) => {
      const [name, code] = v.split('=');
      return [name, stat[code]];
    });
    return { set, statue, primary, variants };
  });

// Rank-up costs, the same for Battlecasts and Statcasts (datamined, via MCOC Vault).
// [stars, from rank, basic alloy, class alloy, celestial alloy, gold]
export const relicRankCosts: [number, number, string, string, string, string][] = [
  [3, 1, '2 × T1', '', '', '250,000'],
  [4, 1, '3 × T1', '', '', '300,000'],
  [4, 2, '2 × T2', '1 × T1', '', '600,000'],
  [5, 1, '3 × T2', '2 × T1', '', '500,000'],
  [5, 2, '3 × T3', '2 × T2', '', '750,000'],
  [5, 3, '4 × T3', '3 × T2', '2 × T1', '850,000'],
  [6, 1, '5 × T3', '4 × T2', '4 × T1', '750,000'],
  [6, 2, '3 × T4', '5 × T2', '5 × T1', '950,000'],
  [6, 3, '4 × T4', '2 × T3', '6 × T1', '1,100,000'],
  [6, 4, '5 × T4', '4 × T3', '3 × T2', '1,250,000'],
  [7, 1, '5 × T4', '3 × T3', '4 × T2', '800,000'],
  [7, 2, '3 × T5', '5 × T3', '5 × T2', '1,200,000'],
  [7, 3, '4 × T5', '2 × T4', '6 × T2', '1,600,000'],
  [7, 4, '5 × T5', '4 × T4', '3 × T3', '1,840,000'],
];

// Names champion pages use for Statcasts.
export const statcastPicks: { label: string; match: RegExp }[] = [
  { label: 'Precise Skill (Bullseye)', match: /Precise Skill|Bullseye statcast/i },
  { label: 'Expert Mutant (Magneto)', match: /Expert Mutant|Magneto statcast/i },
  { label: 'Piercing Cosmic (Hulkling)', match: /Piercing Cosmic|Hulkling/i },
  { label: 'Insulated Mystic (Kushala)', match: /Kushala/i },
  { label: 'Shielded Science (Captain America, Infinity War)', match: /Captain America \(Infinity War\)/i },
  { label: 'Cruel Tech', match: /Cruel Tech/i },
  { label: 'Doctor Doom', match: /Doctor Doom statcast/i },
  { label: 'Heimdall', match: /\bHeimdall\b/ },
  { label: 'Human Torch', match: /Human Torch/i },
  { label: 'Karnak', match: /Karnak/i },
  { label: 'Morbius', match: /Morbius/i },
  { label: 'Spider-Man (Stark Enhanced)', match: /Stark Enhanced/i },
  { label: 'Superior Iron Man', match: /Superior Iron Man/i },
];
