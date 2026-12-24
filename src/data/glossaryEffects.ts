// Which champions have each immunity, resistance, charge or mode, from the wiki's effect categories.
// Lines are name|indexes into NAMES.
const NAMES = "Abomination;Abomination (Immortal);Absorbing Man;Adam Warlock;Adaptoid (Super Adaptoid Hydra);Air-Walker;America Chavez;Angela;Annihilus;Ant-Man;Ant-Man (Future);Anti-Venom;Anti-Venomoid (Cosmic);Anti-Venomoid (Mutant);Anti-Venomoid (Mystic);Anti-Venomoid (Science);Anti-Venomoid (Skill);Anti-Venomoid (Tech);Apocalypse;Arcade;Archangel;Ares;Arnim Zola;Attuma;Bastion;Beast;Beta Ray Bill;Bishop;Black Bolt;Black Cat;Black Panther;Black Panther (Civil War);Black Tarantula;Black Widow (Claire Voyant);Black Widow (Deadly Origin);Blade (Stellar-Forged);Blue Marvel;Bullseye;Cable;Captain America (Infinity War);Captain America (Sam Wilson);Captain Britain;Captain Marvel;Captain Marvel (Classic);Cassandra Nova;Cassie Lang;Chee'ilth;Chronoserpent;Civil Warrior;Colossus;Corvus Glaive;Cosmic Ghost Rider;Count Nefaria;Crossbones;Cull Obsidian;Cyclops (Blue Team);Dani Moonstar;Daredevil (Hell's Kitchen);Dark Phoenix;Darkhawk;Dazzler;Deadpool;Deadpool (X-Force);Diablo;Doctor Bong;Doctor Doom;Doctor Doom (Doomsday);Doctor Doom (Stellar-Forged);Doctor Octopus;Doctor Strange;Doctor Voodoo;Domino;Doombot (Cosmic);Doombot (Mutant);Doombot (Mystic);Doombot (Science);Doombot (Tech);Dormammu;Dracula;Dragon Man;Dust;Ebony Maw;Electro;Elsa Bloodstone;Emma Frost;Enchantress;Falcon;Franken-Castle;Galan;Gambit;Gamora;Gentle;Ghost Rider;Gladiator;Glykhan;Goldpool;Gorr;Green Goblin;Groot;Guardian;Guillotine;Guillotine (Deathless);Guillotine 2099;Havok;Hawkeye;Heimdall;Hela;Henchpool (Cosmic);Henchpool (Science);Hercules;High Evolutionary;Hit-Monkey;Howard the Duck;Hulk;Hulk (Bahamet);Hulk (Immortal);Hulk (Ragnarok);Hulkbuster;Hulkling;Human Torch;Hyperion;Iceman;Ikaris;Imperiosa;Iron Fist (Immortal);Iron Man;Iron Man (Cerastes);Iron Man (Infamous);Iron Man (Infinity War);Iron Patriot;Ironheart;Isophyne;Jabari Panther;Jack O'Lantern;Jean Grey;Jessica Jones;Joe Fixit;Jubilee;Juggernaut;Karnak;Karolina Dean;Kate Bishop;Killmonger;Kindred;King Groot;King Groot (Deathless);Kingpin;Kitty Pryde;Knull;Korg;Kraven;Kushala;Lady Deathstrike;Lizard;Longshot;Luke Cage;Lumatrix;M'Baku;M.O.D.O.K.;Madelyne Pryor;Maestro (Cosmic);Magik;Magneto;Magneto (House of X);Man-Thing;Mangog;Mantis;Masacre;Medusa;Mephisto;Mister Fantastic;Mister Negative;Mister Sinister;Misty Knight;Mojo;Mole Man;Moon Knight;Moondragon;Morbius;Mordo;Morningstar;Ms. Marvel;Ms. Marvel (Kamala Khan);Mysterio;Nameless Grandmaster;Nebula;Negasonic Teenage Warhead;Nick Fury;Nico Minoru;Night Thrasher;Nightcrawler;Nimrod;Northstar;Nova;Odin;Old Man Logan;Omega Red;Omega Sentinel;Onslaught;Patriot;Peni Parker;Phoenix;Photon;Pixie;Platinumpool;Professor X;Prowler;Psycho-Man;Psylocke;Punisher;Punisher 2099;Purgatory;Quicksilver;Red Goblin;Red Guardian;Red Hulk;Red Skull;Rhino;Rintrah;Rocket Raccoon;Ronan;Ronin;Ruby Thursday;Sabretooth;Sandman;Sasquatch;Sauron;Scarlet Witch;Scorpion;Scream;Sentinel;Sentinelbot (Cosmic);Sentinelbot (Mutant);Sentinelbot (Mystic);Sentinelbot (Science);Sentinelbot (Skill);Sentinelbot (Tech);Sentry;Sersi;Shang-Chi;Shathra;She-Hulk;She-Hulk (Deathless);Shocker;Shuri;Silk;Silver Centurion;Silver Sable;Silver Samurai;Silver Surfer;Solvarch;Sorcerer Supreme;Spider-Gwen;Spider-Ham;Spider-Man (Classic);Spider-Man (Miles Morales);Spider-Man (Pavitr Prabhakar);Spider-Man (Stark Enhanced);Spider-Man (Stealth Suit);Spider-Man (Supreme);Spider-Man (Symbiote);Spider-Punk;Spider-Slayer (J. Jonah Jameson);Spider-Woman (Jessica Drew);Spiral;Spot;Squirrel Girl;Star-Lord (Stellar-Forged);Storm;Storm (Pyramid X);Stryfe;Summoned Symbioid;Summoned Symbiote;Sunspot;Super-Skrull;Superior Iron Man;Symbioid (Cosmic);Symbioid (Mutant);Symbioid (Mystic);Symbioid (Science);Symbioid (Skill);Symbioid (Tech);Symbiote Supreme;Terrax;Thanos (Deathless);The Champion;The Collector;The Destroyer;The Hood;The Leader;The Maker;The Overseer;The Serpent;Thing;Thor;Thor (Jane Foster);Thor (Ragnarok);Tigra;Titania;Toad;Treasure Deadpooloid;Ultron;Ultron (Classic);Unstoppable Colossus;Venom;Venom the Duck;Venompool;Vision;Vision (Aarkus);Vision (Age of Ultron);Vision (Deathless);Viv Vision;Void;Vox;Vulture;Warlock;Werewolf By Night;White Tiger;Wiccan;Winter Soldier;Wolverine;Wolverine (Weapon X);Wolverine (X-23);Wong;X-23 (Orochi);Yelena Belova;Yellowjacket;Yondu".split(';');

const IMMUNITIES = `
Ability Accuracy Modification Immunity|20,21,22,94,114,126,183,184,195,244,300
Armor Break Immunity|2,49,63,65,74,107,152,164,165,225,230,287,293,306,318
Armor Break Resistance|191,218
Armor Shattered Immunity|2,49,65,79,164,293
Auto-Block Immunity|154,162,184
Auto-Block Resistance|7,54,81,201,297
Bleed Immunity|2,4,18,22,33,36,49,51,52,59,73,76,77,79,80,84,91,92,98,102,112,121,123,128,131,144,145,149,150,151,155,156,159,163,164,165,180,185,191,202,206,224,230,231,232,233,234,235,236,246,250,262,283,286,287,293,298,301,302,303,307,309,310,311,315,324
Bleed Resistance|10,23,24,25,26,34,40,48,50,71,89,95,99,109,117,148,152,162,172,177,186,195,196,197,198,203,209,217,226,238,248,275,292,321,322
Coldsnap Immunity|2,3,8,49,69,74,84,119,121,125,128,130,131,140,165,169,223,230,268,269,284,292,310,315
Coldsnap Resistance|50,157,225,249
Concussion Immunity|84,243,261,327
Critical Damage Resistance|79,99
Critical Resistance Immunity|149
Crush Immunity|250
Daunted Resistance|24
Degeneration Immunity|152
Degeneration Resistance|52,57,89,113,148,171,177,202,212,245,252,253,255
Delirium Immunity|222
Disintegration Immunity|67,123
Disorient Immunity|18
Disorient Resistance|44
Enervate Immunity|8,114,283
Exhaustion Immunity|84
Falter Immunity|206,264
Fate Seal Immunity|3,75,88,105,113,171,179,197,216,237,285,291,292,293,311
Fate Seal Resistance|305
Fatigue Immunity|37,84
Frostbite Immunity|2,3,8,49,74,84,119,121,125,130,131,140,157,165,169,223,225,230,269,284,310,315
Frostbite Resistance|50
Halt Immunity|21
Heal Block Immunity|78,96,143,152,153,201,285,292,316,324
Heal Block Resistance|3,118,238
Incinerate Immunity|2,3,8,11,12,13,14,15,16,17,18,19,23,33,49,51,58,60,74,77,84,92,103,119,121,122,125,127,130,133,143,147,151,160,165,189,200,201,206,211,213,237,268,273,274,306,312,314
Incinerate Resistance|10,38,52,78,105,140,169,178,198,203,215,238,249,258,264,275,301
Inexorable Resistance|159
Infuriate Immunity|143,287
Intimidate Immunity|114,143,287
Inverted Controls Immunity|84,85,113,115,116,130,133,134,136,138,147,172,177,183,205,206,261,264,290,291,310,311,318
Neuroshock Immunity|290
Neutralize Immunity|110,126,202,263,291
Nova Flame Immunity|58,121
Nullify Immunity|3,32,48,53,60,64,75,88,113,125,165,171,179,197,216,237,291,292,293,311,314,317
Nullify Resistance|7,49,106,191,269,272,305
Petrify Immunity|67,87,285,324
Physical Resistance Charge|166
Poison Immunity|0,2,4,9,11,12,13,14,15,16,17,19,22,28,32,33,42,43,45,59,66,75,76,77,79,80,84,87,102,104,108,113,114,115,116,118,120,121,136,143,153,160,168,169,181,182,183,185,188,191,196,200,220,224,226,228,230,231,232,233,234,235,236,241,242,250,262,263,284,286,287,289,291,299,301,302,307,309,310,311,313,314,315,325
Poison Resistance|1,24,26,38,48,63,67,105,109,117,122,139,148,152,158,177,197,264,316,322
Power Burn Immunity|8,21,72,88,93,118,144,145,201,213,283,284,304,306,313
Power Burn Resistance|5,114,128,230,292,308,311
Power Drain Immunity|8,21,26,58,72,88,93,118,123,126,144,145,201,283,284,304,306,313
Power Drain Resistance|5,114,128,230,292,308,311
Power Lock Immunity|8,21,85,88,114,126,140,201,283,286,292,313
Power Lock Resistance|5,230,308
Power Steal Immunity|8,21,36,45,52,118,202,226,263,283
Power Steal Resistance|114,128,230,308
Power Sting Immunity|64
Power Sting Resistance|58,177
Precision Immunity|37,244
Regeneration Rate Modification Immunity|23,57,87,94,115,146,152,172,199,226,285,299,321,322
Root Immunity|184
Rupture Immunity|110,152,156,159,188,228,242,261
Rupture Resistance|245,322,327
Shock Immunity|2,3,9,19,26,45,65,66,72,80,84,118,122,127,149,160,165,175,185,224,228,243,244,246,268,274,283,293,306,314
Shock Resistance|10,50,52,82,162,194,198,203,238,249,258,264,269,275,294,295,296,301
Sleep Immunity|47
Slow Immunity|21,126,287,301
Slow Resistance|245
Special Lock Immunity|21,67,88,114,123,140,184,201,274,292,306,313
Special Lock Resistance|308
Spectre Immunity|87,324
Stagger Immunity|3,48,53,75,113,125,171,197,216,291,292,293
Stagger Resistance|49,272
Stun Resistance|3,32,71,123,138,204,216,229,243,301
Taunt Immunity|172
True Accuracy Immunity|83
True Accuracy Resistance|19,186,200,203
True Damage Resistance|186
True Focus Resistance|186
True Sense Resistance|19,158,186,200
True Strike Immunity|83
True Strike Resistance|19,158,186,200
Unblockable Immunity|40,99,114,125,130,151,152,172,175,179,198,214,219,228,242,244,265,270,318
Unstoppable Immunity|152,198,239,241,270
Untouchable Immunity|32
Weakness Resistance|199
Wither Immunity|67,209
`;

const EFFECTS = `
Absolute Strength|237
Absorb Mode|250
Accelerated Mutation|11
Adrenaline|78,87,157,168,188
Advanced Kree Physiology|42,43,118,181,220
Agamotto's Insight|69
Agitation|164
Amp Charge|185
Analysis Charge|230
Anti-Life Field|174
Anti-Metal Charge|173
Antimatter Charge|36
Arc Overload|129
Arcane Font|69
Armor Bong|7
Armor Penetration|59,68,109,118,136,195,294,305,319,327
Assassin's Cunning|111
Astral Egg|240
Astral Wasp|240
Aura of Haazareth|65
Aura of Incineration|169
Aura of Iron|127
Austere Buff|262
Auto-Masher|112
Auto-Repair|24
Auto-Target|210
BLITZ Protocol|191
Bad Karma|154
Big Bang|6
Bionic Overcharge|173
Black Tongue|81
Black Uru Form|2
Block Regeneration|35,69,211,264
Bloodlust|213
Bloodthirst|211
Bong|64
Boon of the Gods|296
Brilliant Might|237
Card|204
Cerebro Charge|205
Channeling Charge|205
Chemical Gas|183
Chi Charge|239
Chilling Howl|316
Chthon's Cunning|282
Clairvoyance Charge|33
Concentration|124
Cookin' Meter Charge|306
Core Charge|250,314
Cornered|79
Corruption|148
Cosmic Charge|120
Cosmic Energy Overload|274
Cosmic Energy Receptor|274
Cosmic Flame Aura|201
Cosmic Healing|120
Cosmic Mode|291
Cosmic Overcharge|120
Cosmic Seed|88
Counterpunch Charge|132,142,284
Crimson Gem of Cyttorak|138
Critical Bleed|29,71,100,104,111,150,195,266,320,325
Critical Coldsnap|141
Critical Incinerate|177,267
Critical Penetration|55
Critical Poison|104,150
Critical Rupture|104
Critical Shock|244,247
Crowd Members|261
Cryogenic Charge|173
Culforce Charge|292
Cunning Charge|97
Curse of Lycantrophy|316
Cyttorak's Ferocity|251
Damage Regeneration|63,79,251
Damballa|70
Dark Dimension|6
Dark Energy|171
Dark Energy Charge|77
Darkness|148
Dazzling Dash|60
Death Spore|196
Death Touch|33
Decoy|314
Deep Bleed|195
Demon Stance|221
Demonic Rampage|211
Destruction Charge|287
Dialed In|104,141
Diamond Form|84
Digi-Cloak|102
Digi-Soul|102
Dimensional Link|77
Dire Degeneration|78
Disguise Charge|322
Dossier|135
Doubt Mode|207
Dragon of the Moon|177
Dread Aura|143
Durability|214
ERADICATE Protocol|191
Eagle's Tranquilize|46
Ego|131
Eldritch Energy|323
Elimination Mode|325
Encore|261
Encroaching Corruption|148
Encroaching Power Detonation|10
Encroaching Sleep|166
Energy Build Up|52
Energy Charge|42
Energy Penetration|36,87,160
Energy Vulnerabongity|60
Enrage|116,165
Equilibrium|173
Essence Steal|196
Evolutionary Field|110
Evolved Mutation|11
Eviscerating Stun|322
Face Me|116
Failsafe Charge|25,127,170,244
Fastball Fury|49
Fear Mode|207
Fear of the Void|237,312
Ferocity|152
Ferocity Charge|152
Firework Surge|137
Fireworks|137
Flak Jacket|89
Flare State|273
Focus Charge|139
Focused|81
Followers|174
Frenzy|175,213,322
Frenzy Gas|183
Front Page Headline|228,262,304
Fury Charge|144,145,228
GAMMA RAGE|113
Gambler's Draw|136
Gamma Power|291
Gamma Radiation|115,289
Gauntlet Overcharge|206
Genetic Code|18
Genetic Memory (Debuff)|11
Genetic Potential|282
Giant-Buster|117
Glaive Charge|50
Glass Cannons Anonymous|111,166,186,219,255,256,318
Godslayer Strike|90
Good Karma|154
Green Door|289
Grizzly's Grit|46
Guard Stance|221
Guidance|163
Harvest|88
Hate Mode|207
Hater|174
Hatred|165
Heat Charge|215
Heresy|96
Hex|288
High Tempo|60
Hoggoth's Wisdom|69
Hour of the All-Father|292
Hunt|132
Hunter-Spider|252,272,306
Huntress Charge|132
Huntress Sense|297
Hydration|23
Ice Armor|121,306
Ignition Charge|167
Ikonn's Ingenuity|251
Illusion|56
Illusion Gas|183
Infection|315
Infestation Charge|143
Inflamed|133
Instability|227
Inverted Controls|44,84,110,148,184,206,261
Investigation|135
Iridescence|140
Iron Wall|117
Iso Loader|112
Kinetic Charge|89
Kinetic Potential Charge|39
Light Energy|171
Limbo|161
Lizard Regeneration|153
Loa|70
Lock On|86,246
Lock-On Charge|40
Lucky|71
Lycantrophy Charge|316
Madness|97,229
Magma Form|2
Matrix Charge|244
Meat Armor|61,62
Meltdown|326
Mind Control|205
Misery|159
Mists of Morpheus|203
Mixed Emotion|166
Momentum|192,212
Monkey Scheme|111
Monster Mass|175
Morph Charge|2
Mystic Web|256
Mystical Charge|218
Mystical Timer|218
Nano-Armor Up|10
Nanobots Regenerator|152
Necrotic Energy|284
Negative Zone|6
Neural Arrow|56
Neutronium|160
Neyaphem Mode|190
Nightmare Outbreak|143
Nova Charge|193
Nova Fists|274
Nova Form|119
Nova Surge|193
Nuclear Core Charge|326
Null Mode|59
Null's Shadow|282
Nullification Aura|251
Observation Mode|325
Odinforce Charge|194
Odinsleep|194
Oshtur's Refuge|69
Oshtur's Refusal|203
Overcharge (Passive)|103
Overdrive|210
Panther's Might|30
Paralytic Poison|299
Payback|204
Pentacle|67,188
Perfect Release|104,141
Persistent Subscribers|174
Persuasion|81
Phase Charge|310
Philosopher's Mix|63
Phoenix Force Charge|201
Physical Penetration|155
Pilfer|327
Planetary Mass|88
Porker Popper|253
Power Charge|79
Power Creep Charge|206
Power of Galactus|5
Primal Rage|111
Primal Sense|297
Prompt|174
Protocol Charge|191
Psi-Charge|208
Psionic Charge|41,134,177
Psionic Glide|178
Psionic Mode|41
Psionic Transcendence|177
Pure Light Form|202
Pure of Heart|154
Pym Fuel|45
Pym Particle|9,45
RAGE|115
Raggadorr's Resolve|251
Rage Charge|321
Reality Warp|237,312
Reflect Charge|31
Reflection Gas|183
Release Mode|250
Relentless|152
Reloading|83
Repulsor|130
Resilience Charge|7
Resolve|199
Reverberation|142
Righteous Wrath|57
Rite of the Phoenix|201
Rock Field|283
Rock Shield Charge|149
Rock Stack|293
Runes of Cyttorak|251
Runes of Ikonn|251
Runes of Raggadorr|251
Sapped Charge|40
Scorpion-Sense|228
Scrap Metal|219
Self-Repair Charge|185
Set's Fangs|282
Severe Debuff|110,263,289
Shadow Magic|96
Shapeshift|118
Shapeshift Charge|118
Shbleed|61,62
Shield Mode|59
Shrapnel Bleed|162
SMASH|116
Slap Charge|62
Solar Charge|273
Solar Energy|237,311
Soul Bond|77
Soul Charge|100,169
Soul Link|180
Soul Neutralize|211
Soul Wisp|203
Sovereignty|3
Spider-Camo|255
Spider-Nonsense|253
Spider-Seal|256,259
Spider-Sense Charge|200,252,253,254,255,257,258,260
Spirit Gain|92,138,157,176,245,317
Spirits of the Dead|106
Spot|265
Stable Release|36
Stark AI|257
Stasis Pod|3
Stealth Mode|59
Steady|26
Steady Release|27
Strength|109
Superior Buff|275
Superior Rage|160
Swashbuckling Mode|190
Symbioid Mutation|276,277,278,279,280,281
Sync-Shield|200
TITAN Protocol|191
Tactical Charge|187
Tanaraq's Rage|225
Techno-Mechanical Infection|24
Telepath Form|84
Telepathic Charge|270
Tempo|60
Temporary Champion|271
Terminal Velocity|212
Thumbs Down|116
Thumbs Up|116
Thunder God's Wrath|296
Torment Charge|228
Toxic Armor|305
Toxic Aura|1
Toxic Pustule|164
Transmutation|238
Trap-Spider|252
Trick Arrow|141
Tricky|97
Unlucky|71
Unshackled|100
Unstable|224
Unstoppabong|26
Utopian Parallel|6
Vanir Charge|105
Vengeance|29,101,145,242,310
Vial of Might|63
Vibranium Armor|142
Vibro-Shock Charge|243
Weapon Overcharge|185
Web Cartridge|258
Webbing|245,254
Wraith Stance|221
Wrath of Tanaraq|225
`;

export interface Effect { name: string; champions: string[] }

const parse = (block: string): Effect[] =>
  block.trim().split('\n').map((line) => {
    const [name, ids] = line.split('|');
    return { name, champions: ids.split(',').map((i) => NAMES[Number(i)]) };
  });

export const effectGroups = [
  { id: 'immunities', title: 'Immunities and resistances', effects: parse(IMMUNITIES) },
  { id: 'champion-effects', title: 'Champion effects, charges and modes', effects: parse(EFFECTS) },
];
