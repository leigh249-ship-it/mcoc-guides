import type { ModeGuide } from './types';

export const sideQuests: ModeGuide = {
  id: 'side-quests',
  title: 'Side Quests',
  subtitle: 'December 2026',
  blurb: 'The limited-time quests that run beside the monthly Event Quest.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'How they work',
      list: [
        'Side Quests run alongside the main Event Quest for a limited time.',
        'Each brings its own mechanics, objectives and rewards, so the entry rules change from month to month.',
      ],
    },
    {
      heading: 'Running now: Bot Farm Coliseum (to 6 January)',
      list: [
        'Fight a rotation of 6-Star Doombot bosses, limited by class, for a milestone every 50 health bars.',
        'Clearing a bot’s health bars completes Solo Objectives for bonuses and Mysterium.',
        'Full rules and what to bring against each bot are on the Coliseum page.',
      ],
    },
    {
      heading: 'Recent: Beast’s Bounty Missions (18 November to 9 December)',
      list: [
        'You had to be in an alliance.',
        'Fights in Alliance War, Alliance Quest, Battlegrounds, quests and arenas unlocked Bounty Boards, each offering 4 targets.',
        'Only 3 champions could enter.',
        'Regular bounties paid Silver Bounty Credits; Elite and Timed ones paid Gold. Timed Bounties arrived by mail and gave you 48 hours.',
        'Credits drew rewards from Silver and Gold Bounty Boxes, including Empowered Crystals and Titan Crystal shards. An item left the box once drawn, and the box reset when empty.',
        'Takedowns also counted toward an alliance event with an emote, user tiles and Empire of Doom Saga Crystal shards.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: [
        'Bot Farm Coliseum: the class that beats each Doombot, such as Mystic against the Cosmic bot.',
        'Bounty Missions, when they return: take your three strongest answers to that target’s nodes.',
      ],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Quest', url: 'https://marvel-contestofchampions.fandom.com/wiki/Quest' },
    { label: 'Kabam: Bot Farm Coliseum', url: 'https://playcontestofchampions.com/news/bot-farm-coliseum/' },
    { label: 'Kabam: Side Quest, Beast’s Bounty Missions', url: 'https://playcontestofchampions.com/news/side-quest-beasts-bounty-missions/' },
    { label: 'Kabam: V60.0 release notes', url: 'https://playcontestofchampions.com/news/v60-0-release-notes/' },
  ],
};
