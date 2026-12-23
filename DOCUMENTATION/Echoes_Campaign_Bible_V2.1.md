# Echoes of the Deep — The Hollow Crown
## Campaign Bible V2.1 | 19 December 2026
**Design baseline:** all thirteen campaign decisions approved by the player. Numeric encounter, equipment and ability specifications below are recommended initial balance targets, not playtested or yet implemented. Existing approved rules remain in effect except the explicit changes here. Preserve V1.0, V2.0, the r61.0 test build and the existing saved campaign separately.

## 1. Approved campaign decisions
1. Balanced but challenging; one fixed difficulty, no adaptive enemy scaling.
2. Early quests 20–25 minutes; late quests 45–60 minutes, including exploration and cinematics.
3. Legendary equipment primarily unique quest rewards and secret discoveries.
4. Hero-specific unlockable abilities, without requiring an XP grind.
5. Separate ring and amulet slots (one of each).
6. Later bosses have multiple combat phases.
7. Five Crown fragments are protected story objects, used only for the finale; no combat stat benefits.
8. Reuse ordinary enemy models with meaningful weapon/armour variations.
9. Merchant stock gated by progression and rare discoveries.
10. Agreed resurrection and equipment recovery rules: recover fallen heroes' physical possessions from their death square; unrecovered possessions lost on successful escape, shared gold, story objects and learned progression persist; all four heroes return at full HP with missing starter items replaced. Failure/restart restores quest-entry snapshot.

11. All eight hero-specific abilities and their unlock points (after Q3 and Q7) approved exactly as listed in Section 4.
12. Add a distinct helmet slot only; no separate gauntlet or boot slots. Six equipment slots in total.
13. Soulcall is the approved exception to no in-quest revival: once per quest, revive one fallen hero with half maximum HP.

## 2. Campaign sequence
The original approved story is unchanged: Aldric's obsession with immortality after Elowen's death bound Ashenreach's souls to the Hollow Crown. Four guardians shattered it into five fragments; Malachar helped imprison Aldric. Q10 reveals the fragments break his prison's soul anchors rather than restore the Crown. Destroy five anchors in Q12, defeat Aldric, conclude with Malachar's epilogue.

| Q | Chapter / location | Boss | Main objective | Full-clear gold | Time target |
|---|---|---|---|---:|---|
| 1 | The Silent Watch / Dreadfall Keep | Murgath the Merciless | Blackfell's Journal; see existing build | 250 | 20–25m |
| 2 | Prisoners of the Deep / The Iron Warrens | Grond the Lockkeeper | Rescue prisoners, Keys of Captivity, Ledger of the Lost | 300 | 20–25m |
| 3 | The Restless Dead / Tombs of the Unresting | Malrik the Restless | The Deathshard | 350 | 25–30m |
| 4 | The Forbidden Knowledge / Vault of Forbidden Knowledge | The Arcane Sentinel | Grimoire of Thaddeus and three Arcane Seals | 400 | 30–35m |
| 5 | The Broken Forge / Emberheart Foundry | The Damned Forgemaster | The Unbroken Shard; Emberheart Hammer | 475 | 30–40m |
| 6 | Beneath the Black Water / Blackwater Cisterns | The Blackwater Wraith | Blackwater Keys, drain passage, Shard of Sorrow | 550 | 35–40m |
| 7 | The Warlord's Stronghold / Skullreach | Throgar Blacktusk | Destroy Spoils of War, Scroll of Conquest | 625 | 35–45m |
| 8 | The Fallen Sanctuary / Sanctuary of the First Light | The Saint of Ashes | Purify four shrines, Four Sacred Relics, Shard of Faith | 700 | 40–45m |
| 9 | Where the Earth Breaks / Shattered Depths | The Firstborn of Stone | Gatekeeper's Keystone, Shard of Eternity | 800 | 40–50m |
| 10 | The Kingdom Below / Court of Fallen Kings | Lord Valdran | Royal seals Blood, Honour and Dominion | 900 | 45–50m |
| 11 | The Last Seal / Obsidian Gate | Mordrath the Soulbinder | Stop Obsidian Triad rituals, Obsidian Key | 1,000 | 45–55m |
| 12 | The Hollow King / Heart of Oblivion | Aldric the Hollow | Break Five Soul Anchors, defeat Aldric, escape | 1,500 | 50–60m |

Total guaranteed completion awards = 7,850 gold (corrected from the earlier chat arithmetic of 8,850), not including chest proceeds or sales. Award once and only after successful escape. No repeat farming. Final gold is spendable on post-campaign Guild visits, not needed to win Q12. Quest 2 in r61 is a placeholder playtest map with Warden Varkesh/Warden's Ledger; restore the canonical names and implement the rescue objective before production acceptance. Do not discard playtest saves or modify the existing build during planning.

## 3. Rules and equipment schema
- Combat dice: 3 skulls, 2 hero shields, 1 enemy shield. Attack uses skulls; each side uses its own shields when defending. Hits minus blocks, minimum zero; hero critical 10% on positive damage, +1 damage. No enemy critical. Attack/defence dice cap 8, including temporary modifiers in this design. Positive damage effects are evaluated only after defence, unless explicitly described otherwise.
- Base hero HP B/D/E/W = 8/7/6/4. +1 maximum HP to each on completion of Q4 and Q8; fully heal on next quest entry. Base attack 3/2/2/1; armour base defence 2 (1 without armour). Gear weapon attack bonus adds to melee base; Wizard spells use their own dice plus explicit casting bonus, not base melee attack. Preserve actual Q1 playtested loadouts, including equipped starter shields; reconcile historical pre-shield rule before production. No bow/spear mechanics.
- One primary action/turn, movement 2D6 on orthogonal squares; using an attack or other primary action after moving ends remaining movement. No extra primary actions from skill unlocks. Automatic passive effects cost no additional action. Rolls are recorded in history, and all effects belong to a deterministic save state. No extra damage on a zero-damage attack.
- Equipped slots: weapon, shield (unless 2-handed), armour/robes, helmet, ring, amulet. One of each. Change armour/helmet/ring/amulet in safe areas only. A legacy save gains an empty helmet slot without altering other equipment. Weapon/shield swap is primary in combat; in Guild free. Backpack 12/16/20/24 with stacks to 3. Any hero may carry, compatibility enforced for equip/use. Convert legacy accessory to correct ring/amulet slot by item kind, without duplicating or deleting items. Preserve separate protected shared key/quest inventory. No durability.
- Windstriders and Gauntlets of Fury remain alternative armour-slot equipment granting ordinary base armour defence and their special effect; no dedicated boots or gauntlet slot. Helmets are independent equipment, with modest bonuses and hero-specific model fitting. Other gauntlets/boots remain cosmetic armour variants. Existing visual models require fit testing.
- Gear change transactions atomic, including capacity checks for shield displaced by a two-handed weapon. Model preview and thumbnail must use same real mesh identity and neutral lighting. Weapon/grip profile class-specific, and armour visuals require fit/collision tests. Missing/unlicensed assets block item activation; no fake generic preview for a sold item.
- Story items, keys, fragments not sellable, discardable, capacity-limited or permanently lost. Unique legendary wears can be recovered if dropped; proposed safeguard: unrecovered unique non-story equipment is forfeited under the approved death rules (never mandatory to win); display warning on escape. Ring of Fortune is a unique item, not infinite stock.

## 4. Hero-specific abilities (approved)
No XP, no random level-up. First skill earned on Q3 completion, second on Q7 completion; all four heroes earn permanent unlocks even if fallen during successful quests. Each limited skill refreshes on quest entry and cannot be triggered during a cinematic or after turn completion. Effects use existing animation families where practical.

| Hero | After Q3 | After Q7 |
|---|---|---|
| Barbarian | **Berserker Strike**: once/quest, declare before normal melee attack, +2 attack dice | **Unyielding**: once/quest automatic, reduce first incoming hit of 2+ damage by 2 (min 0) |
| Dwarf | **Stoneguard**: once/quest as primary action, +2 defence dice until next DM phase ends | **Hammerfall**: once/quest, on declared normal melee attack ignore one successful enemy shield; if damage remains, enemy cannot move in next DM phase (may attack adjacent) |
| Elf | **Fleetfoot**: once/quest, after rolling movement and before moving, +3 squares | **Precision Strike**: once/quest, declare before normal melee attack; if damage positive add 1 damage, separate from normal critical |
| Wizard | **Arcane Focus**: once/quest, declare before offensive spell; +1 attack die on that spell (uses normal spell charge) | **Spell Recall**: once/quest as primary action, restore 1 spent charge of Frostbind, Lifeweave or Ward of Light; never Soulcall or late powerful spells |

Preserve Dwarf's 100% and Wizard's 75% trap disarm rules and learned unlock spell; no mandatory puzzle requires one specific survivor. Skill activation UI via hero portrait/abilities panel with clear remaining uses. Move and combat animations remain the existing approved system.

## 5. Enemy roster and initial tuning
Ordinary encounters have fixed stats and placements per quest. Suggested stats (HP / attack dice / defence dice / move squares); Q1 gameplay approved, use actual r61 values rather than rebalance it blindly. Typical goblin 1/2/1/4 and orc 2/2/2/3; verify exact current runtime values. Later tiers add behaviour, not only HP. Avoid every enemy being a damage sponge.

| Archetype | First | HP/A/D/M | Behaviour |
|---|---|---|---|
| Goblin skirmisher | Q1 | 1/2/1/4 | Existing |
| Orc guard | Q1 | 2/2/2/3 | Existing |
| Orc jailer | Q2 | 3/3/2/3 | Reinforced guard; no extra turn |
| Skeleton warrior | Q3 | 2/2/2/3 | Existing model; undead |
| Ghoul | Q3 | 3/2/1/4 | Quick undead; closest target |
| Cultist | Q4 | 2/2/1/3 | Range 3 magical attack, clear LOS |
| Sentinel fragment | Q4 | 4/3/3/2 | Animated armour; reuse boss variant |
| Forge guard | Q5 | 4/3/3/3 | Orc with heavier kit |
| Lesser Wraith | Q6 | 3/3/1/4 | Spectral; cannot walk through undiscovered geometry |
| Orc veteran | Q7 | 4/4/3/3 | Elite melee |
| Ash acolyte | Q8 | 3/3/2/3 | Cultist variant |
| Stone guardian | Q9 | 5/3/4/2 | Slow, tough |
| Revenant | Q10 | 4/4/3/3 | Armoured undead |
| Royal guard | Q10 | 5/4/4/3 | Revenant/knight variant |
| Soulbound knight | Q11–12 | 5/5/3/3 | Elite undead |
| Soulbound caster | Q11–12 | 4/4/2/3 | Cultist variant, range 3 |

Alert individually Q1–6; room-wide alert Q7–12. All alerted enemies must be defeated before escape. No enemies open doors. Limit simultaneous enemies and retain traversal lanes; validate action economy with party at realistic equipment tiers.

### Bosses (one turn per DM round; phase thresholds trigger once)
Stats proposed, Q1 retained after verification. HP/A/D/M. One main special per early boss; Q7 onward multiple phases. Telegraph abilities before effect and provide universal counterplay. Never resurrect dead bosses through a phase transition.
| Q | Boss | HP/A/D/M | Mechanic / phases |
|---|---|---|---|
| 1 | Murgath | existing (8 HP last approved) | Existing attack/cinematics |
| 2 | Grond | 9/3/2/3 | Guard Stance: first DM turn after reaching half HP, +1 defence until next DM phase; no extra attack |
| 3 | Malrik | 10/3/3/3 | Calls two skeletons at half HP, only if two free legal spaces; each enters next DM roster |
| 4 | Sentinel | 11/4/3/2 | Highlight Arcane Seals; +1 defence while any remain; destroy seals with any hero |
| 5 | Forgemaster | 13/4/3/3 | Hammer shockwave replaces ordinary attack every third DM turn; pre-warn adjacent ring, dodge before resolves |
| 6 | Blackwater Wraith | 12/4/2/4 | Draining pool telegraph: damage 1 at next DM turn if still on marked tiles; replaces attack |
| 7 | Throgar | 15/4/3/3 | At half HP swaps to two-handed axe, +1 attack/-1 defence; no bonus turn |
| 8 | Saint of Ashes | 15/4/3/3 | Shields linked to shrines; after last shrine purifies, defence drops one and melee phase begins |
| 9 | Firstborn | 17/4/4/2 | At half HP armour cracks (-1 defence); warns a 2-square shockwave replacing next attack |
| 10 | Valdran | 18/5/4/3 | At half HP discards shield, attack +1/defence -1; chooses marked nearest hero |
| 11 | Mordrath | 17/5/3/3 | Ritual shields until all three interrupted; below half HP summons up to two cultists once, then ranged phase |
| 12 | Aldric | 22/5/4/3 | Invulnerable while anchors hold; each of five fragments breaks matching anchor through normal interaction; once all broken fight begins. At half HP +1 attack/-1 defence; telegraphed soul-wave replaces attack every third turn. No unavoidable instant-kill. |

Boss encounters must remain winnable with two surviving heroes and attainable non-legendary gear, given skillful play; test and tune. Phase telegraphs don't expire while paused or in menus; save phase state. No infinite spawns. Secret mini-bosses use existing goblin, skeleton, orc, knight, caster and sentinel rigs; Nameless Horror optional additional model.

### Asset procurement
Nine bespoke bosses: Malrik (armoured undead king), Arcane Sentinel (enchanted armour), Forgemaster (corrupted smith), Blackwater Wraith (ghostly humanoid), Saint (corrupted priest), Firstborn (stone golem), Valdran (royal dark knight), Mordrath (sorcerer), Aldric (undead crowned king). Three ordinary models: ghoul, cultist, revenant. Grond/Throgar reuse Orc variants. 12 recommended new rigs, optional 13th Nameless Horror. Start with Q3–4 assets, then others as needed. Use humanoid rigs, mobile optimisation, compatible clips, actual source licences; no guarantee all sourced models are riggable.

## 6. Economy and rarity
Shared gold. After Q1 open Q2-tier stock; 'Qn' in tables means available before entering Qn or first discovered within Qn as indicated. Ordinary shop access requires at least one completed quest. Common unlimited, uncommon 1–2 copies per cycle, rare/epic usually 1, one-time story/unique gear tracked globally. Stock refresh after a newly completed quest only; no refresh by reopening or restarting. Ordinary gear may unlock early from a rare find, but cap merchant tier: common/uncommon Q2, rare Q4, epic Q6/7; explicit exceptions for spells, not early legendary stock. Specialist resale 50% rounded down, buyback at sale price until next quest entry. Unique legendary acquisition primarily secret/quest, not ordinary sale. Rare candidate items with unavailable model or licence remain withheld. No shops inside every dungeon; secret merchant Q2+ in specific handcrafted hidden rooms, serves only their own inventory; transactions share campaign save and discovered stock.
- Silas: supplies, basic weapons, health potion 25g, occasional utility.
- Hadrik: weapons, shields, armour.
- Nysera: staffs, spells, potions, magic.
- Gilded Stranger: rare epic accessories/gear, periodically one rare opportunity, not all legendary gear.
- Nameless: secret only, guarded by key/hidden panel; unusual sidegrades, clues, once-only items; avoid quest-critical sales.
- Final r61 5,000 gold and normal-stock bypass are testing only. Remove bypass/grant for production and offer explicit fresh production campaign; never silently take test gold from existing save.
- Quest clear budget is independent of treasure. Gold-bearing optional caches roughly 25–75 early, 50–125 middle, 75–175 late, tune against chosen gear. Every quest has at least one non-random useful reward/upgrade opportunity. Random loot never replaces required story objects. No purchase required to finish campaign.

## 7. Catalogue and special items
Numeric bonuses/prices in the following tables are provisional balance targets; preserve early tested values where practical. Rarity C/U/R/E/L = common/uncommon/rare/epic/legendary. A = added melee dice (unless staff explicitly casting), D = added defence dice. Base armour defence 2 not counted in D. Shop price is buy cost; '-' means not sold in regular shops, not a claim of zero worth. Every active item needs asset ID, compatible grips and thumbnail verification. Weapon handedness/class permissions supersede any legacy catalogue metadata conflicts.

### Existing weapon and shield catalogue (including variants)
| ID / item | Tier | A | D | Compatibility | Acquisition / price | Special |
|---|---|---:|---:|---|---|---|
| `starterBarb` Iron Short Sword | C | 0 | 0 | B/D/E; 1H | Starter / — | None |
| `starterSword` Iron Short Sword | C | 0 | 0 | B/D/E; 1H | Starter / — | None |
| `starterShield` Militia Shield | C | 0 | 1 | B/D/E, free offhand | Starter / — | None |
| `starterStaff` Apprentice Staff | C | 0 | 0 | W | Starter / — | None |
| `sword` Blackfell’s Sword | R | 2 | 0 | B/D/E; 1H | Q1 captain’s chest / — | Blackfell’s blade; no extra special |
| `shield` Ancient Roundshield | U | 0 | 1 | B/D/E, free offhand | Q2 reinforced shield cache / — | None |
| `ironSword` Froststeel | R | 2 | 0 | B/D/E; 1H | Shop Q4 / 240g | None |
| `verdantEdge` Verdant Edge | R | 2 | 0 | B/D/E; 1H | Shop Q4 / 240g | None |
| `steelBroadsword` Runeforged Broadsword | R | 2 | 0 | B/D/E; 1H | Shop Q5 / 230g | None |
| `copperShield` Copper Shield | U | 0 | 1 | B/D/E, free offhand | Shop Q2 / 85g | None |
| `vikingShield` Northland Roundshield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `nightreaver` Nightreaver | U | 1 | 0 | B/D/E; 1H | Shop Q2 / 125g | None |
| `dragonfire` Dragonfire | E | 3 | 0 | B/D/E; 1H | Shop Q7 / 400g | None |
| `steelSword` Azurebrand | E | 3 | 0 | B/D/E; 1H | Shop Q6 / 330g | None |
| `exileSword` Exile Sword | U | 1 | 0 | B/D/E; 1H | Shop Q2 / 95g | None |
| `brotherhoodShield` Brotherhood’s Shield | L | 0 | 2 | B/D/E, free offhand | Q8 purification bonus / — | 25% chance to absorb 1 damage for adjacent ally, once per round; cannot recursively trigger |
| `vikingShield2` Raider’s Roundshield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `twoIronLongsword` Iron Longsword | C | 1 | 0 | B/D/E; 2H | Shop Q2 / 100g | None |
| `twoEarthsplitter` Earthsplitter | L | 4 | 1 | B/D; 2H | Q5 Lost Anvil / — | 25% chance to stagger after dealing damage; no movement next DM phase |
| `twoGravecleaver` Gravecleaver | L | 4 | 1 | B/D/E; 2H | Q3 Unmarked Tomb / — | +1 damage against undead after a damaging hit |
| `twoDwarfWarriorBattleAxe` Flintbeard Battle Axe | U | 2 | 0 | B/D/E; 2H | Shop Q3 / 150g | None |
| `twoEnochsHammer` Enoch’s Hammer | U | 2 | 0 | B/D; 2H | Shop Q3 / 110g | None |
| `twoOathbreaker` Oathbreaker | L | 4 | 1 | B/D; 2H | Q7 war room secret / — | Ignore one successful enemy defence die |
| `twoStoneboundHammer` Stonebound Hammer | U | 2 | 0 | B/D; 2H | Shop Q4 / 170g | None |
| `twoSilverbane` Silverbane | L | 4 | 1 | B/D/E; 2H | Q8 hidden shrine / — | Critical chance 25% instead of 10% |
| `twoHighlandClaymore` Highland Claymore | U | 2 | 0 | B/D/E; 2H | Shop Q3 / 110g | None |
| `twoStormcleaver` Stormcleaver | E | 4 | 0 | B/D/E; 2H | Shop Q7 / 390g | None |
| `twoKingsbane` Kingsbane | L | 4 | 1 | B/D/E; 2H | Q10 royal treasury / — | +2 damage on a damaging hit against Aldric |
| `batch26FantasyShield1` Runeward Shield | R | 0 | 2 | B/D/E, free offhand | Shop Q4 / 210g | None |
| `batch26ShieldofAshenreach` Shield of Ashenreach | L | 0 | 2 | B/D/E, free offhand | Q9 Explorer’s Grave / — | 15% chance to block all incoming damage |
| `batch26LowPolyAssassinSword` Silent Edge | U | 1 | 0 | B/D/E; 1H | Shop Q3 / 110g | None |
| `batch26Emberblade` Emberblade | E | 3 | 0 | B/D/E; 1H | Shop Q7 / 350g | None |
| `batch26MedievalShield1` Medieval Roundshield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `batch26MedievalShield2` Medieval Guard Shield | U | 0 | 1 | B/D/E, free offhand | Shop Q2 / 90g | None |
| `batch26MedievalShield3` Medieval Knight Shield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `batch26MedievalShield` Militia Guard Shield | C | 0 | 1 | B/D/E, free offhand | Shop Q2 / 55g | None |
| `batch26SentaiSword` Crimson Edge | R | 2 | 0 | B/D/E; 1H | Shop Q4 / 240g | None |
| `batch26Shield3DModel` Ironbound Shield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `batch26Tideblade` Tideblade | E | 3 | 0 | B/D/E; 1H | Shop Q7 / 400g | None |
| `batch26VikingsShield2017OldVersion` Northwatch Shield | U | 0 | 1 | B/D/E, free offhand | Shop Q3 / 110g | None |
| `batch26WeaponSacredTreasureLostvayne` Hollowfang | E | 3 | 0 | B/D/E; 1H | Shop Q7 / 400g | None |
| `batch27ironAxe` Iron Axe | U | 1 | 0 | B/D/E; 1H | Shop Q2 / 90g | None |
| `batch27woodAxe` Woodcutter’s Axe | U | 1 | 0 | B/D/E; 1H | Shop Q3 / 110g | None |
| `batch27warriorAxe` Warrior Axe | U | 1 | 0 | B/D/E; 1H | Shop Q3 / 110g | None |
| `batch27ironMace` Iron Mace | U | 1 | 0 | B/D; 1H | Shop Q3 / 110g | None |
| `batch27bhuj` Hookfang | C | 0 | 0 | All; 1H | Shop Q2 / 35g | None |
| `batch27kama` Crescent Fang | C | 0 | 0 | All; 1H | Shop Q2 / 40g | None |
| `batch27twinpoint` Twinpoint | C | 0 | 0 | All; 1H | Shop Q2 / 50g | None |
| `batch27quickfang` Quickfang | C | 0 | 0 | All; 1H | Shop Q2 / 50g | None |
| `batch27broadfang` Broadfang | C | 0 | 0 | All; 1H | Shop Q2 / 50g | None |

Excluded: Iron Spear and Gilded Spear (no bows/spears in V1); kept as unused asset references. Proposed adjustments: legendary two-handed weapons +4 instead of legacy +5, rare Runeward Shield +2 defence. Otherwise existing ordinary base bonuses retained pending playtest. Existing model IDs stay stable. Some dagger models are cosmetic alternatives, not mandatory drops. Shop prices not yet in runtime are proposals.

### Staffs, armour, helmets, ring and amulet definitions (staged)
| Item | Slot / rarity | Stats or effect | Acquisition / price | Model candidate |
|---|---|---|---|---|
| Basic Armour / Basic Robes | Armour C | +0D, base defence 2 | Starter | Existing hero |
| Frostcrystal Staff | Weapon U, Wizard | Frostbind +1 attack die (not other spells) | Nysera Q3 / 140g | staff-magical.glb |
| Ancient Runestaff | Weapon R, Wizard | +1 attack die to offensive spells; no heal increase | Nysera Q4 / 280g | staff-ancient.glb |
| Carved Wooden Staff | Weapon C, Wizard | +0 spell dice; starter sidegrade cosmetic | Nysera Q2 / 40g | staff-swahili.glb |
| Soulweaver | Weapon L, Wizard | +1 spell die and +1 damage when offensive spell deals positive damage, once per turn | Q11 Thirteenth Seal | staff-ceremonial.glb candidate |
| Reinforced Armour | Armour U B/D/E | +1D | Hadrik Q2 / 110g | Existing preview candidate; new model fit required |
| Guard Sallet | Helmet U B/D/E | +1D | Hadrik Q2 / 95g | helmet-sallet.glb |
| Nordic War Helm | Helmet U B/D | +1D | Hadrik Q3 / 125g | helmet-nordic.glb |
| Azure Helm | Helmet R B/D/E | +1D and once/quest automatically reduce incoming spell damage by 1 | Gilded Q4 / 260g | helmet-persian-blue.glb |
| Knight's Visor | Helmet E B/D | +1D and once/quest automatically reduce a damaging melee hit by 1 | Hadrik Q7 / 420g | helmet-klapvisor.glb |
| Forgemaster's Plate | Armour L B/D | +2D | Q5 forge reward | armour-body-plate.glb |
| Shadowweave | Armour L B/D/E | +1D and 20% chance to evade damaging attack | Q7 Exile's Fortune | Light armour model outstanding |
| Malachar's Mantle | Robes E W | +1D; +1 use of each learned limited spell except Soulcall and Wrath of the Ancients | Q10 Malachar reveal reward | Dedicated robe model outstanding |
| Ring of Fortune | Ring L All | +25g per gold-bearing cache collected by living wearer | Q1 Blackfell's Final Secret | Existing dedicated ring preview |
| Ring of the Undying | Ring L All | Once/quest survive otherwise fatal damage at 1 HP; no effect after death | Q6 Sunken Treasury | ring-celestial-moon.glb |
| Moss Agate Ring | Ring U All | +1 to health potion healing used on wearer, cap max HP | Nysera Q3 / 95g | ring-moss-agate.glb |
| Ring of Seven Colours | Ring E All | Once/quest reduce incoming spell damage by 2 | Gilded Q7 / 410g | ring-seven-gems.glb |
| Sunward Ring | Ring R All | +1 damage against undead after damaging melee attack, once per turn | Gilded Q4 / 250g | ring-celestial-sun.glb |
| Silver Diamond Ring | Ring U All | +1 defence die against melee on first incoming attack each DM phase | Gilded Q2 / 150g | ring-diamond.glb |
| Amethyst Signet | Ring E All | +1 offensive spell die for Wizard; other heroes +1 to max HP | Gilded Q7 / 460g | ring-stylised.glb |
| Heart of the Mountain | Amulet L All | +2 max HP; equipping does not heal; removal clamps current HP | Q9 gatekeeper reward | amulet-in-gall.glb candidate |
| Elowen's Promise | Amulet L All | Primary action, once/quest heal self 3 HP (not a revive) | Q10 Elowen's Sanctuary | New necklace model outstanding |
| Raven's Eye | Amulet R All | Once per quest reroll a failed optional secret search (cannot manufacture a secret or bypass required key) | Q4 Alchemist's Folly | amulet-ancient-eye.glb |
| Arcane Talisman | Amulet R All | Once/quest ignore 1 spell damage automatically, then consumed charge | Nysera Q5 / 220g | amulet-pentagram.glb |
| Windstriders | Armour alternative E All | Base armour defence, 25% chance of +2 movement on roll | Q9 Explorer's Grave | Boots model outstanding |
| Gauntlets of Fury | Armour alternative E B/D/E | Base armour defence, +1 melee damage after positive hit, once per turn | Q7 stronghold secret | gauntlet-forged.glb or gauntlets-knight.glb |
| Health potion | Consumable C All | Heal 3HP; max three per stack | Silas/Nysera Q2 / 25g | Existing |
| Golden Ornate Key / story keys | Shared quest inventory | Opens specific keyed lock, cannot sell | Quest objectives | Existing ornate key model |

Fittings/rights: all staged assets need individual approval, especially photogrammetry armour and scanned objects/gauntlets. Reference-only crystal staff and two amulet reference files do not enter game. Helmet stats, merchant prices, compatibility and unlock timing above are proposed initial balancing, subject to fit, licence and device tests. Helmets add at most one persistent defence die; total defence dice still capped at eight. Physical helmets are initially B/D/E-compatible as listed; the Wizard may use a future compatible hood in the same slot, but starts without one. No helmet is mandatory for progression. No duplicate model assignment for visually distinct active rings. Shield of Ashenreach's full-block check occurs before fatal-blow prevention; armour evade before mitigation; no double triggering of an already blocked hit. Heart of the Mountain modifies max HP, not healing. All healing capped.

### Spells (learn once, Wizard only)
| Spell | Learn / price | Uses per quest | Range | Exact provisional effect |
|---|---|---:|---:|---|
| Runeblast | Starter | Unlimited | 3 | 1 attack die |
| Frostbind | Starter | 2 | 2 | 2 dice, positive damage prevents target movement next DM phase, adjacent attack still allowed |
| Lifeweave | Starter | 2 | 3 | Heal living self/ally 3, capped |
| Ward of Light | Nysera Q2 / 120g | 2 | Self | +1 defence until next DM phase ends |
| Infernal Breath | Nysera Q3 / 150g | 2 | 3 | 3 attack dice on one target |
| Truthseeker | Q4 Grimoire bonus | 1 | Current room | Reveal one existing optional secret or trap; no secrets invented, lock still required; no charge if no valid target |
| Purging Flame | Nysera Q4 / 200g | 2 | 3 | 2 dice, +1 die vs undead |
| Stormweave | Nysera Q5 / 200g | 2 | 3 | 3 dice primary, 1 die against up to two adjacent-to-primary discovered enemies with LOS; one action, no friendly damage |
| Shadowstep | Nysera Q6 / 300g | 2 | 3 | Relocate to empty discovered tile reachable by legal path of up to 3 steps; no walls/locked doors/traps bypassed |
| Fortune's Whisper | Gilded Q7 / 350g | 1 | Self/ally within 3 | Reroll up to two failed attack dice on target's next attack before end of next DM phase, one time |
| Soulcall | Q8 shrine reward | 1 | 2 | Approved exception to no in-quest revival: restore one fallen hero within range to half their maximum HP, rounded up (minimum 1), on a legal empty death tile. Use current max HP without unrecovered equipment modifiers. Gear remains dropped until recovered; revived hero has no action until next round. Cannot self-revive or revive an escaped hero. |
| Wrath of the Ancients | Nysera Q9 / 500g or guaranteed Q11 ritual bonus if not owned | 1 | 3 | 5 attack dice against one, 2 against up to two adjacent discovered enemies, cap modifiers |
| Unlock (utility, extra to twelve) | Q2 key-cache clue / Nysera 100g | 2 | Adjacent | 100% unlock ordinary locked chest/door only, never mandatory story lock; unlock + open one primary |

All casting one primary; no charge consumed for invalid target. Casting range and LOS follow approved existing rule (Euclidean range, conservative corner checks, allies pass for offensive spells, enemies block, walls/solid objects/closed doors block). No extra free attacks. Distinct timed buffs stack within cap; identical buff refreshes not stacks. Spell visuals are staged and mechanics of new spells need implementation and regression testing. Soulcall is approved but not implemented; only one charge per quest, never replenished by Mantle, Spell Recall, shopping, revival or saving/reloading. Invalid casts spend no charge. Charges of limited skills/spells recharge only on successful quest progression or immutable quest-entry restart; no recharging by shopping.

## 8. Secrets, story variants and relics
Do not reveal undiscovered story objectives in player-facing inventory. All secret rewards and unique drops once per campaign; no mandatory quest object hidden behind random search. Mandatory escape conditions: objectives done, all alerted enemies defeated, hidden exit discovered/unlocked and all survivors reach it; deliberate confirmation offers warning for unrecovered gear and optional opportunities. Return Guild and save atomically, play closing cinematic; proceed to next quest once ready.
- Q1 Blackfell's Final Secret: existing fireplace mechanism, Ring of Fortune, wages and note.
- Q2 Forgotten Prisoner: secret cell, leads to rising dead. First secret merchant option if key/panel accessible, not mandatory.
- Q3 Unmarked Tomb: Gravecleaver; Deathshard in mandatory objective.
- Q4 Alchemist's Folly: behind bookcase; Raven's Eye and records.
- Q5 Lost Anvil: Earthsplitter; Forgemaster's Plate as quest bonus.
- Q6 Sunken Treasury: Ring of Undying, hidden merchant opportunity.
- Q7 Exile's Fortune: Shadowweave; Gauntlets optional stronghold secret.
- Q8 Saint's Confession: order's history, Silverbane as optional shrine reward.
- Q9 Explorer's Grave: Shield of Ashenreach and optional Windstriders; optional separate caches if both same location.
- Q10 Elowen's Sanctuary: Elowen's Promise; King-related lore. Kingsbane in royal treasury.
- Q11 Thirteenth Seal: Soulweaver, forbidden artefact chamber.
- Q12 Last Remnant of Aldric: final memories; no impact on required victory.
Cross-quest secrets as V1: Merchant's Secret, Guardian's Legacy, Echoes of the Ancients, Queen's Last Wish, Black Door, Echo Beneath. Guardian Legacy: four collectable guardian relics (proposed Q3/Q5/Q6/Q8), separate from five fragments and four shrine objects. Use relic chalice, polyhedral, ceremonial cross and reliquary models only after confirming appropriate design, licences and unique preview. Guardians' reward proposed one unique item/choice not necessary for victory; exact four identities and reward to be named. The Queen's Last Wish: optional belongings unlock extra pre-finale cinematic, distinct from necklace. Black Door optional late keyed encounter, no replay of completed quest needed. Echo Beneath optional Nameless Horror. Existing gate models for boss doors, pending hinge/animation and collision verification.

## 9. Build sequence and acceptance
1. Validate r61 test transition: Q1 completion/cinematic -> Guild 5,000g one-time -> buy/sell/equip previews, compatibility, capacity/stock -> Q2 entry; test restart/snapshot, death recovery and return. Test build only.
2. Build separate production schema migration: separate ring/amulet, helmet slot, ability uses and Soulcall charge, globally tracked unique rewards, quest snapshots and stable save/resume; unit test purchase, swap, loss/recovery, restart and migration. Remove grant/bypass only in production. Correct Quest 2 canon and rescue mechanics.
3. Source and optimise Q3/Q4 enemy rigs and map environmental artwork; complete all new model/thumbnail mapping and permission checks. Do not release a shop item without correct preview. Verify model at every intended pose and use class-specific grip.
4. Introduce abilities, spells, story objects and unique equipment in chapter order; validate rules and attack/audio timings on actual iPhone. Add distinct boss phases with legible telegraphs.
5. Build maps in acts; doors/puzzles/secret merchants, narration aligned to approved script and voice cues, art/lighting/cinematic camera. Preload quest-specific geometry, sound, shaders and narration; cull unseen rooms, target 60fps, accept stable >=30 after device testing. Do not preload all 12 quests at once.
6. Playtest full campaign with normal gold and no cheats: four players/heroes survive, two survivors escape, death/recovery with capacity, Soulcall at half HP, helmet equip/unequip and loss/recovery, low-gold path, no legendary path, restart/no duplication, gameplay saves, narrator T-pose prevention, no scroll/clipping in interface, all item previews and load failure recovery.
7. Balance actual completion times and gold, publish final comprehensive rulebook and separate player manual. Final production deployment only after acceptance. Archive each build separately.

## 10. Final design approvals and implementation
- Hero special abilities and unlock dates (Section 4) approved.
- Helmets only added; existing armour alternatives retained for named boots/gauntlets, no additional slots.
- Soulcall approved once per quest at half maximum HP. Round odd maxima upward as implementation convention.
- No remaining player approval is required for these thirteen decisions. Numerical balance, assets, visuals, fit and device testing remain outstanding.
- Unique legendary equipment follows the already approved physical-item recovery rule; essential story items always protected. Warn before escape about any unrecovered unique gear.

All other precise values are initial design balance assumptions, adjust from real testing. No game code, assets, saves, or GitHub repository modified in producing this document.

## Source references
Original approved Campaign Bible V1.0 (13 Dec 2026); MASTER_RULES(2).md including later all-dice correction; r60 campaign equipment audit and catalogue; r61 test rule addendum and shop source; optimised ring/staff/amulet/relic/armour/gateway manifests. The original bible survives as a separate historical document. V2.1 is a separate revision superseding V2.0 only in the three final approvals and associated implementation details. Recommended numerical values remain pending testing.
