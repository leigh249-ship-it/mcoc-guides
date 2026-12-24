// What each entry in glossaryEffects.ts does, summarised from the wiki's effect and champion pages.
// Lines are name|text.
const text = `
Absolute Strength|Sentry empowers his Light and Medium Attacks, which then inflict stacking Wither Debuffs.
Absorb Mode|Solvarch spends Core Charge for indefinite Armor Up Passives, which Armor Breaks can remove.
Accelerated Mutation|While active, all of Anti-Venom's hits deal a burst of Physical Damage.
Adrenaline|A pool that builds as health is lost and can be converted back into health by the champion's attacks and abilities.
Advanced Kree Physiology|Full immunity to Poison, found on Kree champions.
Agamotto's Insight|One of Doctor Strange's blessings: more Attack Rating and bursts of Energy Damage, stronger on his Special 1.
Agitation|A Man-Thing resource that falls off over time, faster the longer it has been since it last rose.
Amp Charge|Nebula builds these by holding Block, and gets more when her immunity stops a Shock.
Analysis Charge|Sentinel gains these when the opponent repeats the same action.
Anti-Life Field|Mojo's field, activated when a Prompt is completed; it cuts Buff duration sharply.
Anti-Metal Charge|Misty Knight builds these on Light combo enders and Well-Timed Blocks. They give a chance to Purify Debuffs and power her Special 1.
Antimatter Charge|Blue Marvel gains these from non-Stun Debuffs on the opponent, Energy Damage and blocking.
Arc Overload|Once Iron Patriot drops low on health he overloads his reactor for Regeneration and extra Power Gain, then loses access to some of his Debuffs.
Arcane Font|Doctor Strange gains these when an opponent's Buff is Nullified; each raises the potency of his Energy bursts.
Armor Bong|Lowers Armor Rating and removes an Armor Up.
Armor Penetration|The share of the opponent's Armor Rating that is ignored.
Assassin's Cunning|One of Hit-Monkey's two combat modes, converted from a Monkey Scheme by Blocking or Dodging.
Astral Egg|Shathra's Light and Medium Attacks place these on the opponent; Special Attacks hatch them into Astral Wasps.
Astral Wasp|What Shathra's Astral Eggs hatch into, and the core of her damage.
Aura of Haazareth|A timed Doctor Doom aura that grants a Fury Buff while it lasts.
Aura of Incineration|While active, Mephisto gains Power passively and nearby opponents take Incinerate damage for each stack.
Aura of Iron|An Infamous Iron Man effect that needs his personal Armor Up; extra unique Buffs on the opponent shorten it.
Austere Buff|A Buff that Nullify and Stagger cannot remove or prevent.
Auto-Masher|A Howard the Duck pre-fight option that completes his MASH bonuses automatically.
Auto-Repair|Bastion gains it when Unblockable or Crush breaks his Block; it instantly regenerates most non-Special 3 damage taken.
Auto-Target|Punisher 2099 spends Battery for attacks that cannot be passively Evaded and have more Critical Rating.
BLITZ Protocol|Nimrod's offensive protocol, strong against Prowess and Regeneration.
Bad Karma|Longshot places these on the opponent when he spends Good Karma.
Big Bang|America Chavez opens an extra portal on a Special Attack's final hits for a burst of Energy Damage.
Bionic Overcharge|While active, Misty Knight's hits are always Critical.
Black Tongue|At full Persuasion Ebony Maw inflicts this for the rest of the fight: the opponent gains far less Power and Maw hits harder.
Black Uru Form|Absorbing Man form with Bleed and Shock immunity and extra Physical Resistance. It is his default at the start of a fight.
Block Regeneration|Regains health.
Bloodlust|Red Goblin keeps these between fights after winning, more from #Spider-Verse champions; they raise the health threshold for his Frenzy.
Bloodthirst|Purgatory's meter, filled by attacking, that leads into her Demonic Rampage.
Bong|A Doctor Bong Buff that lengthens his Heavy Proficiency.
Boon of the Gods|Fills Thor's (Ragnarok) Power meter over a few seconds, ignoring Ability Accuracy reduction.
Brilliant Might|Sentry empowers his Heavy Attacks, which then inflict Energy Vulnerability Debuffs.
Card|Platinumpool draws cards before each fight, each granting a random effect.
Cerebro Charge|Persistent charges Professor X gains by winning; they raise the potency of his synergies.
Channeling Charge|At enough charges against non-Tech champions, Professor X cannot be Evaded and his attacks ignore Miss.
Chemical Gas|Mysterio builds it with his second Medium Attack; his Special Attacks spend it for longer effects.
Chi Charge|A charge Shang-Chi earns on certain hits, which activates bonus effects.
Chilling Howl|Above two bars of Power, Werewolf By Night gains a short Unstoppable Passive.
Chthon's Cunning|One of Symbiote Supreme's blessings: Nullifies the opponent's Buffs and makes hits Power Steal.
Clairvoyance Charge|Black Widow (Claire Voyant) gains charges and Power whenever either champion is immune to an effect.
Concentration|Iron Fist (Immortal) has a chance to lower Armor Rating; the effects are lost if incoming attacks break it.
Cookin' Meter Charge|Venompool's meter, which fills over time and is turned into Blender Buffs.
Core Charge|A charge resource. At full, Solvarch gains a passive that reflects half of the Energy Damage taken (not against Cosmics).
Cornered|A Dragon Man Passive that applies while the opponent's back is against the wall.
Corruption|Knull's effect, inflicted by his Special Attacks. It can be paused and turns his hits into extra Bleed damage.
Cosmic Charge|Hyperion's periodically generated charges, which fuel his Cosmic abilities.
Cosmic Energy Overload|Super-Skrull enters it at his Buff limit and cannot gain more Cosmic Energy Receptors until it ends.
Cosmic Energy Receptor|Indefinite Buffs Super-Skrull creates as his charge fills.
Cosmic Flame Aura|Phoenix's aura, fuelled by Phoenix Force Charges.
Cosmic Healing|Hyperion spends Cosmic Charges to heal by dashing back and holding Block.
Cosmic Mode|A mode of The Overseer that grants Regeneration, weakened by each Bleed on him.
Cosmic Overcharge|Hyperion gains Power without converting Cosmic Charges below full Power.
Cosmic Seed|Galan can place it before a fight, spending Solar Intensity, to empower the next Cosmic champion.
Counterpunch Charge|Spent when Blocking to become briefly Unstoppable and counter-attack. Not triggered by Heavy Attacks.
Crimson Gem of Cyttorak|Juggernaut's gem. It is disabled by non-damaging Debuffs or knockdown, and he suffers Weakness while it is off.
Critical Bleed|A Bleed triggered by Critical Hits, dealing Direct Damage.
Critical Coldsnap|Energy Damage over time that also prevents Evade.
Critical Incinerate|Energy Damage over time that lowers Block Proficiency and removes Perfect Block chance.
Critical Penetration|The share of the opponent's Armor, Physical Resistance and Energy Resistance that Critical Hits ignore.
Critical Poison|Direct Damage over time with reduced Regeneration Rate.
Critical Rupture|A Rupture triggered by Critical Hits, dealing Physical Damage.
Critical Shock|A Shock triggered by Critical Hits, dealing Energy Damage.
Crowd Members|Spider-Punk gathers a crowd (up to 300) by dodging and punishing Special Attacks.
Cryogenic Charge|Misty Knight's second charge, built on Medium combo enders and balanced against Anti-Metal Charges.
Culforce Charge|The Serpent gains these when his personal Buffs end or are prevented.
Cunning Charge|Green Goblin gains these at a full bar of Power.
Curse of Lycantrophy|Activates when Werewolf By Night reaches enough Lycanthropy Charges.
Cyttorak's Ferocity|One of Sorcerer Supreme's blessings: more Attack Rating and Critical Damage Rating.
Damage Regeneration|Regains health.
Damballa|A Doctor Voodoo Buff that gives attacks a chance to Power Steal.
Dark Dimension|An America Chavez dimension that reflects part of hit damage taken back as Energy Damage.
Dark Energy|Mister Negative converts Light Energy into it when he Evades or is knocked down.
Dark Energy Charge|Dormammu gains it whenever the opponent's Power goes down.
Darkness|A Passive Knull inflicts as the opponent's combo builds, lowering Combat Power Rate.
Dazzling Dash|A readied Dash Attack Dazzler earns by building Tempo.
Death Spore|Omega Red's damage over time, which the opponent's abilities cannot affect.
Death Touch|While active, a hit that would knock out Black Widow (Claire Voyant) removes it instead and she heals with Death Immunity.
Decoy|Makes the next strike against Vulture Miss. A Well-Timed Block ignores it.
Deep Bleed|A Bleed dealing Direct Damage.
Demon Stance|A Ronin stance: Bleeds gain Ability Accuracy and can be inflicted through Block.
Demonic Rampage|Purgatory's enraged state at full Bloodthirst: more Attack Rating and stronger Special Attacks.
Destruction Charge|The Destroyer gains these when its Armor Break immunity triggers or the opponent gains, or fails to gain, a Buff.
Dialed In|A Passive that raises the potency of Trick Arrow effects.
Diamond Form|Emma Frost form with strong defensive stats.
Digi-Cloak|Makes attacks against Guillotine 2099 Miss.
Digi-Soul|Guillotine 2099's persistent charges, spent to sharpen her sword before a fight or to Self-Repair when low.
Dimensional Link|A Dormammu Buff that builds Dark Energy; the empowered version also heals from Soul Bond damage.
Dire Degeneration|Degeneration dealing Direct Damage.
Disguise Charge|A Wolverine (X-23) synergy charge: the first big hit is reduced to no damage.
Dossier|Jessica Jones's quest-long intel on classes she has fought.
Doubt Mode|Psycho-Man mode whose Special Attacks control the opponent's Power.
Dragon of the Moon|Moondragon's charges, which grant immunity to Reversed Controls and are removed when it triggers.
Dread Aura|Kindred fights more aggressively and Power Steals while it lasts.
Durability|Stacks on Red Guardian's shield that strengthen his defence.
ERADICATE Protocol|Nimrod's combination of TITAN and BLITZ, with Unblockable Special Attacks and stronger Special effects.
Eagle's Tranquilize|Chee'ilth's final-hit Debuff, which counts as a partial Tranquilize.
Ego|Passives that power up Isophyne's attacks and abilities.
Eldritch Energy|Wong builds it over time, faster against Cosmics and with spells active.
Elimination Mode|Yelena Belova's cash-in mode, built up through Heavy Attack combos and Bleeds.
Encore|Passive on an opponent after a Special Attack, making them likelier to throw the same Special again.
Encroaching Corruption|A delayed Debuff that becomes Knull's Corruption when it expires.
Encroaching Power Detonation|A delayed Passive from Ant-Man (Future) that drains Power and then detonates.
Encroaching Sleep|A delayed Passive from Mantis that turns into Sleep on expiry.
Energy Build Up|Count Nefaria gives the opponent Stored Energy each time they fill a bar of Power.
Energy Charge|Captain Marvel's persistent charges, gained by blocking Physical attacks and taking Energy Damage.
Energy Penetration|The share of the opponent's Energy Resistance that is ignored.
Energy Vulnerabongity|Lowers Energy Resistance.
Enrage|A powered-up state the champion enters under certain conditions, such as taking cowardly damage over time.
Equilibrium|Misty Knight's Buffs for keeping both of her charges equal.
Essence Steal|Omega Red removes his Death Spores to steal Health and Power.
Evolutionary Field|An area the High Evolutionary places around the opponent; it drains slower while someone is inside.
Evolved Mutation|An Anti-Venom Passive that goes with Accelerated Mutation and adds Genetic Memory.
Eviscerating Stun|A Stun from Wolverine (X-23) during which she can strike rapidly for bursts from Bleeds and Ruptures.
Face Me|Hulk (Ragnarok) becomes Enraged when hit by passive damage over time.
Failsafe Charge|A synergy charge consumed on a Special 1 or 2 to become Indestructible for that Special.
Fastball Fury|Raises Attack Rating.
Fear Mode|Psycho-Man mode tied to Special Attacks.
Fear of the Void|A Sentry Passive formed when all of his Intimidating Presence Debuffs are maxed.
Ferocity|A Lady Deathstrike Passive earned at enough Ferocity Charges, strengthening her attacks.
Ferocity Charge|Built by Lady Deathstrike when she inflicts Ruptures or is struck.
Firework Surge|A Jubilee state that adds bonus effects to hits, depending on the firework colour.
Fireworks|Jubilee's rotating Orange, Pink and Blue fireworks, set up before a fight and cycled by attacking.
Flak Jacket|Gambit's starting charge, lost after enough Attack Damage.
Flare State|Sunspot stays in it while he has Solar Charges.
Focus Charge|Karnak gains one periodically; being hit by a Special Attack costs one.
Focused|Ebony Maw's focused state, during which the opponent builds Persuasion.
Followers|Mojo's audience, raised by completing Prompts.
Frenzy|Stacks built by attacking that fall off quickly if not maintained.
Frenzy Gas|Mysterio spends Chemical Gas for a Passive with more Attack Rating and much stronger Poisons.
Front Page Headline|J. Jonah Jameson requests an action during the fight.
Fury Charge|Charges stored up and turned into Fury later.
GAMMA RAGE|Hulk's enraged state, which changes what his attacks apply.
Gambler's Draw|Joe Fixit draws card suits through attacks and blocks, each with its own benefit.
Gamma Power|An indefinite Overseer effect gained as the opponent fills bars of Power, raising Attack and Debuff potency.
Gamma Radiation|A Hulk resource, stored from damage taken or built through Debuffs, that powers his abilities.
Gauntlet Overcharge|Prowler overcharges his gauntlets until the end of the next Special Attack.
Genetic Code|Apocalypse's charges, gained from knockouts and against Mutants, which become indefinite Prowess.
Genetic Memory (Debuff)|An indefinite Debuff Anti-Venom places that returns if removed.
Genetic Potential|Symbiote Supreme gains it when a Buff or Stagger on the opponent ends.
Giant-Buster|Hulkbuster gains Attack Rating while Self-Repair is active.
Glaive Charge|Corvus Glaive's charges granting True Damage and Critical Hits while Glaive's Immunity is active.
Glass Cannons Anonymous|A synergy Buff from Spider-Man (Pavitr Prabhakar): a short burst of Armor and Critical Resistance that stays paused until you are hit.
Godslayer Strike|Gamora's powerful strike that can trigger on a Special Attack, then goes on cooldown.
Good Karma|Longshot's beneficial charges; he cannot gain them while Stunned.
Green Door|A zone in the middle of the stage that The Leader opens with Gamma Radiation.
Grizzly's Grit|Chee'ilth's Grit Passive, which also gives attacks a chance to Bleed.
Guard Stance|Ronin stance: Well-Timed Blocks can Parry even non-contact attacks, with more Perfect Block.
Guidance|A pre-fight effect from Magneto (House of X) that strengthens allies against that Defender.
Harvest|Galan consumes Planetary Mass for bursts of Direct Damage when it ends.
Hate Mode|Psycho-Man's starting mode, tied to Heavy Attacks and his best damage.
Hater|A Buff Mojo places on the opponent that feeds his Power Gain.
Hatred|Mangog's starting stacks, gained during the fight.
Heat Charge|Red Hulk gains these from losing health and converting Poison or Incinerate; each adds burst damage.
Heresy|Gorr's stacks from beating #God or #Elder champions, kept between fights.
Hex|Stacking Debuffs from The Hood's pistols that burst for Energy Damage.
High Tempo|Dazzler's boosted state: a higher Tempo cap and double Tempo gains.
Hoggoth's Wisdom|One of Doctor Strange's blessings: doubled Ability Accuracy.
Hour of the All-Father|A Serpent Passive that doubles his charge and Fury gains.
Hunt|Jabari Panther's timed hunting state.
Hunter-Spider|A Spider-Gwen Passive that adds a burst of Physical Damage to each attack.
Huntress Charge|Jabari Panther's charges, built by Purifying and when the opponent Evades or makes her Miss.
Huntress Sense|A Tigra ability: a chance for non-contact Special hits to Miss, and Power when she Ruptures or causes a Miss.
Hydration|Attuma's water stacks, which drop off one at a time as he dries out.
Ice Armor|Raises Armor Rating.
Ignition Charge|Masacre builds these with his bat attacks, gaining Block Penetration meanwhile.
Ikonn's Ingenuity|One of Sorcerer Supreme's blessings: all hits Power Steal.
Illusion|Dani Moonstar gains one as combos build; it is lost on knockdown.
Illusion Gas|Mysterio's Passive from spending Chemical Gas, tied to Power Drain.
Infection|Warlock's Passive once enough charges build, which Heal Blocks; each unique opponent Buff shortens it.
Infestation Charge|Kindred's charges that stack on the opponent over time.
Inflamed|Jack O'Lantern's stacks from damaging effects, each set powering him up.
Instability|Scarlet Witch spends it for a large Power Gain Buff.
Inverted Controls|Swaps Dodge back and Dash forward.
Investigation|Jessica Jones gains these as the opponent fills bars of Power.
Iridescence|Buffs Karolina Dean gains by standing in sunlight and spends on her abilities.
Iron Wall|Raises Hulkbuster's Self-Repair potency.
Iso Loader|Howard the Duck's armoured suit, which makes him immune to Bleed.
Kinetic Charge|Gambit builds these by holding Block to charge his weapons.
Kinetic Potential Charge|Captain America (Infinity War) stores these for more Attack and longer Stuns.
Light Energy|Mister Negative's energy, consumed to regenerate.
Limbo|Magik's Energy Damage effect; high Energy Resistance blunts it.
Lizard Regeneration|Regains health.
Loa|A Buff with no effect of its own that Doctor Voodoo's attacks leave on the opponent.
Lock On|A marker from Falcon that lowers the opponent's Defensive Ability Accuracy.
Lock-On Charge|Captain America (Sam Wilson)'s targeting charge.
Lucky|A timed Domino effect granting Critical Rating; longer with more Power.
Lycantrophy Charge|Werewolf By Night gains these from Chilling Howl and bars of Power.
Madness|Green Goblin's charges, gained when attacked, especially on Well-Timed Blocks.
Magma Form|Absorbing Man form with Incinerate, Coldsnap and Frostbite immunity and Energy Resistance.
Matrix Charge|Shuri gains these when struck or blocking; at maximum they become Armor Ups.
Meat Armor|A Deadpool synergy Buff with Armor and Block Proficiency, removed by projectiles or Bleed.
Meltdown|Yellowjacket state after overheating, where contact inflicts bursts of damage.
Mind Control|Professor X's control effect, paused during his Special Attacks unless Channeling.
Misery|Buffs with no effect of their own whose potency multiplies with each copy, used by Madelyne Pryor.
Mists of Morpheus|A Pixie spell that Evades a hit while she charges a Heavy Attack.
Mixed Emotion|Mantis's stacks, tied to inflicting Infuriate by dashing back after Light Attacks.
Momentum|A stacking resource; at two, Northstar is Unstoppable while dashing.
Monkey Scheme|Hit-Monkey builds these with Critical Hits and turns them into one of two combat modes.
Monster Mass|Mole Man gains these when Debuffed, then Purifies.
Morph Charge|Absorbing Man consumes these to Regenerate.
Mystic Web|Webs Pavitr Prabhakar places on the stage; passing through one gives the opponent a Spider-Seal.
Mystical Charge|Rintrah gains these when the opponent suffers its Neutralize.
Mystical Timer|A timer started by Rintrah's Rupture; when it ends, Mystical Charges are lost.
Nano-Armor Up|Ant-Man (Future)'s Armor Ups, indefinite up to a cap while attacking.
Nanobots Regenerator|Lady Deathstrike's Passive during an opponent's Special 1 or 2 that regenerates most of the damage.
Necrotic Energy|Thanos (Deathless) builds it by landing hits, or faster when struck as a Defender.
Negative Zone|An America Chavez dimension that reduces the opponent's Ability Power Rate.
Neural Arrow|Dani Moonstar gains one when the opponent Misses.
Neutronium|Maestro's charges, gained with Special Attacks, which also refresh his Fury.
Neyaphem Mode|Nightcrawler mode that makes Evade likelier.
Nightmare Outbreak|Kindred's Debuff at high Infestation: Degeneration that does not fall off.
Nova Charge|Nova generates these over time, more slowly the more he holds.
Nova Fists|A Super-Skrull Buff that makes all attacks Incinerate.
Nova Form|Human Torch at maximum heat, placing Nova Flame instead of Incinerate.
Nova Surge|A Nova Buff that doubles Nova Charge generation.
Nuclear Core Charge|Yellowjacket spends it on hits to cut the opponent's Attack Rating.
Null Mode|A Darkhawk mode with more Attack Rating.
Null's Shadow|One of Symbiote Supreme's blessings: caps damage taken per hit and inflicts Weakness.
Nullification Aura|An aura after Sorcerer Supreme's Special 1 that slowly Nullifies Buffs.
Observation Mode|Yelena Belova mode that builds her Combo Meter as the Defender attacks or gets hit.
Odinforce Charge|Odin gains one when either champion is knocked down.
Odinsleep|Gives Odin an indefinite Aptitude Buff at the start of a fight.
Oshtur's Refuge|One of Doctor Strange's blessings: stronger Regeneration.
Oshtur's Refusal|A Pixie spell that sharply weakens the opponent's Shock and Bleed.
Overcharge (Passive)|A Havok Passive that generates Plasma Charges over time.
Overdrive|Punisher 2099 gains Attack and the opponent gains much less Power.
Panther's Might|Black Panther's charges, stored by dashing back after a non-finishing combo.
Paralytic Poison|Direct Damage with reduced Regeneration Rate.
Payback|A Platinumpool Passive after he goes unattacked; afterwards he heals the damage taken during it.
Pentacle|An indefinite Buff Nico Minoru places on the opponent with a Heavy charge or third Light Attack.
Perfect Release|Releasing Hawkeye's (or Kate Bishop's) Special at the right moment for a bonus effect.
Persistent Subscribers|Mojo's Followers kept between fights while he keeps winning.
Persuasion|Builds on the opponent while Ebony Maw is focused, leading to Falter and Black Tongue.
Phase Charge|Vision (Deathless) turns one into a Phase Passive, making attacks Miss, on a Well-Timed Block.
Philosopher's Mix|Diablo's heal and ingredient effects, chosen before the fight and triggered by Special Attacks.
Phoenix Force Charge|Short-lived charges from Phoenix's hits that fuel her aura and heal as they expire.
Physical Penetration|The share of the opponent's Physical Resistance that is ignored.
Pilfer|Yondu's chance to take an Armor Up or cancel a Prowess, gaining Armor Up in return.
Planetary Mass|Galan builds it from Buffs and the opponent's Armor Ups, and spends it in Harvest.
Porker Popper|Direct Damage when the target activates a Special Attack, after which it is removed.
Power Charge|A Dragon Man Buff that generates Power until he is Stunned.
Power Creep Charge|Prowler gains these as the opponent's Power is drained or burned.
Power of Galactus|Air-Walker's upgraded Buff after stored Power Cosmic; his Power drops to zero when it ends.
Primal Rage|Hit-Monkey's aggressive mode, which makes some attacks Unblockable.
Primal Sense|Tigra deals a burst of Physical Damage on Rupture, larger with more damaging Debuffs.
Prompt|Mojo's audience request; either champion doing it rewards him.
Protocol Charge|Nimrod gains these from his protocols' Special Attack effects and from the opponent's Prowess or Regeneration.
Psi-Charge|While Psylocke holds one, an opponent with no Power gains none when struck.
Psionic Charge|Charges that raise Critical Damage Rating or unlock psionic abilities.
Psionic Glide|A Morbius Medium Attack variation that inflicts Bleed, even through Block.
Psionic Mode|Captain Britain's mode once he holds enough Psionic Charges.
Psionic Transcendence|A Moondragon state that some of her attacks pause.
Pure Light Form|Photon form with Unblockable hits and a brief Untouchable window.
Pure of Heart|A Longshot state that moves his Incinerate to the start of an attack.
Pym Fuel|Cassie Lang's fuel for staying shrunken.
Pym Particle|Gained by Cassie Lang through immunities and by making Specials Miss while shrunk.
RAGE|Stacks Immortal Hulk builds with Medium and Special Attacks.
Raggadorr's Resolve|One of Sorcerer Supreme's blessings: Armor and Perfect Block.
Rage Charge|Wolverine (Weapon X) builds these until he goes Berserk.
Reality Warp|Sentry's persistent charges, gained by winning fights and lost on defeat.
Reflect Charge|Black Panther (Civil War) builds these while his Reflective Matrix is active.
Reflection Gas|Mysterio stores damage taken, then reflects part of it and heals.
Release Mode|Solvarch spends an Armor Up for an Energize Passive.
Relentless|Lady Deathstrike Passive: stronger Ferocity, and Ruptures through Block.
Reloading|Elsa Bloodstone's reload stacks, which raise her Power Rate.
Repulsor|Ironheart's Debuffs, gaining potency through her abilities.
Resilience Charge|Angela converts one into Regeneration when damaged.
Resolve|Indefinite Debuffs with no effect of their own. Patriot gains them as his combo climbs, along with Critical Damage Rating.
Reverberation|Killmonger's armor returns damage when he is struck or blocks, based on stored Power.
Righteous Wrath|A Daredevil (Hell's Kitchen) Passive that lets basic attacks inflict instant Bleeds.
Rite of the Phoenix|A charge spent when Phoenix would be knocked out, granting Immortality and Regeneration.
Rock Field|Terrax's field that damages the opponent and drains Power.
Rock Shield Charge|Korg's shield charges, lost when struck, which help him Purify Debuffs.
Rock Stack|Thing's stacks; at high counts they add effects to his Specials.
Runes of Cyttorak|Sorcerer Supreme's rune that Armor Breaks.
Runes of Ikonn|Sorcerer Supreme's rune that Slows.
Runes of Raggadorr|Sorcerer Supreme's rune that regenerates her, including damage from blocked hits.
Sapped Charge|Captain America (Sam Wilson) stacks these with Ruptures; at the cap they become a Power Drain.
Scorpion-Sense|A temporary chance to Evade, gained after the opponent Evades or finishes a Special.
Scrap Metal|Rocket Raccoon collects it from Critical Hits and Armor Breaks to power his weapons.
Self-Repair Charge|Nebula's stored charges for Self-Repair.
Set's Fangs|One of Symbiote Supreme's blessings: Fury and Armor Breaks.
Severe Debuff|A Debuff that Purify and Cleanse cannot remove.
Shadow Magic|Gorr's three Buff types that let his second Medium Attack inflict different damaging Debuffs.
Shapeshift|Hulkling's Buffs, converted from Shapeshift Charges by his actions.
Shapeshift Charge|Built while Hulkling is not attacking or being struck, then turned into Shapeshift Buffs.
Shbleed|Deadpool (X-Force)'s Direct Damage type that no champion is immune to.
Shield Mode|A Darkhawk mode with a chance to Auto-Block and Parry.
Shrapnel Bleed|Magneto's upgraded Bleed that also deals Physical Damage when it ends.
SMASH|A chance on Hulk (Ragnarok)'s attacks to trigger a smash effect.
Slap Charge|Deadpool (X-Force) builds these and spends them on big slaps with Special 1 or Heavy Attacks.
Solar Charge|Sunspot generates these instead of being Incinerated.
Solar Energy|Stacks that build up over time, such as on Viv Vision.
Soul Bond|Dormammu's link on the opponent that charges up and detonates for Direct Damage.
Soul Charge|Gained as champions lose health or Bleed.
Soul Link|Morningstar's link to captured souls; she starts with at least one.
Soul Neutralize|Lowers Buff Ability Accuracy.
Soul Wisp|Pixie gains these by casting spells; they enhance Specials 2 and 3.
Sovereignty|Adam Warlock's counter, refreshed and paused in his Stasis Pod and during Specials 1 and 2.
Spider-Camo|Makes attacks against Miles Morales Miss.
Spider-Nonsense|Spider-Ham's meter, rising while the opponent holds Power.
Spider-Seal|Indefinite Buffs with no effect of their own that Pavitr Prabhakar benefits from.
Spider-Sense Charge|Charges that power spider champions' defences and damage.
Spirits of the Dead|Hela uses them to make her Fury Buffs indefinite.
Spot|Stacks Spot gains from his portal Blocks, which add Rupture damage.
Stable Release|Blue Marvel's powered state at maximum Antimatter Charges, which drain while it lasts.
Stark AI|Spider-Man (Stark Enhanced)'s suit AI, which raises Evade; Cosmic hits or Heavy Attacks reboot it.
Stasis Pod|Adam Warlock is locked in place, unable to attack or be interrupted.
Stealth Mode|A Darkhawk mode with a higher Power Rate.
Steady|Attacks cannot Glance.
Steady Release|A Bishop Passive after a Special that Incinerates a nearby opponent.
Strength|Tied to Hercules's Feats of Strength.
Superior Buff|Superior Iron Man's unique Buffs; holding several raises his Auto-Block.
Superior Rage|Maestro gains Fury Passives and Energy Penetration.
Swashbuckling Mode|Nightcrawler mode granting full Prowess for a time.
Symbioid Mutation|A renewing Passive on Symbioids that grants random indefinite Symbiosis Passives.
Sync-Shield|Peni Parker's shield, spending Spider-Sense charges to Purify Stuns and Auto-Block.
TITAN Protocol|Nimrod's defensive protocol with strong Armor Ups and Cowardice on opponents who fire Specials.
Tactical Charge|Nick Fury builds these through the fight to unlock abilities.
Tanaraq's Rage|Sasquatch's Rage stacks, which reduce incoming damage and can trigger Wrath of Tanaraq.
Techno-Mechanical Infection|An indefinite Debuff from Bastion after enough virus charges.
Telepath Form|Emma Frost form focused on Prowess from Critical Hits.
Telepathic Charge|Stryfe's charges, which cannot be gained while Power Locked, Burned or Drained.
Tempo|Dazzler's performance meter.
Temporary Champion|Marks a champion that was only playable for a limited time.
Terminal Velocity|A Quicksilver state that Stuns and boosts Whiplash.
Thumbs Down|A crowd verdict on Hulk (Ragnarok) that adds Attack.
Thumbs Up|A crowd verdict on Hulk (Ragnarok) that regenerates him.
Thunder God's Wrath|A Thor (Ragnarok) Passive that adds Attack and lets contact inflict Shock.
Torment Charge|Scorpion builds these with Heavy charges to boost his Sting Debuffs.
Toxic Armor|Raises Armor Rating.
Toxic Aura|Abomination (Immortal) consumes his own Poisons to keep this aura running.
Toxic Pustule|A Buff Man-Thing makes out of an opponent's Nullified Buffs.
Transmutation|Sersi's indefinite Buffs that shorten Bleed, Shock, Incinerate and Heal Block.
Trap-Spider|A Spider-Gwen Passive with Critical Damage and a chance to Enervate.
Trick Arrow|Kate Bishop's arrow effects on Specials 1 and 2.
Tricky|A Green Goblin synergy Passive that raises Bag of Tricks accuracy after a failed trick.
Unlucky|A Domino Passive that lowers Critical Rating.
Unshackled|Guillotine's enhanced attack option, paid for with Souls.
Unstable|Sandman's state with Unstoppable, much more Attack and Root.
Unstoppabong|Attacks cannot be interrupted, except by Stun.
Utopian Parallel|An America Chavez dimension that adds damage on hit.
Vanir Charge|Heimdall builds these by hitting and being hit; at full they become a Buff.
Vengeance|Black Cat places it on whoever knocks her out and hits harder against them; Deathless champions build it as charges.
Vial of Might|A Diablo ingredient that makes his Specials inflict Poison.
Vibranium Armor|Raises Armor Rating.
Vibro-Shock Charge|Shocker gains these when Light or Medium Attacks land on either champion.
Weapon Overcharge|A Nebula state that helps her build Amp Charges.
Web Cartridge|Spider-Man (Stealth Suit)'s pre-fight cartridges, which counter defensive abilities.
Webbing|Stacking Passive from web shooters that feeds further Debuffs.
Wraith Stance|A Ronin stance whose attacks lower Defensive Ability Accuracy.
Wrath of Tanaraq|Sasquatch's burst state triggered from high Rage.
`;

const special: Record<string, string> = {
  'Ability Accuracy Modification Immunity': 'Ability Accuracy cannot be modified by effects.',
  'Critical Damage Resistance': 'Takes less damage from Critical Hits.',
  'Physical Resistance Charge': 'A Mantis synergy charge: the first hit turns it into a short Physical Resistance Buff.',
  'Regeneration Rate Modification Immunity': 'Regeneration Rate cannot be changed by effects.',
  'True Damage Resistance': 'Takes less True Damage.',
};

const descriptions: Record<string, string> = Object.fromEntries(
  text.trim().split('\n').map((line) => line.split('|')),
);

export function describe(name: string): string | undefined {
  if (special[name]) return special[name];
  if (descriptions[name]) return descriptions[name];
  const immunity = name.match(/^(.+) Immunity$/);
  if (immunity) return `Cannot be affected by ${immunity[1]}.`;
  const resistance = name.match(/^(.+) Resistance$/);
  if (resistance) return `Partly resists ${resistance[1]}, by an amount that depends on the champion.`;
  return undefined;
}
