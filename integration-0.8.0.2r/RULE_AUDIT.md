# r.46 controlling revision

Spears and bows are excluded from V1.0 entirely; earlier references are historical and superseded. Wizard starter spells remain Runeblast, Frostbind and Lifeweave. Later spells require campaign acquisition; developer testing can enable implemented spells. Ward of Light provisional self +1 defence until end of enemy phase. Unlock ordinary locked chest, two uses, learned only.

# Integration 0.8.0.2i — rule audit and release notes
Source: integration 0.8.0.2h, repository HANDBOOK_RULES.md (through 0.7.7.16), campaign bible V1.0 and subsequent approved conversation decisions. Static review only; no device execution.

## Changes
- Barbarian recovery samples final pelvis position and bone pose, blends into reverse walking, compensates horizontal pelvis displacement, returns to original pivot. Approach cap unchanged; Dwarf branch unchanged. Visual collision clearance not guaranteed.
- Automatic initial Barbarian and next eligible hero, existing default order Barbarian, Elf, Dwarf, Wizard. Manual choice before commitment retained. DM remains timed placeholder.
- Square red DICE button, CSS-rendered worn gold border and ivory text; not an exact texture copy.
- Search checks room and discovered living enemies before spending action. Wizard base attack corrected from 2 to 1. Free turning blocked during busy state.

## Audit
- Movement: two dice, orthogonal routing, no enemy destination or ally destination, ally passage, remaining movement, one roll, action timing present. Board path restricted to explored cells and stays FP. Custom waypoint/undo/confirm and explicit stop not carried forward. Discovery interruption and full collision verification outstanding.
- Search: two hard-coded secret discoveries, room/threat guard added. Treasure search, per-category per-round random reveal, general secret cache and trap registry not implemented. Known secret loot interaction currently can take precedence only after adjacent attack; room-wide threat restriction for cache not enforced.
- Traps: no general trap state, entry trigger, disarm eligibility, failure/turn end, permanent disarm or crossing cinematic. Historical handbook says Dwarf 100%, Wizard 75%, no enemies; later user allows disarm with enemies present and says trap persists until disarmed. Use later rule for enemy restriction; confirm automatic disarm vs explicit choice, damage/lethality and odds before implementing.
- Doors: hard-coded service and boss keys, fireplace; not generic door/chest system. Free door interaction locks selected hero. Key reachability not exhaustively tested.
- Combat: adjacent enemy only, hard-coded class dice (3/2/2/1), weighted attack success 0.58, defence 1/3, critical all hits and positive damage. No equipment-driven dice, ranged/diagonal weapon ranges, enemy attack/hero defence, class abilities or approved spells. Original face distribution 3 skull, 2 hero shield, 1 monster shield differs from weighted 58% attacks and 1/3 enemy defence; visual symbols remapped after settling. Preserve weighted system until explicit resolution. Movement dice use physical outcome; statistical uniformity not tested.
- Turns: auto-selection fixed; one action/roll and completed hero locks present. DM timed placeholder, no actual enemy AI or defeat handling. Manual end turn allowed without action.
- Escape: requires journal, discovered enemies and boss defeated, revealed exit; adjacency allowed instead of exact exit square. Survivor cinematic and campaign progression not implemented. Saves, inventory, guild, full manual and quest lifecycle not ported.
- Reset currently direct reload, contrary to triple-confirm decision. No save system in integration. Do not call this a complete gameplay build.

## Test
Barbarian vs Goblin: hit, block, miss, critical, fatal; inspect last attack frame and first retreat frame, home position and Dwarf regression. Start quest, end each hero turn, manually choose eligible hero before roll, attempt completed hero, round reset. Search corridor, occupied room, clear room. Check DICE button safe area and dice overlay. Static JS syntax passed; iPhone testing pending.


# 0.8.0.2n — spellbook test build
Replace index.html and hero-runtime-hud-v13.js in integration/. Existing dice-overlay.html unchanged.
Starting spells: Runeblast unlimited, 1 die, range 3; Frostbind twice, 2 dice, range 2, damage freezes movement for next enemy phase (AI pending); Lifeweave twice, +3 HP capped, self or living ally, range 3. Straight-line centre distance, diagonal casting allowed; conservative corner blocking; discovered targets only. One action, existing movement rules. Owned spell list in session state; campaign save and acquisitions pending. Target selection uses a list with coordinates, not board outlines yet. Frostbind and Lifeweave use native clips and calibrated anchors/colors but adapted Runeblast particle renderer, not exact lab effects. Healing camera requires visual testing.

## 0.8.0.2n.1
First-person target cycling for melee, ranged spells and healing. Confirm commits; cancel does not. Focus vignette and selected ground ring; selective blur/mesh outlines deferred.


## 0.8.0.2n.2 — Defensive reactions
Zero damage (miss or full defence) uses a compatible native defensive animation, randomly varied without immediate repetition where possible. If none exists, use a procedural evasive reaction. Positive damage and fatal reactions unchanged. Shared battle runtime applies to heroes and enemies; future DM attacks must use it.


### 0.8.0.2n.3
Combat result notification after final dice resolution, before cinematic: critical hit, hit, blocked or miss; Lifeweave success before casting (no dice required). 950 ms total fade, no input or rule changes.


## 0.8.0.2o — Dungeon Master phase
Discovered living enemies act once per round, shortest known walkable route to adjacent hero, no occupied squares, frozen enemies cannot move but may attack adjacent heroes. Provisional balance: Goblin 4 movement/1 attack die, Orc 3/2, boss 3/3; enemy attack and hero defence 50% per die, two hero defence dice. Ties favour lowest current HP. All heroes dead ends quest. Existing player combat unchanged. Enemy movement camera and balance require device testing.


## 0.8.0.2o.1
Dungeon Master phase locked once per round; snapshot eligible enemies at phase start, each enemy instance may act and attack once. Distinct enemies may attack the same hero. Enemy turn messages include instance number for testing.


## 0.8.0.2o.2
Lifeweave now uses the same validated combat camera selector as offensive attacks, with first-person fallback. Self healing uses a fixed side axis for candidate selection. Device testing pending.

## 0.8.0.2o.3
Stable enemy roster indices, 650 ms individual turn introduction, numbered dice and damage history, explicit no-adjacent-target record. Existing object identity lock already prevented duplicate loop entries in static review; reported behaviour not reproduced. No AI balance changes. See MASTER_RULES.md for consolidated current and pending rules.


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


### 0.8.0.2q.2
Startup validation now derives expected character count from the actual hero and enemy roster. Barracks test roster remains unchanged.


### 0.8.0.2q.3 — Door discovery
Opening a room door reveals the destination room and all living occupants during the opening animation; they are eligible for the next Dungeon Master phase. Recoil occurs only for living occupants, after the door opens. Hidden traps, secrets and adjacent rooms are not revealed by this operation. The boss and service doors use this rule; the temporary Entrance gate opens onto a corridor and is unchanged. Secret passage discovery and render-only doorway preview remain unchanged. Device testing pending.


### 0.8.0.2q.4
Murgath HP 8. Board labels and controls hidden during DM cinematics. Wizard zero-damage defence uses short casting clips and a provisional purple ward, without spell or action cost. Device visual validation pending.


Five GLB models with approved profiles; deterministic test loot, shared gold, 12-slot bags, potion stacks, adjacent transfer, discard, test equip slots, ordinary key/Dwarf/Wizard test unlock, trap search/disarm, open/revisit and separate localStorage treasure state. Test shortcuts deliberately bypass normal movement and room access. Equipment stats displayed but NOT applied to combat or character models. No production thumbnails, random loot, rarity particles, full save, dropped equipment recovery, backpack upgrades, guild or campaign progression yet. Test key starts owned; Wizard unlock provisionally available for testing. Chest trap damage 1 HP provisional. Existing campaign rules remain unchanged outside test additions; device testing required.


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

## r.36 implementation audit
Implemented additive base stats, starter armour, protected staff unequip/swap, 10% critical +1, permanent caps, Wizard spell-first layout and opaque transitional loading screen. Existing saved shields preserved; fresh starters no shields. Legacy attack ratings converted provisionally to bonuses (rating minus 2, minimum zero). Remaining frozen rules in MASTER_RULES.md are pending code audit/implementation. Dedicated splash art, bow/spear targeting and animation, full save/campaign, merchant and enemy AI remain outstanding. Static syntax validation only.


## r.37 correction
r.37: starter gear migration for pristine test inventories, explicit starter visual IDs, post-install gear refresh, scrollable inventory and collapsible backpack, explicit mechanism choices. Runtime grip and live browser validation pending. Existing non-pristine inventory retained except legacy Dwarf starter sword converted to axe.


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
