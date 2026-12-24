import type { ModeGuide } from './types';

export const sieges: ModeGuide = {
  id: 'sieges',
  title: 'Sieges',
  subtitle: 'Community boss fights',
  blurb: 'Everyone chips at one shared health pool: Gatekeepers first, then the Overlord.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'How it works',
      list: [
        'A limited-time mode, part of the Reclamation War in November and December 2026.',
        'The whole community removes health bars from the same boss and must empty its Global HP in time.',
        'There are two kinds of boss: Gatekeepers, which are always up, and Siege Overlords, which you unlock.',
        'Entering a Siege costs Energy.',
      ],
    },
    {
      heading: 'Gatekeepers',
      list: [
        'Only 4-Star champions can fight them.',
        'They appear at random in three rarities: Standard (24 hours), Uncommon (48 hours) and Rare (72 hours).',
        'A beaten Gatekeeper is Contained for 12 hours. You can still fight for your own milestones, then a new one arrives.',
      ],
    },
    {
      heading: 'Gatekeeper rewards',
      list: [
        'Mainly Weekly Event Points for the Weekly Operation.',
        'Base rewards improve with rarity, from 2 to 4-Star copies of the Gatekeeper to Saga chase items.',
        'Uncommon Sieges add Shuri Locator Chips, and Rare ones add Units.',
      ],
    },
    {
      heading: 'Siege Overlords',
      list: [
        'One major boss per week. Claim the Weekly Realm Event milestone that holds its location, or the Siege will not show.',
        'Overlords have millions of health bars and gain new nodes at set health thresholds.',
        'Each fight uses 1 Siege Deployment. You get 10, refreshed daily.',
        'Kabam’s December livestream notes list a 40-minute timer, with each health bar removing 25 seconds.',
        'A defeated Overlord is Contained for 24 hours.',
      ],
    },
    {
      heading: 'Overlord rewards',
      list: [
        'Each Overlord has its own Realm Event with high-tier Catalysts, Crystals and Weekly Event Points.',
        'Overlord Sieges are worth 31 Shuri Locator Chips over November and December (Uncollected and up).',
        'Every Overlord defeated moves the Weekly Operation forward.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: [
        'For Gatekeepers, keep some 4-Star champions ranked up, since nothing else can enter.',
        'For Overlords, read the nodes on the boss before each deployment, because they change as its health drops. Use your best champion for those nodes: you only get 10 fights a day.',
        'The Saga’s attack tactic is Coda; see Current Events for the list.',
      ],
    },
  ],
  sources: [
    { label: 'Kabam: Sieges – Gatekeepers and Overlords', url: 'https://playcontestofchampions.com/news/sieges-gatekeepers-and-overlords/' },
    { label: 'Kabam: The Reclamation War', url: 'https://playcontestofchampions.com/news/the-reclamation-war/' },
    { label: 'Kabam: December 4th livestream summary', url: 'https://playcontestofchampions.com/news/december-4th-livestream-summary/' },
    { label: 'Kabam: Saga Chase, Shuri Ascension', url: 'https://playcontestofchampions.com/news/saga-chase-shuri-ascension/' },
    { label: 'MCOC wiki: Energy', url: 'https://marvel-contestofchampions.fandom.com/wiki/Energy' },
  ],
};
