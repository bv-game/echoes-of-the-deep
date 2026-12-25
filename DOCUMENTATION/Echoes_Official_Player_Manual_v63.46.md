# r.46 controlling revision

Spears and bows are excluded from V1.0 entirely; earlier references are historical and superseded. Wizard starter spells remain Runeblast, Frostbind and Lifeweave. Later spells require campaign acquisition; developer testing can enable implemented spells. Ward of Light provisional self +1 defence until end of enemy phase. Unlock ordinary locked chest, two uses, learned only.

# Player manual — current integration test
0.8.0.2o.3. This is a living draft, not final release instructions.

## Start and turns
Play in landscape. Barbarian starts; select an unused living hero before committing. Tap DICE once to roll movement. Use arrows to turn/walk or Board view to select a reachable square; movement animates in first person. Pan/pinch board and use Centre board or Room names. End turn when finished; next eligible hero selected automatically. After all living heroes finish, enemies take their turns automatically. Watch History for individual enemy numbers and results.

## Combat
Approach an enemy orthogonally for melee. Wizard can attack from up to three squares with clear sight. Tap Attack, cycle eligible targets with arrows, confirm or cancel. Dice and result notice precede cinematic. Attacking after rolling ends remaining movement; attack before rolling to move afterwards. Blocked/missed attacks show defensive reactions. Fallen heroes cannot act.

## Spellbook
Tap Spells as Wizard. Runeblast unlimited, range 3; Frostbind two uses, range 2, freezes movement if damage lands; Lifeweave two uses, range 3, restores up to 3 HP to self or injured living ally. Select target and confirm. Unowned spells hidden; spent spells unavailable. Healing cannot revive. Permanent acquisition and quest recharge are intended campaign rules, not persistent in this test.

## Exploration
Search in a room after clearing discovered enemies. Interact with keys, journal, supplies and unlocked doors when nearby. Discover the concealed fireplace passage and hidden escape hatch. Recover journal and defeat discovered enemies and Murgath before escaping. Current test ends with summary. Full traps, inventory, guild and campaign saves not available here.

## Controls and settings
Portraits show life and turn completion. History records actions and dice. Board/first-person toggle changes view. Settings offer lighting/quality and targeting focus options. Avoid reset unless willing to lose test progress; current integration reloads rather than restoring a campaign save. No save during animations. If all heroes fall, restart the quest.


### 0.8.0.2o.4 — Diagonal spell targeting
Characters in squares touched only at a diagonal corner do not block spells. Characters in traversed squares still block. Both flanking terrain squares must be open and explored at exact corner crossings; walls, closed doors and solid obstacles remain blocking. Applies to offensive and healing spells. Range and action rules unchanged. Device verification pending.


### 0.8.0.2o.6 — Turn camera
End Turn transitions via discovered board view to the next living eligible hero in first person, or to the existing enemy camera at the DM phase. Controls locked during handover. Return via board after DM. Device validation pending.


0.8.0.2o.6: Turn handover camera legs use 1.75 seconds each, retaining existing easing. Combat and enemy cinematic timings unchanged.


## 0.8.0.2o.7 — Discovery gate
Enemy activation requires both a discovered location and living hero line of sight. Undiscovered enemies remain hidden and excluded from the DM roster; DM camera candidate positions must be discovered. Movement remains restricted to discovered tiles. Device verification pending.


### 0.8.0.2o.8 — Entrance preview
From the final connecting passage square adjacent to an undiscovered room, the active living hero can see living enemies in that room in first person if the entrance is walkable and line of sight is clear. Earlier passage squares, board view, camera transitions and Dungeon Master phase do not show preview enemies. Preview does not mark enemies found, discover rooms, permit targeting or activate enemy turns. Entering the room retains normal discovery rules.


### 0.8.0.2o.9 — Entrance visibility continuity
Preview visibility is evaluated during movement using the physical hero position, retained across the entrance while line of sight remains clear, and promoted immediately on discovery when eligible. Preview alone never activates enemies or permits targeting.


## 0.8.0.2p — Search foundation
Search requires a living eligible hero inside a discovered room with no living enemies. It consumes the primary action, including on an empty search; remaining rolled movement is forfeited. The registry randomly selects at most one available discovery per category per room per player round; the round ledger is shared across heroes. Existing fireplace passage and escape hatch are registered and show themed discovery notifications. Passage opening retains its existing cinematic. Trap and treasure entries, multi-discovery presentation queue, trap activation/disarming and persistent campaign saving remain pending. No new treasure or trap placements introduced.


### 0.8.0.2p.1
Target text below HUD; full-width button texture with fixed corner marks. Enemy introductions transition over 1.75 seconds between existing camera poses, with elevated fallback for obstructed routes. Enemy identity and attack origin diagnostics added; intermittent duplicate visual attack remains under investigation. Device verification pending. No trap changes.


### 0.8.0.2p.2 — Combat reaction timing
Goblin attacks against the Barbarian trigger the defender reaction 0.4 seconds earlier than the previous generic melee impact timing (clamped to zero). Applies to hit, block and fatal reactions; other pairings unchanged. Device validation pending.


### 0.8.0.2p.3 — Pressure plate prototype
Entrance test tile (6,16). Search reveals one trap per room per round; Dwarf/Wizard adjacent Search becomes Disarm trap, even with enemies present. Costs primary action; Dwarf 100%, Wizard 75%; failure triggers plate and damages caster. Crossing an armed plate interrupts movement, deals 1 HP, and ends turn; remains armed. Disarmed plate is safe, with brief downward glance. Prototype uses camera focus and result notice, not final native character disarm/caught animations or linked mechanism. Enemy trap interaction and persistent save not implemented. Final release must hide debug statistics and enemy IDs.


### 0.8.0.2p.5 — temporary Entrance mechanisms
Safe plate (6,16) opens test exit gate (5,15); lever at (7,16) toggles it. Hidden spike trap (6,17) and trapped plate (7,17) use existing one-point damage, forced end turn and disarm rules. Search reveals one trap per round. Temporary geometry and damage feedback; separate dart projectile animation pending. Remove test fixtures before campaign release.


### 0.8.0.2p.5 — mechanism interactions
Lever requires exactly one orthogonally adjacent square and consumes the primary action (once per hero turn). Safe pressure plate remains automatic and free. If multiple reachable lever/disarm options exist, a choice menu is presented. Trap damage and disarmed safety unchanged. Device validation pending.


### 0.8.0.2p.6
Entrance visual test: hinged gate, eased lever and door, plate depression and camera focus, spike/dart effects, provisional purple disarm particles and synthesized mechanical sounds. No intended rule changes. Native disarm and recoil animations remain pending.


### 0.8.0.2p.7
Entrance cinematic test: native Wizard Runeblast casting and floor-target particles, victim hit/death clip selection, Dwarf interaction clip when available (procedural inspection fallback), validated combat camera candidate. Existing disarmed-trap glance and gameplay rules retained. Door swing clearance and configurable hinge direction required for quest authoring. Device validation pending.


### 0.8.0.2q
Barracks fireplace discovery holds the camera through the opening before displaying the discovery popup; the revealed threshold is marked explored, not the room beyond. Holding Cells hatch has a short floor-level reveal. Search discoveries are presented sequentially. Door audio deferred to audio stage: commercially usable opening/closing, hinges, stone, portcullis and lock variations, positional and synchronized. Device testing pending.


### 0.8.0.2q.1
Restore original Goblin 1 HP and Orc 2 HP; boss unchanged pending confirmation. Temporarily remove two Barracks enemies for fireplace testing. Player history filters technical entries and opens at newest event; internal diagnostics retained in hudDiagnostics. Spells label and player-facing message. DM guards use model identity; repeated visual attack root cause remains unconfirmed.


### 0.8.0.2q.3 — Door discovery
Opening a room door reveals the destination room and all living occupants during the opening animation; they are eligible for the next Dungeon Master phase. Recoil occurs only for living occupants, after the door opens. Hidden traps, secrets and adjacent rooms are not revealed by this operation. The boss and service doors use this rule; the temporary Entrance gate opens onto a corridor and is unchanged. Secret passage discovery and render-only doorway preview remain unchanged. Device testing pending.


### 0.8.0.2q.4
Murgath HP 8. Board labels and controls hidden during DM cinematics. Wizard zero-damage defence uses short casting clips and a provisional purple ward, without spell or action cost. Device visual validation pending.


## 0.8.0.2r — treasure test instructions
Launch in landscape. Wait for assets. Use Test > Visit [chest] to place the current hero beside a fixture. Use Test > Clear enemies in current room if necessary. Chests > Open plays the lid animation; Collect takes the displayed reward, Next reward cycles uncollected items, Close leaves remaining loot. Revisit adjacent opened chest to collect later. Inventory shows party gold, active hero slots, test equipment, potions and adjacent eligible transfer buttons. Use potion to heal up to 3 HP; equip in a cleared room; discard requires confirmation. Test equipment does not change combat yet. Use Search in cursed chest room to discover trap, then Dwarf/Wizard Chests > Disarm. Refresh action via Test after search if needed. Bat chest starts locked; test key initially owned. Test panel also resets treasure state, adds gold, heals living heroes and clears active backpack. These are temporary developer shortcuts, not release gameplay. Treasure state persists separately on this device; normal dungeon progress is not saved by this feature. Reset treasure state for a fresh run. Test on iPhone and report model orientation, animation, UI, item collection, class restrictions and reload behaviour. No final release claims.


## 0.8.0.2r.1 test correction
Inventory uses the existing top-right inventory icon. Chest interaction uses Interact when adjacent. Settings > Treasure testing opens the scrollable developer selector. Test visits may swap an occupying ally to the previous hero tile; this is not a campaign rule. Chest front is oriented to the approaching hero for the opening cinematic. Approved animation values are unchanged. Browser and device validation pending.


### 0.8.0.2r.2 test update
Wooden and ornate chest scale 75%; wooden opening travel 85% of approved angle for clearance; ornate yaw +80° provisional. Bat animation unchanged. Reward panel displays remaining loot tiles with animated selection, catalogue names and compatibility. Gold and Shadowfang use exported thumbnails; other items use temporary symbols pending thumbnail exports. Existing clear-room rule remains. Test values are not final balance.


### 0.8.0.2r.3
Quest reset clears treasure test state; ordinary reload retains it. Standard chest uses the opening segment of its native clip and holds the open pose. Ornate yaw correction is 180 degrees. Cursed chest retains trap rules; developer-only adjacent disarm shortcut isolates animation testing. Visual validation pending.


## 0.8.0.2r.5 test update
Chest interaction menu explains known traps, locks, enemies, exhausted actions and empty chests; hidden traps remain hidden until discovered or triggered. Test Shadowfang replaces base melee attack with 3 dice; Ancient Roundshield and Malachar’s Mantle add 1 defence die each. Wizard spell dice unchanged. Weapon changes in combat consume a primary action; other equipment changes require a clear room (conservative test restriction). Full catalogue activation, character mesh swaps, accessory effects and remaining thumbnails are pending. Ring of Fortune has no active bonus yet. Equipment-reference.json is metadata only. No chest model or animation changes.


## 0.8.0.2r.6 — Combat faces and trapped chest choices
Combat dice have two skull, two hero shield and two enemy shield faces. Existing weighted success probabilities remain unchanged; displayed success faces match the attacking or defending side. Discovered trapped chests offer Open anyway and, for eligible Dwarf/Wizard, Disarm when action is available. Opening an armed trap costs one HP, ends the turn and leaves the chest closed and trapped under the existing rule. Undiscovered traps remain hidden. Live verification pending.


## 0.8.0.2r.7 inventory grid
Approved r.6 combat and chest rules retained. Select equipped or backpack tiles to inspect, compare and manage items. Capacity starts at 12 and persists at 16/20/24 after developer test upgrades; campaign acquisition pending. Existing class and action restrictions retained. Two exported thumbnails reused; remaining items use temporary symbols. Accessory effects and visual weapon swapping pending.


### r.8 inventory
All capacity slots fit the landscape grid. Starting equipment is represented in inventory; original equipped combat totals preserved. Confirm use, equip, unequip, transfer and discard. Potion counts always visible; depleted indicator uses an otherwise empty display slot without consuming capacity. Visual model swapping remains pending.


### 0.8.0.2r.9 — Party health in inventory
All four heroes show current/max HP, a colour-coded meter, missing HP or full health, and fallen status. The active hero is highlighted. Inventory refresh after potion use updates the display. Health display is informational; Lifeweave targeting and potion rules remain unchanged. Landscape fit requires device testing.


### 0.8.0.2r.10 — visual equipment pilot
Shadowfang and Ancient Roundshield use on-demand GLB visuals attached to existing hand grips; starter visuals restored when swapped back. Existing one-handed animation family retained. New asset-specific orientation and scale provisional until device testing. Wizard native staff/book unchanged. Missing asset falls back to existing procedural visual. Full catalogue thumbnails and other weapon families pending.


### 0.8.0.2r.11
Inventory actions may execute while their own modal is open; other gameplay locks and combat action costs remain. Selected items use an isolated rotating 3D preview when an exact linked model is available (Shadowfang, Ancient Roundshield, potion). Other previews and remaining class-specific grip alignment are pending.


### r.12
Nearby chest/lever selector is compact and labelled Nearby interactions. Lever HUD label is Interact. Shield diffuse texture converted to core glTF base colour material; preview lighting increased. No gameplay rule changes. Visual verification pending.


### r.13 equipment test batch
Developer treasure testing grants Iron Sword, Verdant Edge, Steel Broadsword, Coper Shield, Viking Shield (1). Existing class restrictions and one-handed sword/shield animation sets apply. New grip alignment and statistics provisional; no campaign loot changes. Thumbnail placeholders pending.


## r.14 inventory presentation
In-game confirmation dialogs replace browser confirmations for inventory actions and triple reset. Item previews auto-center, orient long weapons upright, and use bounding-sphere camera framing with independent zoom frequency 40% of rotation frequency. No equipment statistics or grip changes. Device visual validation pending.


### 0.8.0.2r.15
Inventory preview rotation 8 seconds, zoom cycle 12 seconds. Equipment holder visibility explicitly restored and replacement model meshes kept visible; existing grip transforms unchanged. Visual regression requires device verification.


### 0.8.0.2r.16 — equipment attachment diagnostics
Equipment refresh is requested immediately after inventory changes and independently of hero visibility. Basic equipment remains visible until a replacement mesh is attached. Developer Treasure testing includes an Equipment attachment report showing requested IDs, attachment status and mesh counts. No grip, combat or inventory rule changes. Device verification pending.


### r.17 — Inventory confirmation transaction
The inventory action guard remains active until the asynchronous confirmation and transaction finish. Duplicate inventory actions are rejected while pending. Cancellation leaves equipment unchanged. Existing turn, combat, compatibility and capacity restrictions remain. Device verification pending.


### r.18 — Verdant Edge grip correction
Rotate Verdant Edge end-over-end before measuring bounds and aligning the handle to the existing class grip. Other equipment, inventory transactions and rules unchanged. Visual verification pending.


### r.19 — Replacement shield alignment
Preserve each hero’s original shield grip and wrist rotation. Replacement shields must sit in front of the hand without clipping. Test implementation: rear bound clearance 0.045 world units, plus 0.025 for Dwarf; existing Elf grip offset retained. Individual rear handle alignment and animation clearance require visual approval. Starter shields and swords unchanged.


### r.20 weapon alignment
Replacement weapons must be aligned by handle and blade direction, not longest axis alone. Steel Broadsword corrected end-over-end; Iron Sword geometry checked (handle at low Y), Verdant Edge and Shadowfang retain approved orientation. Visual checks on all compatible heroes remain required. Future catalogue items require individual grip validation.


### r.21 Character illumination
Actor and equipped gear materials receive a 1.20 linear outgoing-light multiplier before tone mapping; dungeon and inventory preview materials unchanged. Existing grips and equipment rules unchanged. Visual approval pending. No additional equipment models in this lighting-only patch.


### r.22 equipment test batch
Nightreaver, Dragonfire, Steel Sword, Exile Sword, Brotherhood’s Shield and Viking Shield added to developer test items. Existing rules unchanged; new stats and geometry-derived grip positions provisional until device testing. Remaining models and thumbnails deferred.


## r.23 — Armour and equipment presentation
Armour upgrades are purchased only at merchants or the Guild Hall, apply defence dice to the individual hero, and persist until lost under the agreed death/equipment-loss rules. No armour mesh attachment. Existing test armour is retained in saved inventories; new ornate chest loot excludes armour. Merchant purchasing and loss integration remain pending. Dwarf replacement swords use his original bone grip and a provisional size factor 1.4/1.95 about the handle anchor. Inventory preview uses 8-second yaw, gentle pitch and roll cycles of 19 and 27 seconds, and a 12-second zoom cycle. Preview and thumbnail sizing adjusted; device validation pending.


### r.24 — Dwarf Exile Sword
Dwarf-only Exile Sword grip correction: align diagonal source axis and anchor at handle centre (22% of length). Existing Dwarf scale and all other equipment unchanged. Visual approval pending.


### r.25 two-handed equipment pilot
Eleven two-handed models added as developer test items. Equipping a two-handed weapon stows the shield if capacity permits; shield equip blocked until two-handed weapon removed. Dwarf retains independent right-hand grip and scale. Preview near distance reduced 20% (approximately 25% magnification), same 12-second cycle. Geometry-inferred grips, attack values and two-handed animation compatibility provisional pending device testing. Hammer access Barbarian/Dwarf only.


### r.26 equipment expansion
13 additional sword/shield test items: Fantasy Shield (1), Shield of Ashenreach, Low Poly Assassin Sword, Emberblade, Medieval Shield (1), Medieval Shield (2), Medieval Shield (3), Medieval Shield, Sentai Sword, Shield 3D Model, Tideblade, Vikings Shield 2017 Old Version, Weapon - Sacred Treasure - Lostvayne. Existing class restrictions, independent Dwarf grip offsets, preview timings and armour purchase rules retained. Geometry-inferred orientation, materials, grip and provisional stats require device validation. All new model files below 25 MB.


## r.27 melee test batch
Eleven new models in developer treasure testing. Provisional stats and geometry-derived grips; existing one-handed sword animation fallback for axes, mace, daggers and spears pending category-specific validation. Wizard dagger compatibility remains pending native rig support; test restricted to other heroes. Mace restricted to Barbarian/Dwarf. Existing Dwarf scaling and preview settings retained.


## r.28 equipment refinement
Inventory dots: Barbarian gold, Dwarf blue, Elf green, Wizard purple; reflect current implemented compatibility checks. Wizard dagger support remains pending. Visible numeric filename suffixes removed. Dwarf Stonebound Hammer reduced a further 28%; other Dwarf two-handed weapons reduced 10%, Elf two-handed weapons scaled by height ratio. Grip and scale changes require visual approval. Fantasy Shield asset reissued; preview errors logged. Individual palm/secondary-hand audit remains outstanding.


## r.29 correction
Fresh treasure state assigns all starter equipment; malformed equipment arrays repaired without filling intentionally empty saved slots. Wizard inventory opens existing spellbook with learned spells and remaining uses. Future staffs, scrolls and spell acquisition remain pending. Rarity borders distinct from compatibility dots. Hollowfang replaces raw Lostvayne display name. Warrior Axe grip fraction 0.34 and Fantasy Shield upright correction are provisional visual tests, not universal grip approval.


### r.30 equipment corrections
Shield equipment is left-hand only; preserve approved Dwarf Stonebound Hammer scale. Inventory test entries use story names. Spell previews are temporary animated effects; unavailable item assets use clearly labelled temporary geometry. Starter reset assigns all three melee heroes a shield. Legacy empty Dwarf loadout repair is limited to starter sword and empty backpack; intentional empty legacy loadout may need manual correction. Visual verification pending.


### r.31 — Wizard inventory and equipment refinement
Learned spells appear in dedicated selectable inventory tiles, separate from backpack capacity, with remaining uses and exhausted state. Selecting a tile inspects its temporary magical preview; casting remains through the gameplay Spells control. Barbarian Stonebound Hammer scale reduced 34%; Dwarf hammer unchanged. Kama dagger length and grip fraction adjusted provisionally; visual validation pending.


### r.32 equipment visuals
Inventory slots request actual model-rendered stills, cached per session. Shield assets reissued under safe filenames. Earthsplitter reduced for Barbarian and Dwarf; Stonebound unchanged. Visual verification pending.


### r.33 asset review
Runeblast, Frostbind and Lifeweave use new model previews and generated inventory stills. Future spell models staged only; no spell mechanics changed. Loading shows actual dungeon-job percentage, not total startup percentage. New equipment and environment models await grip, placement and licence approval.


## r.34 inventory statistics
Inventory opening queues unique carried/equipped party items and learned spells, prioritising visible tiles. Successful stills cached for session; failed loads retry on subsequent opening. Items without model mappings retain icons. Item details show handedness and attack/defence values. Party cards show actual attack and defence dice; Wizard attack range reflects available offensive spells. Weapon defence bonuses apply to combat; provisional +1 defence for Oathbreaker, Silverbane, Kingsbane, Earthsplitter and Gravecleaver. Other existing values retained. Comparisons include displaced shield. No campaign balance sign-off.


### r.35 startup and inventory
Fixed Set iteration in inventory attack display and thumbnail queue. Startup splash uses existing artwork, 32 rotating phrases at four-second intervals and stage-weighted progress (not byte-exact). Four additional spell models are preview-only; proposed stats are not combat rules.

## r.36 changes
Attack and defence now use base statistics plus equipment bonuses, capped at eight permanent dice. Armour provides two base defence dice; without it one. Unarmed attack is one die. Wizard keeps his basic staff and spellbook; spells appear first in his inventory. A damaging hero attack has a 10% chance of one extra critical damage. Fresh test inventory starts without shields. Existing test saves are preserved. Other campaign rules remain in development.


## r.37 correction
Use Interact to choose a nearby mechanism. Inspecting a safe pressure plate is free; step onto it to activate it. Pulling a lever uses a primary action. Tap the backpack heading to expand or collapse it.


## r.38 corrections
Starter equipment uses basic non-magical runtime geometry and generated 3D inventory previews. Armour/robe and staff previews are representative, not extracted from the hero mesh. No starting shields; equipped shields remain visible. Lever interaction includes its own square and adjacent entrance squares. Entrance pressure-plate gate uses two opposing inward-opening leaves. Imported enchanted gateways have no native animations; their mesh separation and hinge profiles require validation before campaign placement. Live device validation pending.


## r.39 — Starter equipment visual consistency
Starter swords, axe and shield use existing textured catalogue assets (ironSword, steelSword, batch27ironAxe, vikingShield2 respectively). Inventory thumbnails and inspection use the same files as live attachments. No procedural starter previews. Native Wizard staff and character armour/robes lack verified standalone assets and show an explicit unavailable preview until resolved. Live grip and asset availability require testing. No changes to starting statistics or shield policy.


## r.40 — Starter equipment and catalogue correction (supersedes earlier starter rules)
Fresh Barbarian, Dwarf and Elf start with Iron Short Sword, Militia Roundshield and Basic Armour. Shield adds one defence die. Wizard retains protected staff and robes. Existing upgrades are not replaced. Future quest entry fallback for missing equipment is required but not yet implemented. Existing active non-pristine inventories are preserved except legacy Dwarf starter axe conversion. Catalogue display names and rarity overrides are applied centrally; weapon bonuses are provisional rarity-based values with a listed two-handed premium. Starter sword uses the existing historical longsword asset scaled for one-handed use, not a verified original lab sword. Starter shield uses existing medieval shield asset. Native armour/robes/staff standalone previews remain unresolved. Live grips, asset availability and complete campaign economy require testing.


## r.41 — Inventory presentation
Landscape only; portrait overlay blocks touch. Equipment previews use neutral lighting and fixed framing. Basic armour/robes use a cloned hero model, with no armour upgrade appearance changes. Developer shortcuts and unlearned spell previews require `?dev=1`; normal HUD hides performance counter. Militia Shield replaces Militia Roundshield. Live visual and overflow validation pending.


## r.42 — Inventory thumbnails and shield orientation
Static thumbnails use transparent backgrounds, diagonal framing for elongated items and independent key/fill/rim lighting. Inspection previews are unchanged. Pointed starter and medieval shield model rotations are corrected independently of hand grip offsets. Other shield shapes retain existing profiles. Live validation of each shield and thumbnail remains outstanding; lighting is selected by geometry category, not individually hand-tuned.


## r.43 visual corrections
Pointed shield static preview uses native upright orientation, independently of live grip. Apprentice Staff preview isolates weapon-bone weighted geometry from the native Wizard rig. Frostbind uses the previously unused cyan animated ring for inventory presentation; combat retains existing ice-blue particles pending visual integration. Device verification pending.


## r.44
82 shuffled loading phrases, four-second interval, no artificial delay. Approved artwork reference: aged gold, dark medieval fantasy, warm torchlight and purple magic. Spear targeting permits two orthogonal squares with clear line of sight. Friendly heroes do not block spells. Exact combat success probabilities used. Bow animation and catalogue integration, spear animation reach, and live testing outstanding.


## r.45 — release weapon scope (supersedes earlier weapon rules)
- Barbarian alone may equip spears in the release; standard upward thrust and critical slash approved in native Mixamo lab. Range 1–2 orthogonal squares, clear path, no throw or preliminary advance. Other heroes may carry and transfer spears.
- Bows deferred; no active acquisition or equipping. Retain assets for future development.
- Integration checkpoint: spear equipping/attacking temporarily gated until native clips can be bound to the original textured game rig. Do not treat the spear feature as implemented. Approved lab assets archived alongside this patch, not loaded by the game.


## r.52 — Permanent basic armour (superseding earlier unarmoured rules)
Basic Armour and Basic Robes are permanent default protection, not transferable, discardable or backpack items. Equipping an upgrade does not stow the default; unequipping an upgrade returns it to the backpack and restores the default. Base defence is always two dice, plus applicable equipment and temporary bonuses under existing caps. Existing empty armour slots are restored and legacy default armour backpack copies removed on load. Character skins remain unchanged. Future merchant and death/recovery systems must preserve this rule. Device validation pending.


## r.53 — Combat dice (supersedes earlier weighted probabilities)
Uniform six-sided combat dice: three skulls (attack for either side), two ivory HERO shields (hero defence only), one gold ENEMY shield (enemy defence only). Each sampled face is displayed using the existing pre-simulated physics animation; no independent success roll. Damage = max(0, hits minus blocks). Hero-only 10% critical chance after positive damage, +1 damage. Goblins roll two attack dice. History records individual faces, successes and damage. Visual device testing pending.


---

# Dated gameplay amendments (historical; newer rules supersede older entries)

# 62.3 gameplay rules and manual addendum
- Solid shelving occupies its board square and cannot be entered or traversed. Movement uses existing grid pathfinding; heroes may walk around on adjacent clear tiles.
- Quest 2 search in Prisoners' passage reveals the hidden hatch and tells the player about any prisoners still held at the north-east barred cell. Subsequent searches continue to identify the rescue objective while unresolved. Having found the escape hatch does not free prisoners or bypass keys and boss defeat requirements.
- Guild arrivals preload all merchant assets. A genuine missing file remains reported and may be retried; a player may enter the Guild Hall while loading is incomplete. Shop selection retries missing merchant model. No incomplete asset is treated as loaded.
- Quest 2 completion saves automatically and awards +300 once; Guild shows saved completion. Next chapter is unavailable until built. No new permanent gameplay or balance decisions.


# 62.4 gameplay rules and manual addendum
Frostbind (Wizard starter spell): range 2, two attack dice, two uses per quest. Positive damage to a surviving enemy makes that target miss its next Dungeon Master turn completely: no movement, attack or new special action. No freeze when damage is zero or the target is defeated. The status is consumed on the skipped turn; other enemies are unaffected. Previously applied buffs are not dispelled. This explicitly supersedes the movement-only rule in the campaign Bible V2.1.
The cast result and skipped enemy turn appear in combat history. The enemy actor label displays Frostbound — misses turn.
Confirmed by player: Quest 2 completed and Guild Hall reopened with gold. Existing save preserved. Quest 3 is the next chapter to integrate, not yet unlocked in 62.4.


# Quest 3 — The Restless Dead
- Location: Tombs of the Unresting. Quest 3 begins from the Guild following Quest 2.
- Preserve the beginning-of-quest party inventory, equipment, learned spells and gold. Campaign economy uses normal gold, not the previous test grant.
- Recover the Burial Records, defeat all enemies and Malrik, recover the Deathshard, discover the escape hatch, gather all survivors on or adjacent to it, then escape.
- Malrik: HP 10, attack 3, defence 3, movement 3. At 5 HP or less, on his next non-frozen enemy turn, summon two skeletons if two legal free spaces exist; summoned enemies enter the next DM roster. Summon once. Frostbind skips all actions on that enemy turn.
- Gravebound are a darker skeleton model variation with HP 3, attack 2, defence 1, movement 4. Ordinary and summoned skeletons have 2 HP.
- Secret Unmarked Tomb contains Gravecleaver (+4 attack dice, +1 defence, two-handed, compatible with Barbarian/Dwarf/Elf; +1 damage versus undead after a damaging melee hit). Unique and unsellable.
- The Deathshard is a permanent plot fragment, not equippable, tradable or lost on death. Quest completion grants 350 gold once.
- Campaign records the four first hero unlocks after completion: Berserker Strike, Stoneguard, Fleetfoot and Arcane Focus. Their active UI and mechanics are pending Quest 4.
- Quest 3 uses an adapted established dungeon board with crypt-specific room dressing; the user should validate appearance, performance, combat and audio on the device.
- Held weapon and character rig changes are confined to Q3. Existing separate accessory/helmet equipment schema migration and later-quest production mechanics remain outstanding.


# Quest 2 — Freed prisoner
Once Grond has been defeated, freeing the prisoners triggers a one-shot fullscreen cinematic with the original Ancient Character model at the opened cell. That action marks the rescue objective complete. Movement, combat, input and other narration are suspended for the cutscene, then the objective notification and Malachar follow-up play once the prisoner recording finishes. If Safari requires activation, tap Listen. On media failure, retry voice or continue without it; on scene failure, the voice may play alone. No normal skip button.
The cinematic uses a newly rigged original model: seven joints, five shuffled calm gestures, six narrator-derived camera and lighting setups. It does not add a controllable or persistent NPC. It does not alter the original Malachar runtime or the Quest 3 content. A standalone preview is available for testing without modifying campaign progress.


# Quest 3 — Gravebound appearance
The three Gravebound have a distinct Infernal Revenant model (1.95m), rather than a recoloured ordinary skeleton. They retain HP 3, attack 2, defence 1, movement 4, undead trait, and Short sword. The model is rigged and retargeted to the existing approved motions; no new fire attack is introduced. No changes to rewards, quests, inventory, or summons.


# Quest 3 — Enemy discovery and skeleton visibility
An enemy in a known room is revealed immediately when any living hero has clear line of sight from their actual position. A hero looking through an accessible doorway or crossing into a new room may preview an enemy in first person; unknown rooms and enemies remain concealed during board view and transitions. Secret passages and locked gates block sight. Once discovered in a known room the enemy remains marked. The Dungeon Master's roster is reconciled before enemy turns, so no enemy requires that turn to become visible.
Ordinary and summoned skeletons use original bone colour textures with a matte material and restrained texture-matched illumination. No stat or combat motion changes.


# Combat contacts and trap feedback — r63.4
No gameplay rules or action costs changed. Melee attacks keep their authored swing, timing and horizontal movement with floor contact enforced using the lowest support sole. A skeleton's death is retained at the floor surface, not below it. Skeleton combat idle uses a ready raised sword arm with limb proportions respected. Magical trap disarming plays the preloaded Runeblast cue once per attempt; successful disarm plays a mechanism cue. An attempt on the same square does not force the Wizard to rotate toward an undefined direction. The existing success/failure and turn rules are unchanged.

Validation: model/animation samples for Skeleton, Barbarian, Gravebound and Malrik and actual quest visibility regression passed; Q1–3 code uses common grounding rules. Full-device playtest pending.


# Quest 1 field guide
Tutorial tips introduce dice, board view, enemy encounters, searching, traps, chests, locked doors, quest keys, journals, equipment, Wizard spells, ending a turn, hero selection and escape. Tips appear near the relevant HUD control when first applicable, without revealing hidden enemies/traps or blocking the action. Close or perform a gameplay action to dismiss. Pause / Settings > Tutorial tips toggles hints. Replay tips clears only tutorial history, not quest progress. Tips are exclusive to Quest 1.
# Combat
Skeleton death retargeting adjusts joint directions and relaxes the body toward a lying pose during the latter portion of each death clip. The existing mesh-based contact correction places the mesh on the floor; equipment does not determine body height. No combat stats, dice rules, or attack variants changed.


# Echoes of the Deep — rulebook and manual update, 0.8.0.2r.63.6

- Chest interaction rules, loot, objectives, and campaign progression are unchanged. Burial niches chest uses an animated closed model until legally opened.
- Weapons and keys shown in discovery dialogs are presented in a compact centred card with their name, description, any stated benefits and a rotating preview beneath. Concealed passage discovery uses a compact illustrated doorway card; undiscovered rooms are not revealed by the dialog.
- Dungeon atmosphere varies by quest. Encounter music replaces dungeon ambience after the boss introduction, remains while the boss or associated enemies remain alive and restores the dungeon atmosphere when the encounter ends. Sound effects continue; ambience settings also control battle music volume.
- Victory shuts down quest audio before Guild Hall. Guild Hall music and voices remain independent.
- Skeleton melee reach uses the existing generic attack approach rather than its extra half-metre lunge. No dice, combat movement rules, weapon statistics or AI changes.
- Gravebound death uses refreshed skinned-body floor contact rather than the previous capped correction. Skeleton prior death correction retained.


# Campaign shell — r63.21
- Menu → Settings: quality, dungeon brightness, sound effects and music/ambience.
- Menu → Save / load: autosave + three manual slots. The saved row shows quest, round and time. Choose Save then confirm overwrites. Choose Load then confirm replacement of the active run. On mobile, keep browser storage enabled and avoid clearing site data. Saves are not cloud-synchronised.
- Menu → Progress: quest journal, current party health/attack/defence, equipment, backpacks, learned spells, ability unlocks, protected discoveries, kills, open chests, traps and explored rooms. Completed quests are archived when returning to Raven's Hollow.
- Menu → Resume returns to the current quest or guild screen.
- Main menu visual direction: original carved gold/bronze border, deep brown and charcoal, cream type; cool blue quest-object, violet epic, burnished gold legendary treatments. Existing tooltips remain unchanged.



## Quest 4 — The Forbidden Knowledge (development)
After finishing The Restless Dead, return to Raven's Hollow and prepare your party. When the next expedition is offered, begin The Forbidden Knowledge. Your existing gold, inventory and learned spells carry forward.

Explore the vault and search the rooms. There are branching routes and optional secrets; not every passage loops back. Use the keys to open the appropriate gates. Recover the Grimoire and destroy three Arcane Seals: any hero can interact with them. The Sentinel's Vault cannot be entered prematurely. Clear the Sentinel, its guards and any other alerted enemies. Gather surviving heroes at the descent and use Interact to escape. Inspect the quest results before returning to the Guild. The party earns 400 gold on successful completion.

Menu → Save / load offers local saves when the party is not carrying out an action. Menu → Progress shows discoveries, current party equipment and completion records. Existing manual slots are retained when starting a new campaign. Never clear browser site data if you need to preserve your saved run.

**Development note:** This chapter's interface and logic are implemented in source but still need full device testing. Quest 5 onward are not yet playable in this version. The descriptions of future chapters in this manual are approved planned functionality, not a claim that those features are currently available.

# V63.24 playtest supplement — chapters 5–8
Your existing campaign save advances from the Guild Hall through four additional expeditions. Start each from Begin Quest; gold, equipment, inventory and learned spells carry forward. Save at stable points outside combat or motion. The new chapters retain the established first-person/board navigation, movement, dice, turns, chests, traps and search controls. Corridors branch and rooms have varied shapes; some side rooms contain keys, optional treasure or hidden panels. Search cleared rooms and read gate requirements. Use the quest objectives display to check remaining tasks. Gather the surviving heroes beside the exit only after satisfying all requirements and defeating alerted foes.

New quests: The Broken Forge (Emberheart Foundry), Beneath the Black Water (Blackwater Cisterns), The Warlord’s Stronghold (Skullreach), and The Fallen Sanctuary (Sanctuary of the First Light).
During some boss fights, coloured floor marks warn of danger on the next enemy turn. Move off the marked squares before then. Bosses may change combat behaviour when injured or when objectives are completed. Each chapter has its own exploration, boss and victory music.
This is not the final manual. Several special gear effects and advanced abilities are not yet functional, and some bosses still use existing enemy appearances. Quest 8 is the final playable chapter in this checkpoint; Quest 9 remains under development.

# V63.25 — Campaign chapters 9–12 and the ending
This revision supersedes the earlier statement that the campaign stops at Quest 8. The complete route is now connected, but the build remains a development checkpoint.

From the Guild Hall, use Begin Quest after the previous quest is completed; there is no need to reset the game. Keep a manual save at the Guild Hall before each new expedition. Use the in-game Menu to access settings, save/load, progress or resume. Gold, equipment and acquired spells carry forward; the party begins rested. The late quests are larger, with optional branches, secret passages, keys, treasure and occasional hidden merchants. Progress shows recorded statistics rather than guessing unrecorded ones.

- **Quest 9 — Where the Earth Breaks:** recover the required key, keystone and Shard of Eternity. When the Firstborn cracks, move away from warning-marked tiles before the next enemy turn.
- **Quest 10 — The Kingdom Below:** find the three royal seals. Valdran becomes more aggressive when he discards his shield.
- **Quest 11 — The Last Seal:** collect the Obsidian Key and interrupt all three rites. Mordrath may summon cultists when weakened; they count towards the encounter.
- **Quest 12 — The Hollow King:** the five earlier campaign fragments are needed. Seek and break all corresponding soul anchors to enter the final throne room. Avoid the marked soul-wave tiles, defeat Aldric and his guards, and guide the living party to the final exit.

On Quest 12 completion, select Continue to the epilogue from the statistics panel. Tap Begin epilogue for Malachar’s spoken closing narrative, or Read the epilogue for the transcript. Return to menu when ready. The campaign remains completed and can replay the epilogue or start a deliberately new campaign. There is no next quest button. Starting a new campaign resets the active campaign, so retain a manual save first.

The current build is not yet a final player release: some special abilities and items only have progression records or partial effects, late boss model appearances are provisional, and a complete physical-device playthrough remains required. Report incorrect assets, clipping, missing audio, save failure or inaccessible routes with quest name and screenshot.

# V63.26 — Menu and Guild Hall presentation
Open Menu to resume, save/load, view progress, or adjust display and audio. Settings groups graphics and dungeon brightness under Display, sound effects and Music & ambience under Audio. Progress is divided into Overview, Party (choose a hero), Discoveries (use Previous/Next) and Quest log. The same manual slots and autosave data carry forward; resetting is unnecessary.
Raven's Hollow has its own continuous score. Music & ambience adjusts its level; zero mutes it. If the browser prevents autoplay, tap anywhere in the Guild Hall to start music. Merchant voices temporarily lower the music. The score stops when leaving the hall or hiding the app. New menu fit and the audio are pending real-device testing.

# V63.27 — Release candidate
Open the game from the normal URL with the latest version suffix. The welcome and each quest briefing/ending use Malachar’s voice. Tap Begin narration (or Listen without cinematic); if a recording fails, the briefing transcript is offered. Music & ambience controls music and atmospheric distant sounds; some sounds are deliberately quiet.
After Quest 3, select Abilities on the active hero's turn; for the Wizard select Spells & skills. Declare offensive skills before the attack, use Stoneguard as a primary action, or use Fleetfoot just after rolling movement and before stepping. Second abilities unlock after Quest 7. Spell Recall restores only one eligible spent charge. Unyielding activates automatically. Each named ability can be used once per quest. After Quest 8 Soulcall can revive a fallen ally within two squares and clear sight at half maximum health; they act next round.
If a hero falls, recover their possessions from an adjacent death square (Interact or open Inventory). Make room in the recovering hero’s backpack. Recovery uses the primary action in combat and is free when clear. Unrecovered possessions are lost when the party escapes. If every hero falls, use Retry quest or load a manual saved game. No testing switches are part of the normal game.
Use a manual save in the Guild Hall before every quest. The campaign route is connected, but this is a release candidate for testing: special equipment/spell effects, artwork, audio, visual animations and campaign balance still need verification. A complete successful run is not yet certified.

## V63.28 — new equipment and learned spells
Visit Nysera and the Gilded Stranger after later quests to see new ring, amulet and spell offers. Hadrik offers Guard Sallet, which can be equipped in the helmet slot by Barbarian, Dwarf or Elf. Look for additional unique rewards in optional caches. The current inventory displays a 3D preview where available; new armour and robes are not yet fitted to the animated hero models. Equipment effects apply while equipped: use Health Potions with Moss Agate for extra healing, protect against one fatal enemy hit using Ring of the Undying, and use Elowen's Promise from the abilities menu for a self-heal once per quest. Heart of the Mountain raises maximum life without immediately healing. Windstriders may add two movement squares; the Mantle adds eligible spell charges.
Learned spells are shown in the Wizard's spellbook. Choose a spell, choose a legal target and confirm. Purging Flame is especially effective against undead, Stormweave and Wrath may strike nearby discovered foes as well, Shadowstep relocates to a legal discovered square within three steps, Fortune's Whisper favours the recipient's next attack, and Truthseeker searches an eligible cleared room from Quest 4 onward. Charges are retained when no valid target is available. Soulcall is still limited to one use and can restore a fallen ally when available. Boss doors remain subject to all quest prerequisites. No new game reset is required for this update unless you want to test the campaign from the beginning.

## V63.29 — gateways and armour upgrades
Ornate boss gates appear in the later dungeons; their key, seal and objective requirements have not changed. Examine locked doors and your quest objectives when blocked. Armour, robes, helmets, rings and similar equipment deliberately appear as 3D previews in inventory and merchant stalls rather than changing the animated hero’s outfit; equipped benefits still apply. Weapons and shields retain their existing combat visuals.
- Nordic War Helm: Hadrik, from Quest 3, 125 gold; Barbarian/Dwarf; +1 defence die.
- Azure Helm: Gilded Stranger, from Quest 4, 260 gold; Barbarian/Dwarf/Elf; +1 defence die and reduces one damaging spell hit by 1 each quest.
- Knight’s Visor: Hadrik, from Quest 7, 420 gold; Barbarian/Dwarf; +1 defence die and reduces one damaging melee hit by 1 each quest.
- Forgemaster’s Plate: dedicated 3D preview; Barbarian/Dwarf; +2 defence dice.
Equip helmets through the separate helmet slot. The Wizard cannot wear these three helmets. The protection effects activate automatically and recharge at the next quest. Your current save remains compatible; do not reset unless intending to start again.

## V63.30 — board and dice corrections
Board view in Quest 4 and later hides the ceilings, revealing explored rooms and the heroes; first-person view restores the ceilings. Combat rolls display the full attack or defence pool, including seven or eight dice. Stormcleaver adds four attack dice to the wielder's normal attack rating; it is a two-handed weapon and a shield must be stowed. Existing saved campaigns are compatible. After installing, allow the browser cache to refresh before retesting.

## V63.31 — map labels and item inspection
In Board view, tap **Room names** to briefly display the names of rooms already revealed; this does not uncover undiscovered rooms. Use Centre board to return to the active hero. The item preview in inventory is contained in its preview box and should no longer obscure controls. If a model is unavailable, the inventory still allows item management. Gravecleaver and Stormcleaver are two-handed swords. Their benefits and restrictions have not changed. You can continue your existing campaign without resetting.

## V63.32 — enemy animations and targeting
Enemy highlights now track their animated feet when walking, approaching for attacks or returning to a square. The rings stay on the floor; the underlying board movement rules are unchanged. Enemy death animations have a shared floor-contact correction so bodies and held weapons are not left visibly penetrating the floor or suspended by a weapon. Your existing saves and equipment remain compatible.


## V63.33 — testing and exploration update (23 December 2026)

- The Guild Hall's gold **Begin Quest** button advances the campaign when the party is ready.
- **Menu → Quest selector · test** lets you jump to any of the twelve quests from the beginning. This creates a temporary separate game in the current tab, not a new real campaign. Later quests use the last recorded campaign gear and gold where available; prior mandatory fragments are provided for access. Choose **Menu → Return to campaign** to discard the test. The test selector will be removed before final release.
- In Quest 4 onwards, stand beside a table bearing a scroll and select **Read scroll** (or choose it from Nearby interactions). Optional lore is recorded in your current quest journal. It costs no primary action, but requires a clear room and an available hero; mandatory quest books still behave as before.
- A hero in a clear room may open an eligible chest even if other heroes are fighting elsewhere. A chest may still need a key or unlock ability, a trap may need disarming, and opening an unopened chest requires the hero's unused primary action.
- Wizard attack effects now distinguish hit, block and miss. A blocked bolt dissipates at its target; a missed bolt passes beside the enemy and dissipates further away or on a wall/furnishing. The dice determine the outcome as before.

## V63.36 — inspection and dungeon presentation (24 December 2026)

- When disarming a trap, the camera now pauses to look down at the trap before the usual examination or magical effect. A trap may be disarmed from the hero's own square when eligible.
- Discovering a concealed passage turns the active hero's view towards the opening before it moves; if you were using the board, the view returns to first person. Let the sequence finish before moving.
- Quest 4 and later use animated treasure chests, decorative armour displays and wall-mounted torches. Torches help illuminate points of interest but do not guarantee that a secret is present.
- Gravecleaver is a two-handed sword; its benefits are unchanged. Floor-contact adjustments improve Dwarf attacks and enemy deaths; combat results are unchanged. Armour upgrades are still preview-only on playable heroes.
- Continue an existing campaign without resetting. The test selector remains available until release approval.


## V63.35 — Dice and character animations
The dice roller is prepared during the quest loading screen so the first throw does not need to construct the full renderer. Movement and combat dice work exactly as before, including large attack pools. Every character now uses shared ground-contact corrections during fatal animations, with equipment handled independently. No new menu controls, combat rules or save resets are required.


## V63.36 — Hall of Empty Armour
The decorative armour uses the supplied knight model rather than temporary mannequins, including armour displays in later chapters. This visual change does not affect movement, interactions, armour equipment or saved progress.

## V63.37 — exploring the later dungeons

From Quest 4 onwards, you may encounter carved and metal decorations on long walls, larger statues, ceremonial seats, old barrels and lit or abandoned furnishings. Door-knocker patterns, statues, dining furniture and decorative armour are scenery, not loot or buttons. Search rooms as usual; some secret passages may be masked by a fireplace which moves to reveal the route. A fireplace does not always conceal a passage. The final throne is a substantial furnishing and cannot be walked through. Existing chests, traps, spells, keys and quest objectives work as before.

## V63.38 — distinct campaign bosses
Three later encounters have new or recovered character appearances, using supplied models. They retain their previously established difficulty, abilities, quest objectives and rewards. No change to gameplay controls, inventory, saves or progression.

## V63.39 — The fallen court
Lord Valdran has a dedicated armoured knight appearance and his own sword combat animations. His established encounter, shield phase, difficulty, objectives and rewards are unchanged. Existing saved campaigns remain compatible; no reset is required.

## V63.40 — Relics and concealed shrines
Later quests have varied key designs, and some religious furnishings may conceal a passage. Search normally; the shape or colour of a key does not alter which named lock it opens. Ghostly apparitions can be atmospheric scenery rather than enemies. Windstriders and the Ring of the Undying have refreshed item models; equipment effects and character appearances are unchanged. Armour and clothing are inventory/merchant previews and stat upgrades only, not wearable visual changes.

## V63.41 — equipment and campaign update
- Rings and amulets now occupy separate equipment slots; equip one of each on any compatible hero in inventory or in a merchant's equipment view. Old saves automatically move an equipped accessory to the correct slot. Armour, clothing, helmets and jewellery are 3D inventory/shop previews, not fitted character costumes.
- The Raven's Eye refunds the action and remaining movement after an unsuccessful legal room search once per quest. It does not open locks or invent a secret.
- Earthsplitter can stagger an enemy after a damaging melee hit; it cannot move in its next Dungeon Master phase but may attack if already in reach. Brotherhood's Shield may absorb a point of damage for an adjacent ally once per round. The Ring of the Undying protects against a fatal trap or attack once per quest, leaving 1 HP.
- The Forgemaster's Plate is a guaranteed Quest 5 completion reward. If the Barbarian and Dwarf both have full backpacks, it is reserved until one has space in Raven's Hollow. It will not be awarded twice.
- Mordrath has a distinct model in Quest 11. His original encounter objectives and rules remain unchanged.
- The temporary quest selector was removed in V63.44. Quests now unlock through normal campaign progression.

## V63.42 — Illustrated player handbook
From the game, open **Menu → Settings → Player guide**. The handbook opens full screen without leaving the expedition. Select a heading on Contents, use Previous or Next, or return to Contents at any time. Main menu returns to the paused campaign menu; choose Resume to continue playing. The guide is also provided as a standalone 20-page A5 landscape illustrated PDF with clickable contents.
The guide intentionally avoids exact secret locations and boss encounter spoilers, and its enemy illustrations represent archetypes. The underlying gameplay, save slots, campaign progression and test selector remain unchanged from V63.41. Full device and campaign validation are still needed.

## V63.43 — Loading screen repair
If Quest 4 is stuck at the loading screen, update to V63.43 and resume without clearing saved progress. If the new loading screen still reports a module error, report the exact filename and HTTP status displayed. The player's handbook and existing game rules remain unchanged.

## V63.44 — Release pass 1 (25 December 2026)
- The first new campaign plays only the approved Malachar Quest 1 introduction (q01_intro); no optional campaign welcome precedes it. The menu follows the briefing. Resuming a saved campaign does not replay the opening.
- The narrator cinematic renderer has no separate audible playback. The host retains exclusive control of the approved narration cue.
- The temporary quest selector and quest-seeding functionality have been retired. Existing normal saves and manual slots remain intact; legacy isolated test sessions are discarded on entry to the release.
- All 12 quests, existing rules, audio clips, art, player guide and progression remain unchanged. This release pass is an overlay; preserve inherited assets. Full device playthrough remains pending.

## V63.45 — Illustrated handbook and complete printable manual
- Menu → Settings → Player guide now includes the expanded 28-page illustrated field handbook, matching an A5 landscape print edition. Contents, previous/next and Main menu navigation remain; returning to menu keeps gameplay paused.
- A separate 60-page A5 landscape complete adventurer’s manual covers controls, rules, skills, spells, inventory, trade, equipment, party roles and the twelve quest chronicles, with spoilers clearly marked.
- New concept illustrations are independent interpretations of the original game; they do not replace in-game models, map layouts, dice rules or direct gameplay images. Hero portraits retain existing game art. No new character backstories or gameplay rules have been invented.
- Gameplay, saved campaigns, approved audio, release flow and all inherited assets are unchanged. Normal device playthrough remains unverified.




## V63.46 — Illustrated bestiary and consistent hero artwork
- The 40-page in-game handbook and A5 field handbook, and 80-page A5 complete manual, retain established rules and campaign history.
- The four party members are illustrated using the actual hero portraits as visual references: male Barbarian, female Elf, male Dwarf, male Wizard. No production-art captions appear in the player's books.
- Six ordinary-enemy field dossier pages, all twelve named guardian portraits and dossier entries, and further party illustrations; the full manual includes twelve individual guardian dossiers. Lore follows the campaign bible and Malachar’s approved narration. The handbook flags later guardian names and the print campaign chronicle warns of spoilers.
- No gameplay, progression, save format, game assets, narration or music changes in this documentation update. The illustrations are stylised representations.
