import type { ModeGuide } from './types';

export const incursions: ModeGuide = {
  id: 'incursions',
  title: 'Incursions',
  subtitle: 'Co-op or solo',
  blurb: 'Clear zone after zone with a small team, stacking Hacks as the zones get harder.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'How it works',
      list: [
        'Unlocks at level 17.',
        'Play with a partner or solo, with a team of three champions each.',
        'A zone is one map with several paths, Hack nodes and a boss. The regular map layout stays the same from zone to zone, and only one player can fight a given enemy at a time, the boss included.',
        'Zones get harder the further you go.',
        'You have 1 minute to choose a champion and 10 minutes to finish a fight.',
        'Incursions has its own health and revive potions, bought with Units, and you can use at most 5 items per zone.',
      ],
    },
    {
      heading: 'Hacks',
      list: [
        'Hacks are buffs you pick that change your stats or abilities. A choice can be rerolled for 15 Units.',
        'Rare Hacks are offered after you beat a boss. They can be rerolled for 30 Units.',
        'At the first Hack node you can swap a champion who is not knocked out for one in storage. The health you have lost carries over to the newcomer.',
        'Hack nodes after a boss let you heal a champion (knocked out or not) by 20%, or all living champions by 40%.',
      ],
    },
    {
      heading: 'Sectors',
      text: [
        'Sectors are difficulty levels, and your roster decides which two you are offered. These are the wiki’s original tiers; Saga runs use their own Saga Sector.',
        'You can join a friend in a lower Sector and still earn milestone points, but not Top Zone rewards.',
      ],
      table: {
        head: ['Roster', 'Sectors offered'],
        rows: [
          ['Any', '1 and 2'],
          ['8+ 4-Star champions', '2 and 3'],
          ['16+ 4-Star champions', '3 and 4'],
          ['8+ 5-Star champions', '4 and 5'],
          ['8+ 6-Star champions', '5 and 6'],
          ['16+ 6-Star champions', '6 and 7'],
        ],
      },
    },
    {
      heading: 'Rewards',
      list: [
        'Top Zone rewards are paid once, the first time you clear a new zone: Gold, artifacts and crystal shards in the original setup.',
        'Milestone rewards come from the points you earn by playing.',
        'Artifacts are the Incursions currency.',
        'Saga runs change the setup. The September 2026 Web of Corruption run moved rewards out of Top Zones into a Realm Event, earned from boss kills and weekly Solo Objectives.',
      ],
    },
    {
      heading: 'Last Saga run: Doom’s Dojo (ended 23 December 2026)',
      text: [
        'Ran from 9 December. All four Victorious Four champions were required, and the team size grew to four so they could all go in. Regular Hacks appeared from zone 4; earlier zones offered Victorious Four Hacks.',
      ],
      table: {
        caption: 'Challenge Rooms (zone 15 combined what you had seen)',
        head: ['Zone', 'Boss and defenders', 'Room rules to plan for'],
        rows: [
          ['1', 'Doctor Doom; Wiccan, Guillotine', 'Knocked-down defenders gain Cruelty; your Buffs are Nullified and heal the defender.'],
          ['3', 'Iron Man (Infamous); Shathra, Carnage, Loki, Spider-Man 2099', 'Damage cut unless the defender has Debuffs; knock them down after their Special to avoid Crush; punish Heavy Attacks to steal Energize.'],
          ['6', 'Doctor Doom; The Maker, Spiral, Hela, Symbiote Supreme', 'Intercept to drop their Protection; do not repeat the same basic attack; they gain Power when your Buffs end.'],
          ['9', 'Iron Man (Infamous); Wong, Hulk (Ragnarok), Werewolf by Night, Sandman', 'Keep your distance to stop Regeneration; watch for Unstoppable if they have not used a Special; Heavy knockdown ends their healing.'],
          ['12', 'Doctor Doom; Purgatory, Hyperion, Sorcerer Supreme, Super-Skrull', 'Blocked hits give them Power; Special knockdowns give them Inexorable; alternate basic attacks or they Evade.'],
        ],
      },
    },
    {
      heading: 'Doom’s Dojo rewards',
      text: [
        'Each cleared zone also gave 8,000 Realm Points, and zone 15 gave War Effort points and 5 Locator Chips. The points track ran from 300 to 6,750 points (50 per fight won, 300 per Top Zone claimed) and totalled 40,000 DoomScrip, 20 Class Ascension Token Crystals, 15 Empowered Crystals and 5 Locator Chips.',
      ],
      table: {
        head: ['Zone', 'Top Zone reward'],
        rows: [
          ['1', '7,500 7-Star Hero Crystal shards'],
          ['2', '7,500 7-Star Hero Crystal shards'],
          ['3', '10,000 7-Star Titan Crystal shards'],
          ['4', '20 7-Star Empire of Doom Signature Stones'],
          ['5', '20 7-Star Empire of Doom Signature Stones'],
          ['6', 'Empire of Doom 7-Star Rank Up Gem (1 to 2)'],
          ['7', '2 Tier 4 Alpha Catalysts'],
          ['8', '47,250 Tier 7 Basic Catalyst fragments'],
          ['9', '500 Tier 2 Primordial Dust'],
          ['10', '30 7-Star Empire of Doom Signature Stones'],
          ['11', '30 7-Star Empire of Doom Signature Stones'],
          ['12', 'Incursions Nexus Selector'],
          ['13', '4 Tier 4 Alpha Catalysts'],
          ['14', '78,750 Tier 7 Basic Catalyst fragments'],
          ['15', 'Empire of Doom Incursions Selector'],
        ],
      },
    },
    {
      heading: 'Which champions to use',
      text: ['Saga runs set their own entry rules, so check the run before ranking anyone up. For Doom’s Dojo it was these four, each with three Hacks of their own:'],
      champions: [
        { name: 'Human Torch (Victorious)', note: 'Hacks boost Nova Flame and Incinerate damage, longer Buffs and stacking Precision.' },
        { name: 'Invisible Woman (Victorious)', note: 'Hacks boost Trauma and Wither, and grant full Perfect Block chance.' },
        { name: 'Mister Fantastic (Victorious)', note: 'Hacks boost Vulnerability Debuffs, passive Power gain, and Rupture and Plasma.' },
        { name: 'Thing (Victorious)', note: 'Hacks give Fury, Cruelty, Critical Hits through Block and healing while Unstoppable.' },
      ],
    },
    {
      heading: 'Building a team for future runs',
      list: [
        'Keep a team of three ready in every class: the Web of Corruption weekly objectives asked for a full single-class team each week.',
        'Put relics on your attackers. Boss Hacks in Doom’s Dojo, such as Martial Artist and Buff Cornucopia, paid out more with a relic equipped.',
        'Read the boss classes and room rules before entering. Pump It Up (June 2026), for example, used Mutant, Cosmic and Science bosses.',
      ],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Incursions', url: 'https://marvel-contestofchampions.fandom.com/wiki/Incursions' },
    { label: 'Kabam: Incursions – Doom’s Dojo', url: 'https://playcontestofchampions.com/news/incursions-dooms-dojo/' },
    { label: 'Kabam: V60.0 release notes', url: 'https://playcontestofchampions.com/news/v60-0-release-notes/' },
    { label: 'Kabam: Web of Corruption Incursions', url: 'https://playcontestofchampions.com/news/web-of-corruption-incursions/' },
    { label: 'Kabam: Pump It Up Incursions', url: 'https://playcontestofchampions.com/news/pump-it-up-incursions/' },
  ],
};
