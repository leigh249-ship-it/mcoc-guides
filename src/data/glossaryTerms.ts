// Effect definitions, summarised in our own words from each effect's wiki page. One per line: name|definition.
export interface Term { name: string; text: string }
export interface TermGroup { id: string; title: string; terms: Term[] }

const parse = (block: string): Term[] =>
  block.trim().split('\n').map((line) => {
    const [name, text] = line.split('|');
    return { name, text };
  });

const basics = `
Physical Damage|One of three damage types. Reduced by Physical Resistance; Energy Resistance does nothing against it.
Energy Damage|One of three damage types. Reduced by Energy Resistance; Physical Resistance does nothing against it.
Direct Damage|The third damage type. Ignores Armor and Resistances and is never dealt by ordinary hits.
Armor|Base stat that reduces damage from attacks, but not from other sources such as Bleed. Critical Hits ignore part of it and Direct Damage ignores all of it.
Cannot Crit|Some champions never land natural Critical Hits or get nothing from Critical Rating.
Persistent Charge|A resource some champions carry between fights in the same quest, unlocking extra effects in later fights.
Pre-Fight Ability|An ability activated before a fight starts, usually paid for with a resource you have to replenish.
Spell|One of a set of spells cast to apply a temporary effect. The spell itself is indefinite and ignores Ability Accuracy.
Fractured Power Bar|Lets a champion use any Special Attack it can afford, not only the one matching its current bar level.
`;

const buffs = `
Ambush|More Attack Rating while Phasing, Invisible or Untouchable. Lost if the champion's Miss fails for any reason.
Amplify|Raises Ability Power Rate.
Aptitude|Makes Fury, Armor and Precision Buffs stronger.
Armor Up|Raises Armor Rating, cutting damage taken from hits.
Aspect of Evolution|Raises Attack, Armor, Critical Rating, Critical Resistance, Block Penetration, Combat Power Rate and Ability Accuracy.
Auto-Block|Incoming hits are blocked automatically.
Berserk|More Attack Rating while Unstoppable.
Block Penetration|Attacks ignore part of the opponent's Block Proficiency.
Brace|Passively Unstoppable against the last hit of an incoming Special 1, Special 2 or Heavy Attack.
Bulwark|Raises Block Proficiency.
Cleanse|The next time a Debuff lands, one Debuff is removed along with the Cleanse.
Combat Power Rate|More Power gained from attacking and being attacked.
Combo Interruption|The champion activating it is knocked down, breaking out of the opponent's combo.
Combo Shield|Being struck does not reset the Combo Meter.
Combo Wave|Each hit adds +1 to the Combo Meter; Critical Hits add +5 more unless stated otherwise.
Confidence|Raises Attack and Armor Rating.
Cosmic Radiation|Nearby opponents take Energy Damage.
Counterpunch|Blocking an attack spends a charge for a 0.75 second Unstoppable Passive so you can counter straight away. Not against Heavy Attacks.
Critical Resistance|Ignores part of the opponent's Critical Rating.
Cruelty|Raises Critical Damage Rating.
Cunning|Raises Critical Rating and Critical Damage Rating.
Death Immunity|Prevents a knockout. Counts as an Immunity for abilities that care about that.
Debuff Immunity|Immune to every Debuff.
Detonate|When Nullified or expiring, hits its own champion with a burst of Energy Damage.
Dodge (ability)|Instant effect that stops the champion being struck when dodging back.
Embolden|Immune to the opponent's Nullify, Stagger and Fate Seal.
Endurance|New non-damaging Debuffs on this champion last for less time.
Energize|Raises Combat Power Rate.
Energy Protection|Full immunity to Shock, Incinerate, Coldsnap and Frostbite.
Energy Resistance|Reduces damage from Energy attacks and abilities.
Evade|A chance to passively avoid an attack.
Expertise|New Fury, Cruelty, Pierce and Precision Buffs are stronger.
Extend|Future Buffs last longer.
Fervor|Raises Ability Accuracy of outgoing damaging effects.
Flourish|Raises Combat Power Rate and Ability Power Rate.
Fortitude|Takes a percentage less damage from all sources.
Fury|Raises Attack Rating.
Genesis|Passively Regenerates a set share of all damage the opponent takes.
Glance|A Glancing hit cannot be Critical, does half damage and has -100% Offensive Ability Accuracy. Special Attack 3 cannot be Glanced.
Glancing|Incoming hits Glance (100% unless stated otherwise).
Grit|Unstoppable opponents react to hits as if they weren't.
Guaranteed Critical|Every hit is a Critical Hit.
Haste|Passively Unstoppable while dashing.
Heavy Proficiency|More Attack Rating during Heavy Attacks.
Ignition|Does nothing by itself; it is fuel for other abilities.
Immortality|Cannot be knocked out.
Impact|Raises Block Penetration.
Implacable|Gets a share of Offensive Combat Power Rate even when hitting a Block.
Indestructible|Incoming damage is ignored.
Indestructible Charge|The next attack does no damage and uses up the charge, but you still react to the hit.
Inexorable|Basic Attacks cannot push the champion back, and they gain more Power from being hit by them.
Instinct|Lets the Parry Mastery Stun non-contact attacks.
Intensify|All new Buffs are stronger, except other Intensify Buffs.
Invisibility|Attacks against this champion Miss (100% unless stated otherwise).
Invulnerable|Hits cannot land.
Jiggy With It|Raises Critical Rating and grants an Unstoppable Passive while dodging back or dashing in.
Klyntar Mutation|Raises Attack Rating and adds more effects depending on the opponent.
Life Steal|Regains Health based on damage dealt.
Light Proficiency|More Attack Rating during Light Attacks.
Lying In Hate|More Attack Rating; consumed when hit by a Special 1 or 2 to become Indestructible for the rest of that Special.
Malice|Fury Buffs grow stronger the longer the fight runs.
Myriad|Attack Rating rises for each different Buff active.
Overcharge|100% chance of Critical Hits.
Overpower|Raises Attack Rating and makes Special Attacks Unblockable.
Perfect Block|Higher chance of a Perfect Block, which takes no damage.
Phase|Incoming attacks Miss (100% unless stated otherwise).
Physical Resistance|Reduces damage from Physical attacks and abilities.
Pierce|Raises Block Penetration and Armor Penetration.
Placebo|Does nothing.
Power Cosmic|A Buff on many Cosmic champions, active from the start and returning if lost. It rotates through Power Rate, Fury and Armor Up.
Power Efficiency|Special Attacks cost less Power.
Power Gain|Gains a set amount of Power.
Precision|Raises Critical Rating, so Critical Hits happen more often.
Protection|Any single instance of damage above a threshold is capped at that amount.
Protection (Passive)|Takes less damage from all sources.
Prowess|Special Attacks do more damage.
Purify|Removes a number of Debuffs.
Pursuit|Attacks cannot be Evaded.
Rampage|More Attack Rating while Unblockable.
Regeneration|Recovers Health.
Reinforce|Incoming attacks cannot be Critical Hits.
Rejuvenate|Raises Regeneration Rate.
Resist Shock|Less damage from Shock.
Resistance Up|Raises Physical and Energy Resistance.
Resonance|Hits add a burst of Energy Damage based on the damage dealt.
Reverb|Hits add a burst of Physical Damage based on the damage dealt.
Reversal|Clears Stun, stops the incoming attack and hits back hard enough to knock the opponent down.
Rock Shield|Korg's ability: while active, one hit cannot exceed 40% of the attacker's Attack Rating (120% for a Special 3).
Rout|Attacks add Energy Damage and the opponent gets -100% Auto-Block Ability Accuracy.
Rubble|Does nothing.
Safeguard|Caps the percentage of Health any one source can take while you are being hit or blocking.
Self-Repair|A Regeneration effect that is lost if Stunned.
Smoulder|Human Torch's effect that improves their Temperature and Incinerate abilities.
Special Echo|Triggers "Special Echo" effects in certain Special Attacks, once per stack.
Special Evade|100% chance to Evade Special Attacks.
Special Inexorable|Special Attacks cannot push the champion back, and they gain more Power from being hit by or blocking them.
Special Resistance|Higher Physical and Energy Resistance during the opponent's Special Attacks.
Steadfast|Unblockable attacks can be blocked as normal.
Stimulate|Adds a flat amount of Combat Adrenaline.
Stoicism|Raises Ability Accuracy of other Buffs.
Stun Immunity|Immune to Stun.
Tenacity|Instantly Purifies a Debuff.
Trample|Attacks are Unblockable, except against Well-Timed Blocks.
True Accuracy|Attacks ignore Auto-Block and Evade.
True Damage|Ignores Armor and Resistances.
True Focus|Attacks ignore Evade and Miss.
True Sense|Attacks ignore Auto-Block and Miss.
True Strike|Attacks ignore Armor, Resistances, Auto-Block and Evade.
Unblockable|Attacks cannot be blocked. Some attacks can't be blocked without actually having this status.
Uncanny|Special Attacks consume less Power and can be used at that lower level.
Undermine|Attacks break through Auto-Block.
Undying|Cannot be knocked out by damage that isn't from a hit.
Unstoppable|Attacks cannot be interrupted, except by Stun.
Untouchable|A chance for incoming attacks to Miss.
Vicious|Damaging Debuffs are stronger.
Vigilance|Attacks cannot Miss.
Vigor|More damage from all sources.
Vitality|Stronger Regeneration effects and Willpower Mastery.
Vitalize|Raises Spirit Gain Rate.
Zeal|Adrenaline does not decay.
`;

const debuffs = `
Acid Burn|Direct Damage over time and 30% less Regeneration Rate.
Agility|Lowers Ability Accuracy of Evade and the Dexterity Mastery.
Armor Break|Lowers Armor Rating and removes one Armor Up.
Armor Shattered|Blocks further Armor Breaks and cuts Armor Up Ability Accuracy by 200%.
Atrophy|Buffs last for less time.
Banished|Is removed as soon as the opponent gains it.
Battered|Each incoming hit adds a burst of Physical Damage, based on Attack Damage when that hit lands.
Beeper|Gives the target a passive defensive ability that can fail when struck; a beep tells you it did.
Black ISO-8|Direct Damage over time, with lower Defensive Ability Accuracy and Attack Rating.
Bleed|Direct Damage over time.
Bleed Curse|Being hit by a Special Attack inflicts a Bleed.
Bleed Vulnerability|Incoming Bleeds are stronger.
Breach|Only Well-Timed Blocks block anything.
Buff Immunity|Cannot have Buffs: active ones are removed and new ones are refused.
Buff Steal|Takes a Buff from the opponent.
Busted|Incinerate and Coldsnap are stronger, and Critical Hits do bonus damage.
Caltrops|An instant Bleed every time the champion dashes forward or back (not during auto-run).
Careful Study|Mister Fantastic's non-damaging effect that lowers Attack Rating on each hit of a Special Attack, with a version for each Special.
Charm|Incoming Power Steal, Drain and Burn are stronger; Power Gain, Energize and Inexorable are weaker.
Coldsnap|Energy Damage over time and no Evading.
Combo Detonation|Build the required number of combos before it expires or take a burst of Direct Damage.
Combo Lock|The Combo Meter cannot go up.
Concussion|Abilities are less likely to trigger.
Corrosion|Physical Damage over time, up to 100% more the further the target's Armor is reduced.
Cowardice|Special Attacks do less damage.
Critical Failure|Energy Damage every time an ability had a chance to trigger and didn't.
Crumble|The Block holds, but when that roll or any other ability fails while blocking, takes Direct Damage.
Crush|Cannot Block.
Curse|Energy Damage over time, and any Buff that activates is stolen.
Damnation|Direct Damage over time, plus Heal Block, Power Lock and Fate Seal.
Dark Sting|Using a Special Attack inflicts a Weakness or Degeneration for each Sting.
Dark Tide|Lower Block Proficiency during the opponent's Special Attacks.
Daunted|Takes more damage during the opponent's Special Attacks.
Daze|Lower Defensive Ability Accuracy.
Debilitate|New Debuffs last longer, except Debilitate.
Debuff Siphon|Takes stronger damaging Debuffs and deals weaker ones.
Decelerate|Flat reduction to Unstoppable and Evade Ability Accuracy.
Decreased Combat Power Rate|Lower Combat Power Rate.
Degeneration|Direct Damage over time.
Degeneration Vulnerability|Incoming Degeneration is stronger.
Delirium|Lower Defensive Combat Power Rate, and dash and dodge controls are swapped.
Destroy|Removes Buffs and leaves a Rubble Buff that does nothing.
Devolve|Lowers Attack, Armor, Critical Rating, Critical Resistance, Block Penetration and Combat Power Rate.
Disarm|Caps Attack Rating and Block Proficiency (at half the current value unless stated otherwise).
Disintegration|Direct Damage over time and lower Combat Power Rate.
Disintegration Vulnerability|Incoming Disintegration is stronger.
Disorient|Lower Defensive Ability Accuracy and Block Proficiency.
Distraction|Cannot Evade or Auto-Block.
Energy Vulnerability|Lower Energy Resistance.
Enervate|No Power gained from being struck.
Ensnare|No Evading, and 30% less Ability Accuracy unless stated otherwise.
Exacerbate|Non-damaging Debuffs on the target are stronger.
Exhaustion|Lower Critical Damage.
Falter|Attacks Miss (100% unless stated otherwise).
Fate Seal|Nullifies every Buff and prevents new ones while active.
Fatigue|Lower Critical Rating.
Fear|-100% Unblockable Ability Accuracy (flat) and no chance of a Perfect Block.
Feedback|Damage over time for each Plasma Build Up on the target.
Fragility|Takes more Critical Damage and has 50% less Block Proficiency unless stated otherwise.
Frostbite|Deals Energy Damage when it expires.
Fumble|The Dexterity Mastery cannot trigger during Special Attacks.
Halt|Unstoppable champions react to hits as if they weren't.
Heal Block|Cannot gain Health.
Hinder|New Buffs are weaker.
Incinerate|Energy Damage over time, 50% less Block Proficiency and no Perfect Blocks.
Incinerate Vulnerability|Incoming Incinerate is stronger.
Ineptitude|Buffs are weaker.
Infuriate|The opponent becomes more aggressive and has lower Offensive Ability Accuracy.
Injury|Hitting the injured champion lowers their Physical Resistance.
Instants Siphon|Takes stronger damaging Instant effects and deals weaker ones.
Intimidate|Blocks more often, with less Block Proficiency.
Invalidate|Removes Prowess effects.
Kinetic Discharge|Dealing Energy Damage returns part of it to you as Physical Damage.
Klyntar Debuff|Lower Physical Resistance, with more effects depending on the opponent.
Living Abyss|Removes an Armor Up.
Magnetized|70% less Ability Accuracy. Only works on #Metal champions.
Marked|-100% Ability Accuracy for Regeneration, Immortality, Indestructible and Death Immunity unless stated otherwise. Ability Accuracy Reduction doesn't change it.
Miss|The champion's attacks do not land.
Misstep|Cannot Evade.
Neuroshock|Energy Damage over time and no Miss.
Neurotoxin|Direct Damage over time, then a Stun when it expires.
Neutralize|Lower Buff Ability Accuracy.
Never Back Down|Cannot move backwards when dodging.
Nova Flame|Energy Damage over time, lower Block Proficiency and no Perfect Blocks.
Nullify|Removes Buffs.
Obfuscate|Lower Offensive Ability Accuracy.
Om Nom|Instantly removes Buffs (Venom and Venompool). Venom's counts as a Nullify; Venompool's doesn't, so it gets past Nullify Immunity.
Organic Magnetism|Lower Ability Accuracy and Combat Power Rate.
Overload|Hits add a burst of Energy Damage based on damage recently dealt.
Pain Link|Non-Physical Damage dealt to the opponent comes back to you as Physical Damage.
Panic|Cannot Evade or cause attacks to Miss.
Petrify|Lower Ability Power Rate and Regeneration Rate.
Physical Vulnerability|Lower Physical Resistance.
Plasma|Energy Damage over time, 50% less Block Proficiency and no Perfect Blocks.
Plasma Build Up|Havok's excess energy building up on nearby champions; dangerous when removed.
Poison|Direct Damage over time and 30% less Regeneration Rate.
Power Burn|Removes Power, then deals damage (Direct unless stated) based on how much was removed.
Power Detonation|Energy Damage if it expires naturally. Using a Special Attack removes it.
Power Dissolve|Losing Power for any reason other than using a Special costs Direct Damage in proportion.
Power Drain|Removes Power.
Power Leech|Takes Power from the target and keeps it.
Power Lock|No Power gain of any kind.
Power Reroute|If the opponent's Combat Power Rate has been lowered, gains more Combat Power Rate to match. Each Collar Tech Mastery rank adds 3%.
Power Steal|Takes Power from the target and keeps it.
Power Sting|Direct Damage when the target uses a Special Attack, then it is removed.
Provoke|40% more aggressive while out of striking range unless stated otherwise.
Pulverize|Removes one Armor Up and deals Direct Damage.
Rage|Does nothing, unless you let it.
Reckless|Throws more Heavy Attacks and has less Attack Rating when hitting into a Block.
Retribution|Using a Special Attack means taking more damage from everything until it ends.
Reversed Controls|Dodge back and dash forward are swapped.
Root|Cannot move but can still attack, block and dodge. Using a Special removes it and blocks it. A rooted defender throws more Heavies and can't use Special 1 or 2 unless stated.
Rupture|Physical Damage over time.
Sabotage|Lower Defensive Ability Accuracy; each failed ability deals a burst of Direct Damage.
Sand|Does nothing. It just gets everywhere.
Seared|Each incoming hit adds a burst of Energy Damage, based on Attack Rating when that hit lands.
Shbleed Dooboof|Direct Damage over time.
Shock|Energy Damage over time.
Shock Vulnerability|Incoming Shock is stronger.
Shrivel|Lower Combat Power Rate and Ability Power Rate.
Siphon Burn|Passively drains part of all Power gained and deals damage when it does.
Siphon Charge|Passively drains part of all Power gained and grants Core Charge when it does.
Sleep|Cannot attack, block or move until hit. Can't be applied during the opponent's Special Attacks.
Slow|-100% (flat) Unstoppable and Evade Ability Accuracy, and Unstoppable champions react to hits. Doesn't trigger against natural Class Advantage, except for Superior champions.
Smother|Energy Damage when trying to regenerate while Heal Blocked.
Soul Barb|Energy Damage per second for each Buff on the target.
Special 1 Lock|Special Attack 1 cannot be used.
Special 2 Lock|Special Attack 2 cannot be used.
Special Concussion|Lower Ability Accuracy of Special Attacks.
Special Lock|No Special Attacks.
Special Power Drain|Using a Special Attack passively drains a set share of the Power left, ignoring Ability Accuracy.
Special Weakness|Lower Attack Rating during Special Attacks, not below 0.
Spectre|Weaker Regeneration; at high potency it can turn Regeneration into damage.
Spirit Drain|Empties the Spirit Gauge.
Stagger|The next Buff that lands is removed along with the Stagger.
Stifle|Lower Offensive Combat Power Rate.
Striker Lock|Relics cannot be used as Strikers.
Striker Opening|Applied by the last hit of a Striker's attack chain; the target cannot attack, block or move.
Stun|Cannot attack, block or move. Can't be applied during the opponent's Special Attacks.
Sunder|Critical Resistance drops to 0 and cannot rise.
Suppression|Lower Combat Power Rate.
Taunt|40% less Attack Rating (unless stated otherwise) and 70% more likely to use a Special Attack.
Thunderquack|Energy Damage over time. Ends early if Howard is Stunned.
Torment|All incoming damaging Debuffs last longer.
Tracking|Incoming attacks cannot Miss.
Tranquilize|Lower Debuff Ability Accuracy.
Transfix|Lower Ability Power Rate.
Trauma|Incoming hits add a burst of Physical Damage based on damage recently dealt.
Unsteady|Incoming attacks may passively Glance, ignoring Ability Accuracy.
Vulnerability|Lower Physical and Energy Resistance.
Weakness|Lower Attack Rating, not below 0.
Whiplash|Physical Damage when it expires naturally.
Wither|Lower Ability Power Rate.
Wound of Defiance|Direct Damage over time.
`;

const abilities = `
Aberration|Venom the Duck. A meter that, each time it reaches 100%, resets and grants a random Symbiote Buff. Repeat non-unique Buffs are each 10% weaker than the last.
Acrobatic Combat|Beast. A chance to cut Critical Damage from Physical Critical Hits taken; opponents also gain less Power when hit.
Aftershock|Quake. Physical Damage 10 seconds after a Heavy Attack creates an Earthquake, scaling with the Aftershock Scale.
Alchemy|Diablo (before their buff). Brews concoctions chosen with Light Attacks and finished with combos.
Ammo Stockpile|Winter Soldier. Ammo types that change when they use a Special or dash back and hold Block for 1.5 seconds.
Ante Up|Gambit builds Kinetic Charges while holding Block and may lose them to a combo ender. The charges raise their Ability Accuracy on Specials.
Bamf|Nightcrawler ignores all attacks while dodging back, and attacks that miss this way boost their next Critical Hit.
Behemoth Busters|Elsa Bloodstone. Hits inflict Busted, which strengthens incoming Incinerate and Coldsnap. Works with Enhanced Munitions.
Berserker Rage|Wolverine (Weapon X). A rage state with extra Attack, a full-heal Regeneration when struck, and Fury.
Binary Ignition|Captain Marvel. A permanent Fury while they have Energy Charges, more Armor Breaks and extra Energy Damage.
Blessings of the Realm|Sorcerer Supreme's pre-fight Buffs: Cyttorak's Ferocity, Raggadorr's Resolve and Ikonn's Ingenuity.
Bloodgem Protection|Elsa Bloodstone's defensive package, including punishing Bleeds from non-Mutants with Degeneration.
Cauterize|Removes every Bleed and Degeneration on the enemy and deals damage for each.
Chi Strike|Iron Fist and Iron Fist (Immortal). Heavy Attacks Nullify one Cruelty, Fury and Precision Buff.
Cosmic Control Rod|Annihilus. A Nullify, Fate Seal or Stagger is Purified instead, at the cost of the Rod for a while. Also grants some immunities.
Crowd Excitement|Hulk (Ragnarok) and Korg. Bonuses that grow as the crowd gets excited by hits and Well-Timed Blocks.
Cyttorak's Favor|Juggernaut. Extra Armor, plus Unstoppable at the start of the fight.
Damage Reflection|Stores damage taken, then on expiry reflects part to the opponent and Regenerates what was taken (Enchantress, Mysterio, Quake).
Danger Sense|Blade and Blade (Stellar-Forged). Extra Attack and -40% opponent Ability Accuracy against Dimensional Beings, ignoring their immunities.
Death Factor|Omega Red. Removes Death Spores to Essence Steal Health and Power for each one.
Death Field|Omega Red. Nearby opponents passively Degenerate for each Death Spore on them, ignoring Ability Accuracy reduction.
Deformation|Block Proficiency rises with each Fury stack as the fight goes on.
Digi-Souls|Guillotine 2099. More defensive Combat Power Rate and a lasting Armor Up.
Element Gun|Star-Lord fires a random element: Armor Break (Fire), Shock (Air), Power Drain (Water) or Heal Block (Earth).
Endure|Punisher may gain an 8 second Indestructible Buff instead of being knocked out; the chance depends on their signature ability.
Energy Absorption|Turns incoming Energy Damage abilities into Power or other benefits (Bishop, Captain Marvel).
Enervating Field|Carried by Ultron Drone.
Enhanced Munitions|Elsa Bloodstone fires six rounds, then reloads. Works with Behemoth Busters and Hellfire Rounds.
Evil's Bane|20% better chance to place a Judgment on #Villain opponents, plus more Armor and critical chance.
Evocation|Part of Doctor Strange's passive: three Vishanti blessings.
Exploit Weakness|Taskmaster. Hitting with the same attack again within 10 seconds deals instant Direct Damage.
Final Strike|Guaranteed Critical Hits once the opponent is low on Health (Elektra).
Flame On!|Human Torch. All of their Incinerates become longer, stronger Nova Flames.
Flux|M.O.D.O.K. Stats that swing unpredictably through the fight.
Force Field|Reduces damage from attacks against the champion.
Freestyle Combat|Beast. Critical Hits can inflict Bleed.
Fury's Fury|Nick Fury. 10 seconds of much higher Attack and double gains from Tactical Charges.
Gambler's Ruin|Joe Fixit draws a random poker suit at the start and after Heavy Attacks, each with its own effect.
Genetic Memory|Venom (pre-update). A random permanent beneficial effect every 10 seconds.
Glaive's Immunity|Corvus Glaive takes no damage from Coldsnap, Bleed, Shock or Frostbite Debuffs.
Hellfire Rounds|Elsa Bloodstone. Hits inflict Incinerate. Works with Enhanced Munitions.
Hex Magic|The Hood. Lowers Ability Accuracy and Fate Seals, then bursts for Energy Damage on expiry.
IMPERIUS REX|Namor. Outrage stacks add up to 240% Special damage and Specials cost 90% less, while a drain applies.
ISO Loader|Howard the Duck starts with stacked Armor Up that can be knocked off by hits.
Ice Tempest|Storm (Pyramid X). Immune to Coldsnap and Frostbite; incoming Basic Attacks often Glance.
Ignite|Masacre inflicts Incinerate and weakens the Block of incinerated opponents.
Internal Bleed|Nick Fury. Passive damage over time that also lengthens the opponent's Bleeds.
Intimidating Presence|Void inflicts random Debuffs such as Agility, Fatigue and Petrify.
Judgment|Places one of several indefinite Judgments on the opponent, each only once. Damnation allows more.
Kinetic Potential|Captain America (Infinity War). Charges that power extra Attack, Resistances, Glancing and a Nullify on Unstoppable.
Kree Physiology|Debuffs last 70% less. Advanced Kree Physiology is fully immune to the Battlerealm's Poisons.
Lightning Arc|Shocks the opponent for Energy Damage that ignores Physical Resistance but not Armor.
Lightning Tempest|Storm (Pyramid X). No damage potency from incoming Shock, and Prowess adds a chance to Stun.
Luck|Domino. A chance to gain Lucky, and to put Unlucky on the opponent, rising with each combo count.
Lunar Phases|Moon Knight and Mr. Knight. Abilities change with the Moon's phase (the name is unofficial).
Martial Focus|Karnak's strikes Daze the opponent.
Molecular Armor|Iron Man (Infinity War). A chance of Armor when attacking or struck, plus Critical Resistance and Auto-Block.
Molecular Regeneration|Mister Sinister. Regeneration Rate can't drop below 0%, and they may regenerate from enemy Critical Hits.
Nano-Tech|Punisher 2099's battery, which recharges faster the fewer Buffs the opponent has.
Organic Ice|Iceman is immune to Incinerate, Nova Flame, Bleed, Poison, Coldsnap and Frostbite.
Organic Steel|Colossus gets 2% more from Armor and Resistances per Armor Up, and is Unstoppable while blocking.
Outrage|Namor's counters that eventually trigger IMPERIUS REX.
Overrun|Crossbones. Dodge back and hold Block for 2 seconds: 8 seconds with three Fury effects and half Armor and Block Proficiency.
Pacifism|Groot starts with extra Armor, which Armor Break can interrupt.
Persistent Cruelty|Corvus Glaive gets a Cruelty Buff per Persistent Charge.
Persistent Power|Bishop starts with part of the Power they ended their last fight on in the same quest.
Phasing|The opponent's hits Miss.
Plasma Charge|Havok gains a charge every 5 seconds (two while Power Locked), and more from Energy Damage.
Poise|Spider-Man (Stark Enhanced) gains Attack for each Evade or Dexterity trigger.
Prepared for Anything|Mister Fantastic spends Persistent Charges to pre-load up to three Debuffs for the next fight.
Pummel|No longer used. More Attack against Stunned opponents.
Quack-Fu|Howard the Duck. Critical Resistance, more base Ability Accuracy and shorter Debuffs.
Recon|Falcon locks on with Redwing to bypass an opponent's abilities for a short time.
Reflect Stun|Black Panther (Civil War) reflects Stuns, which counters the Parry Mastery.
Reflective Armor|Black Panther (Civil War) stores attack energy to deal extra Direct Damage later.
Replicate|Rogue copies one of the opponent's Buffs, such as Fury, Regeneration or Prowess.
Rhino Charge|Rhino is Unstoppable when dashing in, with a chance of Unblockable hits that shrinks against bigger opponents.
Robotics|Full immunity to Poison and Bleed.
Rock Anatomy|Korg is immune to Bleed and Shock and resists Critical Damage, but has 20% less Energy Resistance.
Rock Stacks|Thing gains Resistance per Rock Stack and a permanent Fury when a stack goes.
Runic Spells|Sorcerer Supreme's Debuffs on the opponent: Runes of Cyttorak, Raggadorr and Ikonn.
S.H.I.E.L.D. Web-Shooters|Spider-Man spends a Persistent Charge to load a Tranquilizer, Web Foam or Flash Bang cartridge.
Scorch|Red Hulk gains a Heat Charge per 10% Health lost, each adding Physical burst damage (up to 10).
Sensory Weave|Spider-Gwen switches between Hunter Spider and Trap Spider modes.
Shield System|Rocket Raccoon. Dash back and hold Block for 1.2 seconds and spend 25 Scrap Metal for a shield with defensive bonuses.
Soul Harvest|Guillotine and Guillotine (Deathless) collect souls as the opponent loses Health or, for Guillotine, is Bled.
Soul Imprisonment|The opponent's Buffs cannot activate for the first 15 seconds (Mephisto, Mister Fantastic).
Spirit Venom|A variation of Poison.
Static Shock|Contact attacks take a Static Shock: part of the damage dealt again as Energy Damage.
Symbiote Stealth|Lowers the opponent's chance to Evade.
Techno-Organic Transmode Virus|Warlock stacks virus charges, which turn into an Infection that Heal Blocks.
Temperature|Human Torch. Extra abilities unlock as Temperature rises, starting with attacks that can't Miss at 10.
Tempests|Storm's Tempest effects, removed for 8 seconds by Power Lock or Drain; unaffected by Ability Accuracy.
Thanos' Favor|Cull Obsidian gains a Buff per Persistent Charge; landing hits pauses their timers.
The Best Defense...|Invisible Woman hits harder while their Force Field is up, draining it 5% a hit.
Tippy-Toe|Squirrel Girl starts every fight with Tippy-Toe attached.
Widow's Insight|Adds Shock, anti-ability and Stun effects to Light, Medium and Heavy hits.
`;

export const termGroups: TermGroup[] = [
  { id: 'basics', title: 'Damage, stats and mechanics', terms: parse(basics) },
  { id: 'beneficial', title: 'Buffs and beneficial effects', terms: parse(buffs) },
  { id: 'detrimental', title: 'Debuffs and detrimental effects', terms: parse(debuffs) },
  { id: 'abilities', title: 'Abilities', terms: parse(abilities) },
];
