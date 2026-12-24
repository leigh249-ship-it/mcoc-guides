import type { ModeGuide } from './types';

export const arena: ModeGuide = {
  id: 'arena',
  title: 'Arena',
  subtitle: 'Solo · 3 vs 3',
  blurb: 'Chain three-on-three matches for points, champions, Units, Gold and Battle Chips.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'How it works',
      list: [
        'You pick three champions and fight a team of three.',
        'A point multiplier climbs through 1x, 1.25x, 1.5x, 2x, 2.5x and 3x. Opponents are easy, medium or hard to match it, and stronger opponents are worth more points.',
        'Lose more than one of the three fights and you lose the multiplier.',
        'Points unlock milestone rewards as you go. Your final place on the leaderboard pays rank rewards, which you qualify for by reaching the second milestone.',
        'Unlike a quest, champion health does not carry over from one fight to the next.',
      ],
    },
    {
      heading: 'Which arenas run',
      list: [
        'Two hero arenas, Featured and Basic, run side by side on a 3-day cycle. They are open to Uncollected and above and take 4 to 6-Star champions.',
        'Each hero arena gives the 3-Star and 4-Star versions of its champion as milestone rewards.',
        'Summoner Trials takes 1 to 4-Star champions and has a 4-Star Nexus Crystal as its top prize.',
        'Events add themed arenas, such as the 2-Star Dive Bar Arena in September 2026.',
        'The usual New Year arenas are replaced this season by a Banquet Event Tower (from 30 December 2026).',
        'The wiki also lists Catalyst Clash arenas and weekly Sunday crystal arenas (Crystal Splash, Cornucopia and Trove).',
      ],
    },
    {
      heading: 'Rank rewards',
      text: ['Featured and Basic hero arenas, as announced in April 2023.'],
      table: {
        head: ['Rank', 'Reward'],
        rows: [
          ['1', '6-Star champion and Warbound title'],
          ['2–400', '6-Star champion'],
          ['Top 1–5%', '5-Star champion, 3,000 6-Star shards'],
          ['Top 6–10%', '10,000 5-Star shards, 2,000 6-Star shards'],
          ['Top 11–30%', '5,000 5-Star shards, 1,000 6-Star shards'],
          ['Top 31–60%', '2,500 5-Star shards, 2 Greater Arena Boost Crystals'],
          ['Top 61–100%', '1,000 5-Star shards, 2 Greater Arena Boost Crystals'],
        ],
      },
    },
    {
      heading: 'Units, Battle Chips and extras',
      list: [
        'Milestones pay Units. Kabam put the total across the three arenas at 540.',
        'Battle Chips are spent on Arena Crystals (they can also pay for creating an alliance).',
        'Arena Point Boosters raise the points one chosen champion earns: the wiki lists x1.5 for a 3-Star and x1.3 for a 4-Star.',
        'Arena Quickfill adds your top three available champions, based on your current filters, in one press.',
        'Express Mode, a Summoner’s Sigil perk, skips some screens and animations. Toggle it when picking your team.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: [
        'Stick to the rarity each arena allows, and use your higher-rated champions when the multiplier puts you against hard opponents.',
        'Use class advantage. Cosmic beats Tech, Tech beats Mutant, Mutant beats Skill, Skill beats Science, Science beats Mystic and Mystic beats Cosmic.',
        'Superior-class champions are strong against all six classes and weak to none.',
        'Because health resets, you can field hard hitters that would struggle to survive a long quest path.',
      ],
    },
    {
      heading: 'Skill champions for Arena',
      text: ['Five picks from a Sportskeeda writer, published in September 2024. They are one person’s opinion, in no particular order, cover the Skill class only and leave out anyone released since.'],
      champions: [
        { name: 'Shang-Chi', note: 'His Cleansing Strike purges Debuffs, and his Wushu Strikes end in guaranteed Critical Hits.' },
        { name: 'Kingpin', note: 'Debuffs make him hit harder instead of holding him back.' },
        { name: 'Nick Fury', note: 'Heavy Bleeds. When Awakened, his Life Model Decoy brings him back after a knockout.' },
        { name: 'Kate Bishop', note: 'Trick arrows and safe distance. Rewards a player who times her Perfect Releases.' },
        { name: 'Valkyrie', note: 'Burst damage, and she can shake off effects that would pin her down.' },
      ],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Arena', url: 'https://marvel-contestofchampions.fandom.com/wiki/Arena' },
    { label: 'MCOC wiki: 3V3', url: 'https://marvel-contestofchampions.fandom.com/wiki/3V3' },
    { label: 'MCOC wiki: Class Bonus', url: 'https://marvel-contestofchampions.fandom.com/wiki/Class_Bonus' },
    { label: 'MCOC wiki: Battle Chips', url: 'https://marvel-contestofchampions.fandom.com/wiki/Battle_Chips' },
    { label: 'MCOC wiki: Champion Boost', url: 'https://marvel-contestofchampions.fandom.com/wiki/Champion_Boost' },
    { label: 'Kabam: Dev diary, spring and summer 2021', url: 'https://playcontestofchampions.com/news/dev-diary-spring-summer-2021/' },
    { label: 'Kabam: V39.0 release notes', url: 'https://playcontestofchampions.com/news/v39-0-release-notes/' },
    { label: 'Kabam: V34.0 release notes', url: 'https://playcontestofchampions.com/news/v34-0-release-notes/' },
    { label: 'Kabam: Latverian Vaults summary', url: 'https://playcontestofchampions.com/news/latverian-vaults-summary/' },
    { label: 'Sportskeeda: 5 best Skill Champions to dominate Arena (2024)', url: 'https://www.sportskeeda.com/esports/best-skill-champions-dominate-arena-marvel-contest-champions' },
  ],
};
