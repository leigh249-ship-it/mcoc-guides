import type { ModeGuide } from './types';

export const towers: ModeGuide = {
  id: 'towers',
  title: 'Towers',
  subtitle: 'Permanent solo mode',
  blurb: 'Climb floor by floor with a different champion for every fight in a Block.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'How it works',
      list: [
        'Towers are split into Blocks of Floors, one fight per Floor, cleared in order.',
        'You can see every fight in a Block before you start.',
        'Retry a Floor as often as you like and switch champions between attempts.',
        'A champion who clears a Floor is locked for the rest of that Block. Other rarities of the same champion count separately.',
        'You can reset a cleared Floor and redo it with someone else, which frees the first champion.',
        'Clearing the whole Block unlocks everyone for the next one.',
        'Progress never resets, and you start at a higher Block based on your account progression.',
        'The Auto-Fill button fills a whole Block’s line-up in one tap.',
      ],
    },
    {
      heading: 'Entries',
      list: [
        'Starting a fight uses a Class Tower Entry or a Challenge Tower Entry. Winning gives it back.',
        'You hold up to 10 of each. They refill every 7 days and unused ones do not carry over.',
        'Extra entries cost 25 Units for 1 or 70 Units for 3.',
      ],
    },
    {
      heading: 'Class Towers',
      text: ['One Tower for each of the six classes, using only champions of that class.'],
      list: [
        'The base timer is 60 seconds. It pauses during the first three Special Attacks and during every Special 3.',
        'The gap in Challenger Rating sets the difficulty: a stronger attacker does more damage, and a much weaker one may do none.',
        'If time runs out, both champions return to full health for your next attempt.',
        'Changing Mastery loadouts is free while you are in Towers.',
      ],
    },
    {
      heading: 'Challenge and Event Towers',
      list: [
        'Challenge Towers have no single class rule. They test abilities, Tags and other requirements, and defenders may use Special 3.',
        'The Saga Showcase Tower replaces Alliance War Showcases, with new Blocks added over time.',
        'The Tower of Ascension opens to Elder players with a Tower Rating of 3,500 or more.',
        'Event Towers are temporary and do not count toward Tower Rating. Recent ones were Green Goblin (Stellar-Forged), Recruit and Doom (hidden combat actions added or removed time, 10 Blocks of 6 fights).',
        'Some Event Towers cost Energy to enter.',
      ],
    },
    {
      heading: 'Coming: Banquet Event Tower',
      list: [
        'The first 3 Blocks open on 30 December with the usual rewards, including Superior Banquet Crystals.',
        'Four more Blocks follow from 6 January, one every 2 days, featuring a Magik (Stellar-Forged) piece.',
        'It replaces the usual New Year arenas.',
      ],
    },
    {
      heading: 'Rewards',
      list: [
        'Individual Floors and Blocks can carry their own rewards.',
        'Your Tower Rating places you on a leaderboard for Global Ranked Rewards. Ties go to whoever reached the rating first.',
        'Weekly Towers Solo Events pay Essentia based on your progression.',
        'Monthly ranked events pay Radiance by Tower Rating.',
        'Temporary Solo Objectives and events add extra rewards.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: [
        'Plan the whole Block first. Save the champion who suits the hardest Floor for that Floor.',
        'In Class Towers, lead with your highest Challenger Rating champions of the class and hard hitters who can finish inside the timer.',
        'Rank up wide: every Floor in a Block needs a different champion, and lower-rarity copies count as extra attackers where their rating is high enough.',
      ],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Towers', url: 'https://marvel-contestofchampions.fandom.com/wiki/Towers' },
    { label: 'Kabam: Towers Have Arrived', url: 'https://playcontestofchampions.com/news/towers-have-arrived/' },
    { label: 'Kabam: V59.0 release notes', url: 'https://playcontestofchampions.com/news/v59-0-release-notes/' },
    { label: 'Kabam: November 2nd livestream summary', url: 'https://playcontestofchampions.com/news/november-2nd-livestream-summary/' },
    { label: 'Kabam: Latverian Vaults summary', url: 'https://playcontestofchampions.com/news/latverian-vaults-summary/' },
  ],
};
