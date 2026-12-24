import type { ModeGuide } from './types';

export const dailyQuests: ModeGuide = {
  id: 'daily-quests',
  title: 'Daily Quests',
  subtitle: 'Resets daily',
  blurb: 'Resources, Catalysts and the Supply Run that builds up to Sunday’s Supply Strike.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'What runs',
      table: {
        head: ['Quest', 'When', 'What it is for'],
        rows: [
          ['Daily Essentials', 'Every day', 'Resources such as Gold and ISO-8'],
          ['Daily Catalyst Harvest', 'Every day', 'Catalysts of all tiers'],
          ['Supply Run', 'Monday to Saturday', 'Different materials each day, plus 1 Supply Intel for finishing'],
          ['Supply Strike', 'Sunday', 'The bigger version of the Supply Run; entry costs 4 Supply Intel'],
          ['Golden Circle', 'Once a week', 'Extra rewards for Summoner’s Sigil holders, while the subscription is active'],
        ],
      },
    },
    {
      heading: 'Rules and tips',
      list: [
        'You need Energy. The Units that used to come from alliance events are now in these quests.',
        'Finish at least four Supply Runs between Monday and Saturday to get into Sunday’s Supply Strike.',
        'Check the day’s Supply Run and spend your Energy on the materials you need, such as 7-Star Signature Stones or Gold.',
        'This setup arrived with the September 2025 rework, which replaced the Catalyst Vault, ISO-8 Fields and Apothecary.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: ['Kabam designed these to be auto-played, so send any team strong enough to clear them on its own.'],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Daily Quest', url: 'https://marvel-contestofchampions.fandom.com/wiki/Daily_Quest' },
    { label: 'Kabam: Dev diary, questing and alliance updates', url: 'https://playcontestofchampions.com/news/dev-diary-questing-alliance-updates/' },
  ],
};
