import type { ModeGuide } from './types';

export const coliseum: ModeGuide = {
  id: 'coliseum',
  title: 'Coliseum',
  subtitle: 'Solo and Alliance',
  blurb: 'Take as many health bars as you can off one big boss, alone or with your alliance.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'Solo Coliseum',
      list: [
        'Each entry costs 25 Energy.',
        'A new boss arrives every two weeks, each with Tag restrictions on who you can bring.',
        'You earn 1 point per health bar, up to 80 per boss and 320 across four bosses.',
        'Points count toward Solo Event milestones: high-end Catalysts, Rank Up Gems, a Titan Nexus Crystal and an exclusive title.',
        'Apex Coliseum is the harder variant: 2 points per health bar, and entry based on the #Apex Challengers tag.',
      ],
    },
    {
      heading: 'Running now: Bot Farm Coliseum (16 December to 6 January, 11:00 AM PT)',
      list: [
        'A Solo Coliseum-style side quest against 6-Star Doombot bosses, friendly to newcomers.',
        'Pick a Threat Level (higher ones unlock with progression), then a champion. Your choice is limited by class and by which bot it suits.',
        'Two bots are open at the start and two more are revealed each week.',
        'Each health bar is 1 point, with a milestone every 50 points.',
        'Solo Objectives pay bonuses and Mysterium when you clear all of a bot’s health bars.',
      ],
    },
    {
      heading: 'What to bring against each Doombot',
      text: ['Bring the class that beats the bot, and avoid the class it beats, which gives the bot extra Block Penetration, Ability Accuracy and starting Power. These abilities are from each Doombot’s champion page.'],
      table: {
        head: ['Doombot', 'Bring', 'Avoid', 'Do not rely on', 'Watch for'],
        rows: [
          ['Cosmic', 'Mystic', 'Tech', 'Shock, Power Drain, Power Burn', 'Random Buffs on basic hits'],
          ['Mutant', 'Tech', 'Skill', 'Bleed (can trigger its Regeneration), Ability Accuracy reduction', 'Critical hits are weakened and can give it Prowess'],
          ['Mystic', 'Science', 'Cosmic', 'Incinerate, Coldsnap, Frostbite', 'A bar of Power every 15 seconds; its Specials pause your Degeneration'],
          ['Science', 'Skill', 'Mystic', 'Poison, Nullify, Fate Seal, Stagger', 'Random Debuffs on non-critical hits'],
          ['Skill', 'Mutant', 'Science', 'Burst hits landing at full strength: it opens with 40% Endurance', 'Opens with Endurance and Combo Shield; Attack climbs with its combo'],
          ['Tech', 'Cosmic', 'Mutant', 'Poison, Bleed', 'Armor Up returns after 9 seconds; your Ability Accuracy is halved during your Specials'],
        ],
      },
    },
    {
      heading: 'Alliance Coliseum',
      list: [
        'An alliance event against one boss, usually three days long. The boss gets stronger as its health bars fall.',
        'Each fight costs 1 Alliance Coliseum Ticket and lasts up to 7 minutes. You get a ticket every 30 minutes and can hold 30.',
        'Three podiums are open on day one, a fourth on day two and a fifth on day three.',
        'A podium keeps your best score. Its champion cannot be used on another podium until a different champion beats that score.',
        'Podium score = (health bars removed in one fight + Tag bonus + a value from Alliance Prestige) × podium level.',
        'Removing health bars earns Podium XP, and Podium Upgrade Tokens raise levels too. A new level also applies to scores you already set.',
        'Three new bonus Tags appear each day.',
        'You collect your own Peak Milestones; combined alliance scores unlock alliance milestones and ranked rewards, including Radiance.',
      ],
    },
    {
      heading: 'Which champions to use',
      list: [
        'Match the day’s three bonus Tags.',
        'Pick damage dealers who can strip the most health bars in one seven-minute fight against that boss.',
        'Plan for five podiums: you need five different champions by day three.',
        'Level podiums early, since the level multiplies the whole score.',
      ],
    },
    {
      heading: 'Last Alliance Coliseum: December 2026',
      text: ['The boss was Invisible Woman (Victorious), over six days ending 14 December. Two Doombots at a time carried all three bonus Tags and got special boosts, and Doombots also counted for Solo Objectives. It awarded 5 Shuri Locator Chips (Uncollected and up).'],
      champions: [{ name: 'Invisible Woman (Victorious)' }],
    },
  ],
  sources: [
    { label: 'MCOC wiki: Coliseum', url: 'https://marvel-contestofchampions.fandom.com/wiki/Coliseum' },
    { label: 'MCOC wiki: Doombot pages', url: 'https://marvel-contestofchampions.fandom.com/wiki/Doombot' },
    { label: 'MCOC wiki: Class Bonus', url: 'https://marvel-contestofchampions.fandom.com/wiki/Class_Bonus' },
    { label: 'Kabam: Alliance Coliseum', url: 'https://playcontestofchampions.com/news/alliance-coliseum/' },
    { label: 'Kabam: Bot Farm Coliseum', url: 'https://playcontestofchampions.com/news/bot-farm-coliseum/' },
    { label: 'Kabam: December 4th livestream summary', url: 'https://playcontestofchampions.com/news/december-4th-livestream-summary/' },
    { label: 'Kabam: Saga Chase, Shuri Ascension', url: 'https://playcontestofchampions.com/news/saga-chase-shuri-ascension/' },
  ],
};
