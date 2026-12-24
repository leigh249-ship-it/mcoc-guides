import type { ModeGuide } from './types';

const champs = (...names: string[]) => names.map((name) => ({ name }));

export const events: ModeGuide = {
  id: 'current-events',
  title: 'Current Events',
  subtitle: 'December 2026',
  blurb: 'The Latverian Vaults Banquet, the Disassembled Event Quest and the Empire of Doom Saga.',
  checked: '24 December 2026',
  sections: [
    {
      heading: 'Latverian Vaults Banquet (21 December to 4 January, 18:00 UTC)',
      list: [
        'Open to Conqueror and above (Act 4 completed). Which crystals you can buy depends on your progression.',
        'You must have been in your alliance for 14 days for your points to count in the Alliance Event.',
        'Banquet Grace Crystal: 15 Units, and guarantees 10,000 5-Star shards if they do not drop in the guaranteed range.',
        'Greater Banquet Grace Crystal: 250 Units, guaranteeing 15,000 6-Star shards the same way.',
        'Superior Banquet Grace Crystal (Paragon and up): 300 Units. Jubilant Crystals drop at 8%, with one guaranteed by 15 crystals.',
        'Trading Banquet Tokens for a crystal counts as buying one.',
        'Also on: a Holiday Sale from 23 December to 1 January (50% bonus Units), a Holiday Gift on 24 December and the Banquet Event Tower from 30 December.',
        'Deathless piece costs drop permanently from 5,000 to 2,500 Units.',
      ],
    },
    {
      heading: 'Banquet points',
      table: {
        head: ['Crystal', 'Open', 'Buy'],
        rows: [
          ['Banquet Grace', '5', '15'],
          ['Greater', '80', '250'],
          ['Superior', '100', '300'],
        ],
      },
    },
    {
      heading: 'Banquet events and top rewards',
      table: {
        head: ['Event', 'What you get'],
        rows: [
          ['Latverian Elite Solo', 'Milestones only. The first 48 (7,200 to 75,600 points) each give a Latverian Elite Selector; the next 60 (to 403,600) each give a Box Key. A selector is a 7-Star champion, a Class Ascension Token and a Champion Ascension Token, up to 5 picks each.'],
          ['Alliance', 'Selectors, Primordial Dust, Units, Catalysts and more. The last milestone (272,000 alliance points, 13,600 of your own) gives a Jubilant Crystal and Ascension 1 Wolverine (Weapon X). Ranked rewards too.'],
          ['Realm', 'Ascension 1 Jessica Jones at 16,400 of your own points. Community stretch milestones add a Deathless selector (23,040), Ascension 1 Doctor Doom (Doomsday) (26,400) and First Appearance Hercules (33,600). Ranked rewards too.'],
        ],
      },
    },
    {
      heading: 'Banquet ranked highlights',
      list: [
        'Realm rank 1 gets Isophyne, Lumatrix, Solvarch and Imperiosa at Rank 6, Sig 200, Ascension 6.',
        'The top 2,600 receive an Eidol 7-Star 5 to 6 Rank Up Gem, and the top 600 a 5 to 6 Gem Crystal as well.',
        'The old top 1% bracket is now the top 2%, and ranked brackets award Eidols at stepped Ascension levels down to the top 10%.',
      ],
    },
    {
      heading: 'Champions to pick from Elite Selectors',
      text: ['Apocalypse, Thing and Ebony Maw were buffed for December.'],
      champions: champs('Apocalypse', 'Dazzler', 'Galan', 'Super-Skrull', 'Void', 'Thing', 'Sentinel', 'Shocker', 'Ebony Maw', 'Rintrah', 'Mantis', 'Bullseye'),
    },
    {
      heading: 'Event Quest: Disassembled',
      list: [
        'The story: you team up with a fantastic duo and a Stark-powered Victor Von Doom to free your friends from Stellar-Forged Doom’s control, travelling through mystic kingdoms and familiar cities.',
        'One Adaptive Difficulty quest that scales to your progression and top 30 champion Prestige, with rewards to match.',
        'Paragon and up can switch on the harder Elder Difficulty.',
        'Worth 6 Shuri Locator Chips (Uncollected and up).',
      ],
    },
    {
      heading: 'Empire of Doom Saga (2 November to 10 February)',
      list: [
        'Weekly Operation Realm Events: reach the last milestone for that week’s champion at Ascension 1, or place in the top 10% for Ascension 2 tokens.',
        'Event Quests, side events, Solo and Alliance Events and Gatekeeper Sieges all award Realm Event points.',
        'Swift Rivalry is a daily Solo Event against 49 others, worth 7,000 Weekly Event Points for first place and 6,000 for last.',
        'DoomScrip buys the Victorious Four and 7-Star Doctor Doom, or trades for weekly Realm points.',
        'Collect Locator Chips to take Shuri from 6 to 7-Star.',
      ],
    },
    {
      heading: 'Saga attackers: Coda',
      text: ['Punish the defender’s Special with a Coda champion to strip their Unblockable effects and gain Unblockable yourself, with hits adding bursts of Direct Damage.'],
      champions: champs('Doctor Doom', 'Ghost Rider (Robbie Reyes)', 'Kushala', 'Purgatory', 'Magik', 'Agatha Harkness', 'Scarlet Witch', 'Diablo', 'Dragon Man', 'Mephisto', 'White Tiger', 'Wong', 'Iron Man (Infamous)', 'Star-Lord (Kitty Pryde)', "Jack O'Lantern",'Omega Sentinel', 'Shuri', 'Peni Parker', 'Mysterio', 'Lady Deathstrike', 'Iron Man (Infinity War)', 'Iron Man', 'The Maker', 'Sentinel'),
    },
    {
      heading: 'Saga defenders to expect: Genesis',
      text: ['After a Special Attack, a Genesis defender is Unblockable for 1 second, plus 1 second per bar of Power spent.'],
      champions: champs('Sersi', 'Vision (Aarkus)', 'Gorr', 'Captain Marvel', 'Super-Skrull', 'Gwenom', 'Hyperion', 'Terrax', 'Galan', 'Imperiosa', 'Silver Surfer', 'Onslaught', 'Professor X', 'Jean Grey', 'Magneto (House of X)', 'Bishop', 'Colossus (Age of Apocalypse)', 'Beast', 'Colossus', 'Domino', 'Iceman', 'Storm', 'Cyclops (Blue Team)'),
    },
  ],
  sources: [
    { label: 'Kabam: The Latverian Vaults Banquet details', url: 'https://playcontestofchampions.com/news/the-latverian-vaults-banquet-details/' },
    { label: 'Kabam: Latverian Vaults summary', url: 'https://playcontestofchampions.com/news/latverian-vaults-summary/' },
    { label: 'Kabam: V60.0 release notes', url: 'https://playcontestofchampions.com/news/v60-0-release-notes/' },
    { label: 'Kabam: December 4th livestream summary', url: 'https://playcontestofchampions.com/news/december-4th-livestream-summary/' },
    { label: 'Kabam: Dev diary, questing and alliance updates', url: 'https://playcontestofchampions.com/news/dev-diary-questing-alliance-updates/' },
    { label: 'Kabam: Saga, Empire of Doom', url: 'https://playcontestofchampions.com/news/saga-empire-of-doom/' },
    { label: 'Kabam: The Reclamation War', url: 'https://playcontestofchampions.com/news/the-reclamation-war/' },
    { label: 'Kabam: Saga Chase, Shuri Ascension', url: 'https://playcontestofchampions.com/news/saga-chase-shuri-ascension/' },
  ],
};
