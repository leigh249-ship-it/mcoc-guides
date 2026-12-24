// Title data from the wiki's Titles page. One title per line: name|rarity code|how it was earned.
const RARITY: Record<string, string> = {
  C: 'Common', U: 'Uncommon', R: 'Rare', E: 'Epic', G: 'Legendary', L: 'Legend', Cr: 'Creator', K: 'Kabam', M: 'Mythic', V: 'Veteran', B: 'Bastion',
};

export interface Title { name: string; rarity: string; how: string }
export interface TitleGroup { id: string; title: string; note?: string; titles: Title[] }

const parse = (block: string): Title[] =>
  block.trim().split('\n').map((line) => {
    const [name, code, how = ''] = line.split('|');
    return { name, rarity: RARITY[code] ?? code, how };
  });

export const titleGroups: TitleGroup[] = [
  {
    id: 'level',
    title: 'Summoner level',
    titles: parse(`
Summoner|C|Default title
Next Level Summoner|E|Summoner level 61
Rising Star|E|Summoner level 63
Experienced Summoner|E|Summoner level 65
Weathered Summoner|E|Summoner level 67
Nice... Summoner|E|Summoner level 69
All Capped Out|E|Summoner level 70
`),
  },
  {
    id: 'permanent',
    title: 'Permanent quests and objectives',
    titles: parse(`
Happily Ever After?|E|Fully explore the Epilogue
Ruler of Necropolis|E|Survive Necropolis
The Abyss Stared Back|E|Abyss of Legends
Breaker of Thrones|R|Fully explore Act 6
Deathless Summoner|R|Complete the Deathless Mausoleum
Elder's Bane|R|Fully explore Act 5
Starry-Eyed|R|Complete the Shooting Star quest
Armed Robbery|U|Complete the Revenge of Legends Gauntlet
Destroyer of Titans|U|Epoch of Pain event
Grandmaster's Greatest|U|Grandmaster's Gauntlet event
Anti-Hero|L|All Carina's Challenges Vol. 4
Anti-Villain|L|All Carina's Challenges Vol. 4
Necromaster|L|All 10th Anniversary Carina's Challenges
Challenge Accepted|R|All six Community Challenges (February 2024)
House of Zemo|R|KarateMike's Challenge (February 2024)
Pirate King|R|Lagacy's Challenge (February 2024)
The Main Character|R|Fintech's Challenge (February 2024)
`),
  },
  {
    id: 'competitive',
    title: 'Alliance War, Battlegrounds, arenas and Realm Events',
    titles: parse(`
Undisputed War Champion|G|1st in an Alliance War season 10 times
Defending War Champion|G|1st in an Alliance War season 5 times
War Champion|G|1st in an Alliance War season
Mastership|R|Masters tier in an Alliance War season 20 times
Masterclass|R|Masters tier in an Alliance War season 10 times
Masterful|R|Masters tier in an Alliance War season 5 times
Master|R|Masters tier in an Alliance War season
Undefeated Battlegrounds Gladiator|G|Celestial 1 ten times
Reigning Battlegrounds Gladiator|G|Celestial 1 five times
Battlegrounds Gladiator|G|Celestial 1
Veteran Battlegrounds Warrior|E|Celestial 2–4 ten times
Hardened Battlegrounds Warrior|E|Celestial 2–4 five times
Battlegrounds Warrior|E|Celestial 2–4
Adept Battlegrounds Combatant|R|Celestial 5–6 ten times
Proven Battlegrounds Combatant|R|Celestial 5–6 five times
Battlegrounds Combatant|R|Celestial 5–6
Coliseum Champion|G|1st in an Alliance Coliseum
WORLD BREAKER|E|1st in the top Featured Hero Arena 50 times
GOD OF WAR|E|1st in the top Featured Hero Arena 25 times
SUPER SOLDIER|E|1st in the top Featured Hero Arena 10 times
LIVING WEAPON|R|1st in the top Featured Hero Arena 5 times
DESTROYER|R|1st in the top Featured Hero Arena 3 times
WARBOUND|R|1st in the top Featured Hero Arena
Bastion|B|Rank 1 in a Realm Event
Community Carry|E|Top 10% in a Realm Event
Social Supporter|R|Top 50% in a Realm Event
And I Helped|U|Take part in a Realm Event
`),
  },
  {
    id: 'bastion',
    title: 'Bastion, unique and personalized titles',
    note: 'Each of these went to a single Summoner.',
    titles: parse(`
Crucible King|B|Rank 1, Crucible Rebirth Realm Event
Master of Ceremonies 2024|B|Rank 1, 2024 Banquet Realm Event
Master of Ceremonies 2025|B|Rank 1, 2025 Banquet Realm Event
Spartacus|B|Rank 1, Roll Call-iseum Realm Event
The Unyielding Titan|B|Rank 1, Summoners Fest Realm Event
Wickedest Smartest|B|Rank 1, Spider-Man's Amazing Realm Tour
Baron|B|Rank 1, Reclamation War
Abyss Explorer|G|First to beat the Abyss of Legends
Biggest In History|Cr|Biggest live crystal opening broadcast
Champion's Champion|R|Won the 2019 NYCC Ultimate Championship
Crowned King of the Dead|M|First to beat Necropolis
Labyrinth Conqueror|G|First to beat the Labyrinth of Legends
Master of Ceremonies 2023|M|Rank 1, 2023 Banquet Solo Event
Sensational Summoner|R|Won the Summoner Showdown at NYCC 2019
The Original Legend|G|First to beat the Realm of Legends
V Formation|U|Complete Necropolis with only Howard the Duck and Venom the Duck
Vancouver Victor|M|Won the 2023 Battlerealm Brawl
World Summoner|R|Won the 2021 Summoner Showdown
King of Wakanda|B|2025 Banquet Realm Event, rank 1
Unstoppable Avocado|G|2025 Banquet Realm Event, rank 2
Aim High... Fly-Fight-Win|G|2025 Banquet Realm Event, rank 3
Legend888|G|2025 Banquet Realm Event, rank 4
Emperor of Banquets|G|2025 Banquet Realm Event, rank 5
Lemme touch your block|G|2025 Banquet Realm Event, rank 6
Emperor Supreme|G|2025 Banquet Realm Event, rank 7
Hulk Smash|G|2025 Banquet Realm Event, rank 8
War God|G|2025 Banquet Realm Event, rank 9
`),
  },
  {
    id: 'anniversary',
    title: 'Anniversary',
    note: 'Log in during Anniversary Week (December 10 to 17). Which one you get depends on account age.',
    titles: parse(`
S.H.I.E.L.D. Agent|C|Any account
Avenger On Call|U|1 year or older
Seasoned Summoner|R|2 years or older
Howling Commando|R|3 years or older
Ancient One|R|4 years or older
Asgardian Warrior|R|5 years or older
Elder of the Universe|R|6 years or older
Celestial Being|R|7 years or older
Protector of the Multiverse|R|8 years or older
Battlerealm Beyonder|R|9 years or older
One With Eternity|E|10 years or older
Special Edition Summoner|V|11 years or older
First in the Cosmos|V|Joined in 2014
`),
  },
  {
    id: 'rank',
    title: 'Limited-time ranked titles',
    titles: parse(`
Champion of Valhalla|R|Top 10,000, Test of Valor leaderboard
Consigliere|G|Rank 1 in the first Alliance Quest Map 7
Underboss|R|Rank 2–10 in the first Alliance Quest Map 7
Infinite Crystal Crusher|E|Top 100, 2023 Infinity Crystal solo event
Most Unlucky Summoner|E|Top 10, 2023 Infinity Crystal solo event
Platinum Pegasus|E|Rank 1–10, Battlegrounds City solo event
Platinum Star|E|Rank 1–10, Platinum is Unbreakable arena
Star Stallion|G|Rank 1, Alliance Stampede
War Champion (season)|G|1st in that Alliance War season
War Elite|R|Top 20 in that Alliance War season
`),
  },
  {
    id: 'incursions',
    title: 'Limited-time Incursions',
    titles: parse(`
Collector Commended|G|Zone 25, solo Threat Level 6 Legendary Incursions
Conduit for Revenge|G|Danger Room (March 2023): Sector 6, Zone 25
I Am The Danger|E|Danger Room: Sector 6, Zone 12
Dangerous to Go Alone|E|Danger Room: Sector 5, Zone 12
Living Dangerously|R|Danger Room: Sector 4, Zone 12
Danger, Summoner! Danger!|R|Danger Room: Sector 3, Zone 12
Lets Get Dangerous|U|Danger Room: Sector 2, Zone 12
Silent But Dangerous|C|Danger Room: Sector 1, Zone 12
`),
  },
  {
    id: 'event',
    title: 'Limited-time Event Quests',
    note: '100% the named quest while it ran. "Any" means any difficulty of the time.',
    titles: parse(`
Quack Fu Master|C|Howard and Hyperion's Holiday Hijinks, any (2016)
Iron Duck|U|Howard and Hyperion's Holiday Hijinks, Master (2016)
Pink Ghost|C|Gwenpool: Agent of C.A.B.L.E., any (2017)
Askani'Son|U|Gwenpool: Agent of C.A.B.L.E., Master (2017)
Eater of Souls|C|Dawn of Darkness, any (2017)
Lord of Darkness|U|Dawn of Darkness, Master (2017)
Dark Angel|U|X-Enforcers, Master (2017)
King of Planet X|U|King Groot's Loot, Master (2017)
Ravager|C|Guardians of the Galaxy Vol. Zero, any (2017)
Galactic Assassin|U|Guardians of the Galaxy Vol. Zero, Master (2017)
Symbiote Slayer|C|Secret Empire Forever, any (2017)
Bird of Prey|C|Battlerealm: Homecoming, any (2017)
Sinister Foe|C|Sinister Foes of Spider-Man, any (2017)
Slobberchops|C|Have You Seen This Dog?, any (2017)
Inhomo Supremis|U|Have You Seen This Dog?, Master (2017)
Daywalker|C|Blades, any (2017)
Iron Made|U|Blades, Master (2017)
The Worthy|C|Gods of the Arena, any (2017)
God of Thunder|U|Gods of the Arena, Master (2017)
Taskmaster|C|Hotel M.O.D.O.K., any (2017)
Unchallenged|R|Hotel M.O.D.O.K., Uncollected (2017)
Golden Guardian of Good|C|The Age of the Sentry, any (2018)
Dark Shadow of Evil|U|The Age of the Sentry, Master (2018)
King of the Dead|U|Rise of the Black Panther, Master (2018)
Dark General|U|Infinity Chaos, Master (2018)
Armored Avenger|C|Infinity Nightmare, any (2018)
First Avenger|U|Infinity Nightmare, Master (2018)
Merc for Money|C|Masacre and the Mercs for Money, any (2018)
New Doug|C|Enter the Cabal, any (2018)
Hydra Commander|U|Enter the Cabal, Master (2018)
Red Death|C|X-Men: Class Omega (2018)
Dark Mallard|C|Blood and Venom: Symbiomancer (2018)
The Forsaken|C|Brawl in the Battlerealm (2018)
Champion of the Universe|U|Brawl in the Battlerealm, Master (2018)
Cream of the Crop|E|The Champions Clash, Epic (2018)
New Warrior|C|Night Riders (2018)
Yancy Street Warrior|C|This Man... This Monster! (2019)
Master Alchemist|U|This Man... This Monster!, Master (2019)
Mutant X|C|X-Men: Xenoclast (2019)
Hand of Apocalypse|U|X-Men: Xenoclast, Master (2019)
Starforcer|C|Battlerealm: Under Siege (2019)
Director of S.H.I.E.L.D.|U|Battlerealm: Under Siege, Master (2019)
Hothead|C|The Living Death Who Walks! (2019)
Annihilator|U|The Living Death Who Walks!, Master (2019)
Shadow Warrior|C|Avengers Forever (2019)
Master Manipulator|U|Avengers Forever, Master (2019)
Invisible Force|C|IMPERIUS REX! (2019)
Lord of the Seven Seas|U|IMPERIUS REX!, Master (2019)
Agent Spider|C|PHANTASMAGORIA (2019)
Master of Illusion|U|PHANTASMAGORIA, Master (2019)
Citizen X|C|X-Machina (2019)
Heir of Technarch|U|X-Machina, Master (2019)
Destroyer of Evil|C|Amazing Fantasy (2019)
Spawn of Satan|U|Amazing Fantasy, Master (2019)
Swamp Walker|C|Guillotine: Future Prometheus (2019)
Future Prometheus|U|Guillotine: Future Prometheus, Master (2019)
King of Latveria|U|When Titans Clash!, Master (2019)
Stretcho|C|When Titans Clash! (2019)
Herald of Galactus|C|The Trial of Reed Richards (2019)
Sentinel of the Spaceways|U|The Trial of Reed Richards, Master (2019)
Human Rocket|C|Squirrels vs Skrulls (2020)
Slayer of All that Breathes|U|Squirrels vs Skrulls, Master (2020)
Lucky Star|C|X-COMMUNICATION (2020)
Mojoverse Mogul|U|X-COMMUNICATION, Master (2020)
Daughter of Ivan|C|Black Widow: Red by Dawn
Legendary Soviet Hero|U|Black Widow: Red by Dawn, Master (2020)
Fearless Feline|C|武者修行 - Samurai's Journey (2020)
Head of X|U|The Rise of X, Uncollected (2020)
Devil Hulk|U|The Immortal Hulk, Uncollected (2020)
All-Father of the Aesir|U|Sins of the Father, Uncollected (2021)
King of Dystopia|U|Bloodlines, Uncollected (2021)
Alpha Sentinel|U|X-Men: Future Shock, Uncollected (2021)
God of the Abyss|U|Destroyer of Light, Uncollected or Cavalier (2021)
Toady|U|Invasive Species, Heroic and up (2022)
Demiurge|U|Legacies, Uncollected or Cavalier (2022)
I am an Empire|U|Echoes in Eternity, Uncollected to Thronebreaker (2023)
Champion of Korbin|U|No Rest for the Wicked, Paragon (2024)
Daughter of the Border|U|Precious Metal, Paragon (2025)
Redd Dayspring|C|Grey Matter, Contender to Conqueror (2025)
White Phoenix of the Crown|U|Grey Matter, Uncollected to Thronebreaker (2025)
`),
  },
  {
    id: 'side',
    title: 'Limited-time Side Quests',
    titles: parse(`
All I Got Was This Lousy Title|U|Boss Rush: Pool's Gambit
Bautista Bomb|R|Dave Bautista's Cosmic Challenge (2017)
Blockbuster|R|Gwenpool Goes to the Movies (2018)
Cream of the Crop|E|The Champions Clash, Epic (2018)
Devil's Advocate|R|Boss Rush: A Duel with the Devil (2017)
Emperor of K'un-Lun|U|Shang-Chi's Ten Ring Tournament
Heavyweight|R|The Champions Clash, chapter 1 (2018)
Hero of Time|E|Timestream Trouble
I Work Hard For My Symbiote|U|Fully explore Knull's Void
Infinity Warrior|R|Chadwick and Tom's Champion Challenge (2018)
Lineal Champion|R|Go the distance against the 2019 Act 6 Champion boss, 2020 Convention Clash
Maestro Master|R|Go the distance against 2017 Maestro, 2020 Convention Clash
Shining Defender|R|Go the distance against 2018 Infinity Thanos, 2020 Convention Clash
Lone Merc|U|Love is a Battlerealm 3: Heartbreak Hotel
Sugar Bear|U|Love is a Battlerealm 3: Heartbreak Hotel
Primordial Deity Destroyer|E|Defeat Knull in the Knull's Lair bonus quest
Symbiote's Best Buddy|U|Sugar Crash event
The Big Kahuna|U|Summer Smackdown Omega Boss Rush, Epic (2020)
Totally Rad|U|Summer Smackdown Omega Boss Rush, Master (2020)
Wicked Gnarly|U|Summer Smackdown Omega Boss Rush, Medium (2020)
The Goldblum|R|Grandmaster Goldblum's Challenge (2017)
Tomorrow Warrior|U|Time After Time, Epic
Triumph-Ant|R|Evangeline Lilly's Champion Challenge (2018)
Wakandan Warrior|R|Michael B. Jordan's Challenge (2018)
Warbird|R|Captain Marvel's Combat Clash, chapter 1 (2019)
Web-Slinger|R|Web-Slinger Challenge (2017)
`),
  },
  {
    id: 'solo',
    title: 'Limited-time solo objectives',
    note: 'Finish the named set of solo objectives.',
    titles: parse(`
I Don't Fear The Clock|L|All Carina's Challenges Vol. 4 before May 13, 2026
3mul@t0r|U|Revenge of Arcade: Terror Trap
Amazing Human Slash Genius|U|All tiers of The Mastermind
BBQ Sauce|U|All Bullseye's Target objectives
Beast-Hunter|U|Venatio
Best Friends|U|Claws and Cuddles
Not Your Friend|U|Claws and Cuddles
Low-Key Loki|U|Loki Charms
Made it Rain|U|Stomping Spiders
Mutant Menace|U|Mutant Uprising
Petyr the Summoner|U|Into the Inferno
Phist Fighter|U|Into the Inferno
This is Fine|U|Into the Inferno
Through the Fire and Flames|U|Into the Inferno
Professor|U|Back to School (#X-Men)
Quite The Little Joiner|U|Join an alliance
Shovel Worshipper|U|Calamitous Catacombs
The Immortal|U|Venatio! (#Offensive: Raw Damage)
The Superior|U|Venatio! (#Control: Denial)
The Savage|U|Honored Guest (#Defensive: Tank)
The Uncanny|U|Honored Guest (#Offensive: DoT)
True Spidey Friend|U|Revenge of Arcade: Get Ready Spider-Man
Winning is Everything|U|Revenge of Arcade: Best Birthday Present Ever
Unstoppable Force|U|Deadpool Wants You in Incursions!
User Error|U|Game Changer: Tech
Using My Extra Life|U|Game Changer: Mutant
`),
  },
  {
    id: 'double-track',
    title: 'Double Track events',
    titles: parse(`
Hunka-Hunka Burning Summoner|R|Platinum Track, February 2023
Duck of a Feather|R|Platinum Track, April 2023
Spring Chicken|U|Gold Track, April 2023
Trick-or-Tropical|R|Platinum Track, July 2023
Beachside Banshee|R|Platinum Track, August 2023
Merc with a Midas Touch|U|Gold Track, November 2023
Polished Prodigy|R|Platinum Track, November 2023
Dancing Queen|R|Winter 2024: Gold 28
Soundwave Sensation|R|Winter 2024: Gold 56
Rainbow Radiance|R|Winter 2024: Gold 84
Mic Dropper|R|Winter 2024: Platinum 28
Dazzling Diva|E|Winter 2024: Platinum 56
Razzle Dazzler|E|Winter 2024: Platinum 84
Slim|R|Cyclops 2025: Gold 28
First Class Attendee|R|Cyclops 2025: Gold 56
Danger Room Expert|R|Cyclops 2025: Gold 84
Blue Team Member|E|Cyclops 2025: Platinum 28
Leader of Mutants|E|Cyclops 2025: Platinum 56
Punch Dimension Wielder|E|Cyclops 2025: Platinum 84
`),
  },
  {
    id: 'misc',
    title: 'Other titles',
    titles: parse(`
Ah Man, Here We Go Again|U|Got a 4-star Deadpool before spring 2022
All I Got Was This Lousy Deadpool|U|Got a 4-star Deadpool "after it was cool"
Before It Was Cool|U|Got a 4-star Deadpool "before it was cool"
All For One|R|First milestone, Crystal Cleansing Realm Event
Won For All|E|Final milestone, Crystal Cleansing Realm Event
Who Won?|E|BrianGrant, in the first Realm Event
Battleground Breaker|U|Early Battlegrounds
Battlerealm Bestie|R|Friendship Crystal
Unstoppable Ally|E|Earn Battlerealm Bestie 25 times
Titan Teammate|E|Earn Battlerealm Bestie 50 times
Battlerealm Brawler|G|Competed in the 2023 Battlerealm Brawl
Battlerealm Brawler 2025|G|Competed in the 2025 Battlerealm Brawl
Beefcake|E|Trader's Outpost, The Champion's Game
Dedicated to Muscle|E|Trader's Outpost, The Champion's Game
Pumped Up|E|Trader's Outpost, The Champion's Game
Stuck to the Routine|E|The Champion's Game
Bewhiskered|C|100% the Bewhiskered solo event
BING BONG|C|Finished outside the top 500, Oversaturated Market
Bishop|E|Heavy is the Crown
King|E|Heavy is the Crown
Knight|E|Heavy is the Crown
Pawn|E|Heavy is the Crown
Queen|E|Heavy is the Crown
Rook|E|Heavy is the Crown
Born Again|U|Born Again calendar
Work With Me|U|Brave New World calendar
Born This Way|R|First milestone, Pride Is For Everyone
Disarming Fear|E|Final milestone, Pride Is For Everyone
Bronx Brawler|R|Won the daily championship at NYCC
Bronx Brawler|R|Won the daily championship at NYCC 2019
Button Pusher|C|Pushed the Death Button, Guardians of the Galaxy event (2017)
Honorary Guardian of the Galaxy|U|Did not push the Death Button (2017)
Rocket's Little Helper|R|Rocket's Workshop (2017)
Madame MacEvil|U|Guardians of the Galaxy synergy event
Sister in Arms|U|Guardians of the Galaxy synergy event
Champion Paparazzo|R|Daily Bugle store
Cipher Decipherer|E|Cracked Sinister Safe #4 (April 2023)
Code Breaker|C|Traded in all hints for Sinister Safe #1 (April 2023)
Dentist's Nightmare|U|Treats Trader solo event
Symbiote Supporter|U|Treats Trader solo event
Fabulous One|R|Collect all 5 special cards
Super Fabulous One|E|Collect all 6 special cards
Ultra Super Fabulous One|E|Collect all 7 special cards
Freelance Assassin|U|All milestones, Mercs and Defenders
Friendly Neighborhood Summoner|U|Stark Assignments chest (2017)
Game On|R|Opened the Murder Box
Gold Member|R|Gold Member Arena
Green-Eyes Platinum Dragon|R|All milestones, Not Another Anime Reference
Hospitable Host|U|Kept My Little Symbiote happy
I opened a Crystal 10 times and all I got was this awesome Title|C|Opened the Infinity Crystal 10 times
I opened a Crystal 25 times and all I got was this awesome Title|C|Opened the Infinity Crystal 25 times
I opened a Crystal 50 times and all I got was this awesome Title|C|Opened the Infinity Crystal 50 times
I opened a Crystal 100 times and all I got was this awesome Title|C|Opened the Infinity Crystal 100 times
Proud and Accomplished|E|Opened the Infinity Crystal "too many times"
Lucky And Proud Of It|E|Had Proud and Accomplished before the 2023 Infinity ingredients expired
I Played On A Leap Year|R|Played on February 29
I'll Go Down in History!|E|Naughty or Nice store
I'm a Mean One!|E|Naughty or Nice store
Legend|G|One of the quickest and strongest Summoners
Mythic|M|One of the quickest and strongest Summoners
Lethal Protector|E|The Last Suit We Will Ever Wear calendar
We Are Venom|E|The Last Suit We Will Ever Wear calendar
Mojoworlder|U|All milestones, Mojo's Mojoverse arena
Monkey Joe 2|R|Returned 1,000,000 acorns
Squirrel Scout|U|Returned 350,000 acorns
Squirrel Friend|C|Returned 100,000 acorns
Nice Club|U|Kept the 2020 holiday gift until December 25
Platinum Crusader|R|All milestones, Platinum is Unbreakable arena
Red Room Clone|U|Bested [REDACTED] in hand-to-hand combat
Resort Relaxer|R|Milestone 90, 2021 Summoner Resort
Sandcastle Crasher|R|Milestone 6, 2021 Summoner Resort
Responsible Battlerealm Citizen|C|Voted in Summoner's Choice 2023
Vote or Perish|C|Voted in Mojo's Choice 2023
Shady Champion|R|All milestones, Battlegrounds City
Shi'ar's Finest|U|Gladiator's Gauntlet tier 4+ 25 times
Sinister Six Summoner|U|Swinging into Summer
Spider-Verse Summer|U|Swinging into Summer
Soul Survivor|U|Kept your soul from Mephisto (October 2017)
Strongest of All|E|Opened the Nigh-Invulnerable Crystal
Summoner Maximus|E|Glorious Games Opening Ceremony
Summoner Supreme|E|Active Summoner's Sigil subscription
Superior Undercovers|R|Played on the beta server
True Believer|R|In honor of Stan Lee
Venomized|U|Chose Team Venom and beat Carnage 15 times with Venom
Content Creator|Cr|Content Creator Program members
Developer|K|Game development team
Boo-Boo-Bee-Doo|C|Women's History Month, with Kabam Boo
Devil of the Fine Arts|C|Women's History Month, with Cat Murdock
Power Of A Million Squirrels|U|Women's History Month, with Cat Murdock
Cat-alyst Cruncher|C|International Women's Day Boss Rush, with Cat Murdock
Dragon's Rawr|C|Women's History Month, with Dragon
Keep Calm and Sparkle On|U|Women's History Month, with Dragon
Duchess of Darkness|C|International Women's Day Boss Rush, with Ms. Insomnia
Frosty Jawbreaker|C|International Women's Day Boss Rush, with Katy Candy
Emissary of the Black Order|U|Women's History Month, with Royal
Of Royal Blood|C|Women's History Month, with Royal
Hot Girl Summoner|C|Women's History Month, with Padmé
Interstellar Warrior|C|Women's History Month, with Starfighter0717
Land Shark Fanatic|C|Women's History Month, with StarFighter0717
Lady Swole|C|Women's History Month, with Kabam Sted
LZ//r|C|Women's History Month, with Lizer
Queen of Languria|U|Women's History Month, with MystiKay
Queen of Mean|U|Women's History Month, with KabamRiRi
Skill Issue|U|Women's History Month, with Allison Edits
X-23 & Me|U|Women's History Month, with Volatility
The Lady Dragon|C|Women's History Month Boss Rush, with Dragonfei
Top Banana|C|Women's History Month Boss Rush, with lola2pawz
The Diggedy Dork|C|2nd Community's Choice Boss Rush, with Dorky Diggedy Dave
The Man|C|2nd Community's Choice Boss Rush, with Rich The Man
The Mega Star|C|2nd Community's Choice Boss Rush, with Omega and Starfighter
The Unofficial|C|2nd Community's Choice Boss Rush, with The UMCOC Podcast
`),
  },
];
