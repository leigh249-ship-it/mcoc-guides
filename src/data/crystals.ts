// Crystal data from the wiki's Crystal and Crystal Shard pages.
// One crystal per line: name | how to get it | drop rates. Leave a part empty if the wiki has nothing.
export interface Crystal { name: string; get: string; drops: string }
export interface CrystalGroup { id: string; title: string; note?: string; crystals: Crystal[] }

const parse = (block: string): Crystal[] =>
  block.trim().split('\n').map((line) => {
    const [name, get = '', drops = ''] = line.split('|').map((s) => s.trim());
    return { name, get, drops };
  });

export const crystalGroups: CrystalGroup[] = [
  {
    id: 'champion-mixed',
    title: 'Champion crystals: mixed rarity',
    note: 'A Nexus crystal shows three random champions and you keep one. "Antiquated" entries are older versions of a crystal.',
    crystals: parse(`
Premium Hero | 2,000 Premium Hero shards | 77% 2★, 20% 3★, 2.4% 4★, 0.6% 4★ Nexus
Premium Nexus Hero | | 77% 2★, 20% 3★, 3% 4★
Grandmaster | 200 Units (Uncollected), 175 Units (Cavalier+), or 2,000 Grandmaster shards | 40% 3★, 28% 4★, 20% 5★, 7% 4★ Nexus, 5% 5★ Nexus
Grandmaster Nexus | | 82% 3★, 12% 4★, 3% 4★ Nexus, 2.4% 5★, 0.6% 5★ Nexus
Antiquated Grandmaster | | 82% 3★, 12% 4★, 3% 4★ Nexus, 2.4% 5★, 0.6% 5★ Nexus
Cavalier | 200 Units (Cavalier), 175 Units (Thronebreaker), or 2,000 Cavalier shards | 55% 4★, 30% 5★, 7.5% 5★ Nexus, 6% 6★, 1.5% 6★ Nexus
Cavalier Nexus | | 50% 3★, 31% 4★, 12.8% 5★, 3.2% 5★ Nexus, 2.4% 6★, 0.6% 6★ Nexus
Antiquated Cavalier | | 50% 3★, 31% 4★, 12.8% 5★, 3.2% 5★ Nexus, 2.4% 6★, 0.6% 6★ Nexus
Paragon | 200 Units (Paragon+) or 2,000 Paragon shards | 47.25% 4★, 33.2% 5★, 8.3% 5★ Nexus, 8% 6★, 2% 6★ Nexus, 1.25% 7★
Paragon Nexus | | 47.25% 4★, 33.2% 5★, 8.3% 5★ Nexus, 8% 6★, 2% 6★ Nexus, 1.25% 7★
Antiquated Paragon | | 50% 4★, 41% 5★, 8% 6★, 1% 7★
Superior Mythic | | 77.5% 5★, 16% 6★, 4% 6★ Nexus, 2% 7★, 0.05% 7★ Nexus
Valiant | 200 Units (Valiant+) | 77.5% 5★, 16% 6★, 4% 6★ Nexus, 2% 7★, 0.5% 7★ Nexus
Valiant Nexus | Limited bundle offer | 77.5% 5★, 16% 6★, 4% 6★ Nexus, 2% 7★, 0.5% 7★ Nexus
Ultimate | 1,500 Units (limited offers) | 80% 3★, 20% 4★
Ultimate Nexus | | 80% 3★, 20% 4★
Legendary | 10,000 Legendary shards, or the Proven Stamp Card Selector | 80% 4★, 20% 5★
Legendary Nexus | | 80% 4★, 20% 5★
Mythic | 10,000 Mythic shards | 80% 5★, 20% 6★
Nexus Mythic | Cavalier Stamp Card Selector | 80% 5★, 20% 6★
Exalted | 10,000 Exalted shards | 80% 6★, 20% 7★
`),
  },
  {
    id: 'champion-set',
    title: 'Champion crystals: single rarity',
    note: 'Each gives one champion of the named rarity.',
    crystals: parse(`
1-Star | 25 Units | 100% 1★
2-Star | | 100% 2★
2-Star Nexus Hero | | 100% 2★
3-Star Hero | 2,000 3-star shards | 100% 3★
3-Star Nexus Hero | | 100% 3★
4-Star Hero | 2,000 4-star shards, 6,000 Artifacts, or 10 Sigil Credits | 100% 4★
4-Star Nexus Hero | 20 Sigil Credits, or a drop from Grandmaster and Premium Hero crystals | 100% 4★
5-Star Hero | 10,000 5-star shards, 18,000 Artifacts, or 30 Sigil Credits | 100% 5★
5-Star Nexus Hero | 60 Sigil Credits, or a drop from Grandmaster, Cavalier and Paragon crystals | 100% 5★
6-Star Hero | 10,000 6-star shards, 54,000 Artifacts, or 120 Sigil Credits | 100% 6★
6-Star Nexus Hero | 200 Sigil Credits, or a drop from Cavalier, Paragon and Valiant crystals | 100% 6★
Limited Time 6-Star | | 100% 6★
7-Star Hero | 15,000 7-star shards (Conqueror+ can twice buy one for 10,000) | 100% 7★
7-Star Nexus Hero | 0.5% drop from the Valiant crystal | 100% 7★
7-Star Epoch Nexus Hero | Exploring The Epoch of Pain | 100% 7★
`),
  },
  {
    id: 'relic',
    title: 'Relic crystals',
    note: 'Battlecasts and Statcasts use separate shards.',
    crystals: parse(`
Uncollected Battlecast | 150 Units (Uncollected+) | 90% 3★, 10% 4★
Thronebreaker Battlecast | 250 Units (Thronebreaker+) | 72.5% 3★, 25% 4★, 2.5% 5★
3-Star Battlecast | 2,000 3-star relic shards | 100% 3★
4-Star Battlecast | 2,000 4-star relic shards | 100% 4★
5-Star Battlecast | 10,000 5-star relic shards | 100% 5★
5-Star Battlecast Nexus | | 100% 5★
6-Star Battlecast | 10,000 6-star relic shards | 100% 6★
6-Star Battlecast Nexus | | 100% 6★
5-Star Statcast (and Nexus) | 10,000 5-star Statcast shards | 100% 5★
6-Star Statcast (and Nexus) | 10,000 6-star Statcast shards | 100% 6★
7-Star Statcast (and Nexus) | 15,000 7-star Statcast shards | 100% 7★
`),
  },
  {
    id: 'rank-up',
    title: 'Rank-up gem crystals',
    note: 'Each gives a class gem for one specific rank step.',
    crystals: parse(`
4-Star (two versions) | | Rank 3 to 4, or rank 4 to 5
5-Star (three versions) | | Rank 2 to 3, 3 to 4, or 4 to 5
6-Star (four versions) | | Rank 1 to 2, 2 to 3, 3 to 4, or 4 to 5
7-Star (two versions) | | Rank 2 to 3, or 3 to 4
7-Star Nexus | | Rank 2 to 3
7-Star Rank 4 and Rank 5 (and Nexus) | | Class gems listed on Kabam's drop-rate page
`),
  },
  {
    id: 'catalyst',
    title: 'Catalyst crystals',
    crystals: parse(`
Tier 1 to Tier 6 Class Catalyst | | One class catalyst of that tier
Tier 3 Class Fragment | | Tier 3 class fragments
Tier 4 Class Fragment (and 50% version) | | 720 or 18,000 Tier 4 class fragments
1%, 2%, 5% Tier 5 Class Fragment | | 450, 900 or 2,250 Tier 5 class fragments
10% Tier 5 Class Fragment (and Nexus) | 2,000 Trophy Tokens (Cavalier+, 10 a week) | 4,500 Tier 5 class fragments
25% Tier 5 Class Fragment | | 11,250 Tier 5 class fragments
5%, 10% Tier 6 Class Fragment | | 2,850 or 5,700 Tier 6 class fragments
20%, 25% Tier 6 Class Fragment | | 11,400 or 14,250 Tier 6 class fragments
`),
  },
  {
    id: 'signature',
    title: 'Awakening gem and signature stone crystals',
    crystals: parse(`
3-Star Awakening Gem | 4,500 Artifacts | 3★ class awakening gem
4-Star Awakening Gem | 13,500 Artifacts | 4★ class awakening gem
5-Star Awakening Gem | 40,500 Artifacts | 5★ class awakening gem
6-Star Awakening Gem | | 6★ class awakening gem
7-Star Awakening Gem (and Nexus) | 10,000 7-star awakening gem shards | 7★ class awakening gem
2-Star to 7-Star Signature Stone | | Class signature stones of that rarity
3-Star to 6-Star +5 Signature Stone | | Five class signature stones of that rarity
`),
  },
  {
    id: 'alloy',
    title: 'Relic alloy crystals',
    crystals: parse(`
Tier 1 Class Alloy | 400 Units (Cavalier+, 1 a week) |
Tier 2 and Tier 3 Class Alloy | |
10%, 25% Tier 1 Class Alloy Fragment | | Tier 1 class alloy fragments
10% Tier 2 Class Alloy Fragment | | Tier 2 class alloy fragments
25% Tier 2 Class Alloy Fragment | 400 Glory, rising by 120 per purchase (limit 5) | Tier 2 class alloy fragments
`),
  },
  {
    id: 'daily',
    title: 'Free and daily crystals',
    note: 'Free crystals can be claimed every 4 hours. Daily crystals can be claimed every 23 hours, plus one a day from the Summoner\'s Market. Which pair you get follows your progression title.',
    crystals: parse(`
Daily (before Conquered) | | 62.38% 1★, 24.05% 2★, 3.5% T1 Basic, 2.67% 3★, 2.6% T1 Class, 1.8% T2 Basic, 1.5% T2 Class, 1% Units, 0.5% T3 Class
Free (before Conquered) | | 500 or 750 Gold, small energy refill, level 1-2 potions and revives
Daily Contender | |
Free Contender | | 1,000 or 1,500 Gold, small energy refill, level 1-2 potions and revives
Daily Proven | | 52% 2★, 12% 1★, 8% T2 Basic, 6% T2 Class, 5% 3★, 5% T1 Basic, 3% T1 Class, 3% T1 Alpha fragments, 2.5% T3 Basic, 2.5% T3 Class, 1% Units
Free Proven | | 1,500 or 2,000 Gold, small energy refill, level 1-3 potions, level 1-2 revives
Daily Conqueror | | 44% 2★, 19.5% T1 Alpha fragments, 10% T2 Basic, 8% T2 Class, 6% 3★, 5% T3 Basic, 5% T1 Basic, 4.2% T3 Class, 2% T4 Basic fragments, 1% Units, 0.5% 4-star shards
Free Conqueror | | 1,750 or 2,400 Gold, small energy refills, level 1-3 potions, level 1-2 revives
Uncollected Daily | | 50% T4 Basic fragments, 44.5% T4 Class fragments, 4% T2 Alpha fragments, 1% 15 Units, 0.5% 4★
Uncollected Free | | Golden crystal, small energy refills, level 2-3 potions, level 1-2 revives
Cavalier Daily | | 48% T4 Basic fragments, 43% T4 Class fragments, 4% T2 Alpha fragments, 1.5% 4★, 1.5% 5-star shards, 1% Units, 0.5% T5 Basic fragments, 0.5% 6-star shards
Cavalier Free | |
Thronebreaker Daily and Free | |
Paragon Daily and Free | |
Valiant Daily | | 24.97% T6 Basic fragments, 24.97% T3 Alpha fragments, 14.98% T5 Class fragments, 9.99% T5 Class, 7.49% T3 Alpha, 4.59% T6 Class fragments, 4.5% T6 Basic, 4.4% 6-Star Hero crystal, 1.51% 7-star shards, 1.5% T6 Class, 1% Units, 0.1% 7★
Valiant Free | |
`),
  },
  {
    id: 'mixed',
    title: 'Arena, Ascendant and other resource crystals',
    crystals: parse(`
Arena | 2,000 Battle Chips | 83.98% Gold, 15% Units, 0.65% 3★, 0.35% energy refill, 0.02% 4★
Uncollected Arena | 10,000 Battle Chips | 83.98% Gold, 15% Units, 0.65% 4★, 0.35% full energy refill, 0.02% 5★
Thronebreaker Arena | 50,000 Battle Chips | 5★, 6★ and more
Arena Boost and Greater Arena Boost | | Arena boosts
Crystal Shard | 10 Units (limited) | 87% Premium Hero shards, 11.5% 3-star shards, 1.5% 4-star shards
Uncollected Crystal Shard | 20 Units (limited) | 50% Grandmaster shards, 40% 4-star shards, 10% 5-star shards
Energy | 25% drop from Crystal Crystals | Full energy refill
Golden, Greater Golden, Uncollected Golden | | Gold
Ascendant | | 72% 5★ ISO-8, 20% T1 Alpha, 5% T4 Basic, 3% T4 Class
Lesser Ascendant | | T3 Class, T1 Alpha, ISO-8
Greater Ascendant | 550 Units (special offer) | T4 Class, T4 Basic, T4 Class and T2 Alpha fragments
Epic Ascendant | Ascendant bundles (special offers) | 38% T2 Alpha fragments, 30% T4 Class crystal, 15% T4 Class, 15% T4 Basic, 6% T2 Alpha, 6% T5 Basic fragments
Supreme Ascendant | 1,500 Unit bundle (limit 5) | 49.7% T2 Alpha fragments, 45.8% T5 Basic fragments, 4.5% T5 Class fragments
Prime Ascendant | 1,500 Unit bundle (special offer) | 60% T5 Class fragments, 20% T2 Alpha, 10% T5 Basic, 5% T3 Alpha fragments, 5% T6 Basic fragments
7-Star Class Hero Crystal Selector | |
Max Signature (2-star duplicate) | Duplicate a max signature 2-star | 3★, 3-star shards
Max Signature (3-star duplicate) | Duplicate a max signature 3-star | 4★, 4-star shards, 3-star stones and awakening gem
Max Signature (4-star duplicate) | Duplicate a max signature 4-star | 5★, 5-star shards, 4-star stones and awakening gem
Max Signature (5-star duplicate) | Duplicate a max signature 5-star | 6★, 6-star shards, 5-star stones and awakening gem
Max Signature (6-star duplicate) | Duplicate a max signature 6-star | 6★, 6-star shards, 6-star stones and awakening gem
`),
  },
  {
    id: 'quest',
    title: 'Quest, objective and solo crystals',
    crystals: parse(`
Quest | | 10 Units, ISO-8, small energy refill
Trade In Quest | Summoner's Sigil (retired) | 96% ISO-8, 3% full energy refills, 1% 500 or 1,000 Units
Questing Hero and Ultimate Questing | |
Contestant to Cavalier Objective | Solo objectives taken on at that title |
Solo | 1,000 Solo shards | 25.05% arena boost, 22.83% 2-star sig stones, 18.93% 3-star sig stones, 16.7% lesser boost, 9.19% 2-star awakening gem, 5.57% boost, 1.73% 3-star awakening gem
Greater Solo | 2,000 Solo shards | 32.64% arena boost, 24.66% 3-star sig stones, 14.51% lesser boost, 12.33% 3-star awakening gem, 10.88% 4-star sig stones, 4.53% boost, 0.45% T1 Alpha
Supreme Solo | 10,000 Solo shards | 38% lesser boost, 35% arena boost, 12% 4-star +5 sig stone crystal, 5% 5-star sig stone crystal, 3% 4-star awakening gem crystal, 2.5% boost, 2% 4-star sig stone, 1% T2 Alpha fragments, 1% T5 Basic fragments, 0.5% 4-star awakening gem
`),
  },
  {
    id: 'alliance',
    title: 'Alliance crystals',
    crystals: parse(`
Alliance | 1,000 Loyalty while in an alliance (1 a day) |
Map 1 to Map 7 Alliance Quest | Complete that Alliance Quest map |
War Victor | Win an Alliance War |
Map 8 Alliance Quest, Enlistment, War Challenger, War Seasons | |
`),
  },
  {
    id: 'event',
    title: 'Double Track and joke event crystals',
    crystals: parse(`
Card Captor | | 20% each of five "Fabulous One" pieces
Super Card Captor | |
Ultra Super Card Captor | | 14.26% each of seven "Ultra Super Fabulous One" pieces
Fabulous, Super Fabulous, Ultra Super Fabulous | | Units, plus 1.25% for each piece
Platinum Poolooza | Sell any Platinumpool piece | 20% champion shard selector, 18% 6-star shard selector, 16% Basic selector, 16% Alpha selector, 13% Class selector, 13% champion crystal selector, 4% Platinumpool piece selector
Pool's Gold | 20 Units (limited) | Mostly Gold, 0.1% 5★
No Foolin' Pool's Gold | 40 Units (limited) | 99.75% Gold, 0.2% 5★, 0.05% 6★
`),
  },
];

export const shardCosts: [string, string][] = [
  ['Premium Hero, 3-Star, 4-Star, Grandmaster', '2,000'],
  ['3-Star and 4-Star Battlecast', '2,000'],
  ['5-Star, 6-Star', '10,000'],
  ['5-Star and 6-Star dual-class crystals (Science/Mystic, Mutant/Skill, Cosmic/Tech)', '10,000 (5-star shards)'],
  ['Featured 5-Star, Featured 6-Star', '15,000'],
  ['7-Star Hero', '15,000'],
  ['7-Star Titan', '20,000'],
  ['5-Star and 6-Star relic', '10,000'],
  ['Solo / Greater Solo / Supreme Solo', '1,000 / 2,000 / 10,000'],
  ['Unified / Grandmaster Unified and Women of Power', '2,000 / 4,000'],
];
