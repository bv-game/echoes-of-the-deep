# r.46 controlling revision

Spears and bows are excluded from V1.0 entirely; earlier references are historical and superseded. Wizard starter spells remain Runeblast, Frostbind and Lifeweave. Later spells require campaign acquisition; developer testing can enable implemented spells. Ward of Light provisional self +1 defence until end of enemy phase. Unlock ordinary locked chest, two uses, learned only.

# Echoes of the Deep — consolidated rules supplement
Baseline 0.8.0.2o.3, 14 December 2026. Read with preserved HANDBOOK_RULES.md and DESIGN.md. Later approved decisions supersede conflicting historical entries. Static source review of current integration HTML, runtime battle and character update, and prior audit; not exhaustive device verification or a full review of every historical laboratory.

## Current integration rules
- Four heroes: Barbarian 8 HP/3 attack dice, Dwarf 7/2, Elf 6/2, Wizard 4/1. Two defence dice each. Mind stats 2/3/4/6 respectively are historical design, not active here. Living heroes each act once per round; default order Barbarian, Elf, Dwarf, Wizard. Manual eligible selection before commitment. End turn may skip action and movement. Dead heroes excluded. DM starts after all living heroes finish. Busy state locks input.
- One primary action and one movement roll per hero. Two six-sided movement dice; orthogonal squares cost one. No diagonal movement. Acting after rolling forfeits remaining movement; acting before rolling permits movement afterwards. Free turning and eligible door unlocking. Allies can be passed, not destination; sidestep opposite route turn. Enemies block movement. Board routes use explored cells, shortest route, stay first person after movement. Unknown connecting passage stops board route. Board pan/pinch and centre; first person walk/turn/free look. Horizontal free look reversed per approved rule.
- Melee adjacent orthogonal. Wizard Runeblast unlimited, 1 die, range 3; Frostbind twice per quest, 2 dice, range 2, positive damage prevents movement next DM phase but adjacent attack allowed; Lifeweave twice, restores up to 3 HP, self or injured living ally, range 3, no dice, no revival. Spell range Euclidean square-centre distance, diagonals allowed, conservative corner checks; discovered walkable path, walls/closed doors/solid obstacles/living intervening characters block. Owned spells only; exhausted spells greyed. All cost primary action. First-person target cycling, nearest initial target, arrows, confirm/cancel, focus vignette and ground ring; selective blur and outlines not yet implemented. Cancel free. Camera validates both actors, first-person fallback including healing.
- Player attack probability .58 per die, enemy defence 1/3; damage max(0,hits minus blocks); critical all attack dice successful and positive damage. Enemy attacks and hero defence .5 each, provisional. Dice result overlay 950 ms before cinematic; hit, critical, blocked, miss, healing success. Native hit/death or random compatible block/parry/defence on zero damage, procedural fallback if no native clip. Critical slow motion. Corpses remain. No equipment-driven combat stats in integration yet.
- DM roster snapshot of discovered living enemies. Each unique enemy gets one turn, at most one attack; distinct enemies may target same hero. Shortest known walkable route to adjacent living hero, weakest HP tie-break; occupied squares blocked. Goblin 4 movement/1 attack die, Orc 3/2, Murgath 3/3; ordinary enemies 5 HP, boss 12 HP. Frozen enemy skips movement only. If no adjacent target after moving, no attack. All heroes dead = defeat. New round resets hero allowances. Reported duplicate-looking attacks unresolved on device; 0.8.0.2o.3 adds stable roster indices and explicit history records, not a proven root-cause fix.
- Search inside room only, no discovered living enemy in room; primary action. Current hard-coded fireplace passage and hidden exit. Service key and Murgath key unlock corresponding doors; journal, stores supplies and secret cache are contextual primary interactions. Escape requires journal, discovered enemies and boss defeated, discovered hatch and proximity. Current escape is prototype summary, not survivor cinematic.

## Approved design still to restore/complete
- Full search categories, one random discovery per category per full player cycle in larger areas; treasure, secrets, traps; only Dwarf/Wizard disarm, allowed even with enemies present. Trigger interrupts movement, ends turn, trap remains until disarmed; safe crossing with glance after disarm. Historical odds Dwarf 100%, Wizard 75%, damage 1 HP; confirm lethality and automatic versus explicit disarm before porting. Wizard disarm magical cinematic. Generic doors/chests adjacent, chest faces hero, keys/spells/story locks, accessible alternate route or key; preload next room. Pressure plate once, revised narration. No duplicate loot.
- Permanent weapons, armour, accessories, gold and learned spells across quests; purchases and secret discoveries immediately owned, consumables not replenished, limited spells recharge at quest start. Restart restores quest-start inventory. Guild Hall between quests; gold buys upgrades and spells. Prices pending economy balance. Historical catalogue, potion/class ability rules, transfer, armour slots, resurrection and merchant rules preserved in original handbook, not current integration. Earlier Elf spells and old Wizard Fireball/Frost/Healing definitions not silently ported; new Wizard starting spells supersede old Wizard list, Elf magic requires reconciliation.
- Twelve Wizard spells: Runeblast, Frostbind, Lifeweave, Ward of Light, Infernal Breath, Truthseeker, Purging Flame, Stormweave, Shadowstep, Fortune’s Whisper, Soulcall, Wrath of the Ancients. Last nine approved visual effects, mechanics/acquisition prices not final. Proposed acquisition schedule Q2 Ward, Q3 Infernal, Q4 Truthseeker/Purging, Q5 Stormweave, Q6 Shadowstep, Q7 Fortune, Q8 Soulcall, Q9 Wrath. Do not treat schedule as final. Current Frostbind/Lifeweave adapted particles, exact lab parity pending.
- Twelve linked quests, master board with quest-specific active areas, hidden escape discovered by search, defeat discovered enemies and complete objectives, survivor cinematic/narrator/stats, next quest locked. Manual/periodic autosave except busy sequences, restart from beginning, no checkpoints, triple-confirm reset (current direct reload is discrepancy). Local pass-and-play, hero names, cosmetic unlocks between quests, weapon appearance changes, campaign import/DLC. Narrator, guild scenes and ambient audio per historical design and campaign bible. Full save and campaign systems not yet ported.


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


## 0.8.0.2r — approved treasure and inventory rules (15 December 2026)
The following decisions supersede older conflicting treasure rules. Approval is not implementation. Test build uses five confirmed chest models; assignments provisional: standard, wooden, additional/ornate, bat-decorated, cursed. Iron-banded, sci-fi and other treasure chest excluded. Wooden underside issue may remain.
1. All heroes can open orthogonally adjacent chests in cleared rooms; opening is a primary action, normal movement rules apply. First-person turn/look down, weighted lid motion, sound, focus on contents, rarity effects, then reward window; no third-person opening.
2. Party gold shared; items belong to collecting hero. Fixed essential/story rewards and weighted random ordinary loot by difficulty, type and rarity. Appearance influences odds but common chests can yield legendary. Empty only if predetermined story. Wooden 1–2, reinforced 1–3, ornate 2–4, magical 1–3 potentially higher, ancient quest-specific; gold counts as reward. Progressive weighted loot over 12 quests, story legendary quest-locked.
3. Each reward individually shown with thumbnail/name/rarity/stats and next tap. Open state and remaining loot persist; no duplication. Revisit free when adjacent and room clear. Incompatible items stay until eligible hero physically collects; full inventory may transfer to eligible adjacent living hero, discard or leave. No remote allocation. Essential quest items and gold do not occupy slots.
4. Backpacks 12/16/20/24 slots, permanent upgrades via discovery/purchase and progression, survive death. Equipped items excluded. Identical consumables stack to 3. Traditional grid, rarity borders, separate weapon/shield/armour/accessory slots, compare, equip/unequip/transfer/use/discard. Adjacent living heroes transfer free; guild unrestricted. Consumables primary action during combat, free outside. Weapon swaps primary in combat/free outside; armour only in cleared rooms, guild free.
5. Compatibility applies to carry, collect, buy, transfer and equip. Daggers all; swords/axes/spears (one/two hand) Barbarian/Dwarf/Elf; hammers Barbarian/Dwarf; bows Barbarian/Elf; staffs Wizard; shields and light armour first three; heavy armour Barbarian/Dwarf; robes Wizard; most rings/amulets all. Item-specific magical exceptions possible; only tested grip/animation combinations enabled. Weapon attack dice replace base; accessories/magic can modify crit, defence, max HP, enemy/element damage, healing, movement. Exact balance pending.
6. Ordinary locks: matching single-use key any hero, Dwarf 100% lockpick no tools, Wizard learned unlock spell 2 uses per quest 100%; unlock+open one primary. Story/key-exclusive locks override. Search reveals chest traps; Dwarf 100%, Wizard 75% disarm. Failed disarm or opening trapped chest damages and ends turn, remains closed/trapped until disarmed. Disarm permanent. No durability or repair. Immediate identification and comparison green/red/neutral. Rarity common grey, uncommon green, rare blue, epic purple, legendary gold; quest red.
7. Fallen hero drops equipment/backpack at death square; surviving eligible heroes recover primary in combat/free when clear. Unrecovered items lost at quest end; essential items recoverable; shared gold unaffected. Successful quest resurrects full HP with missing starter equipment; recovered items return. Health/spells replenish next quest, consumed potions/scrolls do not. Continue exploring before escape; uncollected loot lost on completion.
8. Guild and optional secret merchants have distinct 3D environments, direct shop UI. Secret merchant hidden behind search-discovered door, may require special chest key (no bypass), optional. Specialists buy relevant items at provisional 50–70% retail. Basic stock permanent; discovery AND progression unlock equipment, shared party discovery subject to class restrictions. Occasional undiscovered rare/legendary offers; story-exclusive legendary never sold. Common unlimited, uncommon limited, rare/epic very limited, legendary one per refresh; exact quantities pending. Refresh only successful quest completion, no visit/reload/restart reroll. Multiple identical legendary copies possible.

### Actual r test scope and limitations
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

## r.36 — Frozen rules precedence (16 December 2026)
The 92-question review supersedes conflicting earlier rules. Implementation remains incremental; this section is the design target, not a claim of completion.
- Base attack 3/2/2/1; defence 2 with armour, 1 without; unarmed attack 1. Equipment bonuses add, permanent attack/defence cap 8. Wizard offensive spells use own dice plus staff/accessory bonuses. Starter equipment has zero bonus, no starting shields. Wizard permanent staff cannot be lost, sold, discarded or transferred; fallback when upgraded staff removed. Spellbook intrinsic model only. Unequipped weapons/shields must disappear visually.
- Hero attack .58, defence .50; enemy attack .50, defence .33. Damage max(0,hits-blocks); hero critical 10% after positive damage adds 1, no enemy critical. Bows 2–5 squares, unlimited ammunition, all intervening actors block; spears 1–2 orthogonal, clear path. Offensive magic passes allies, not enemies; no elemental resistance.
- One primary action and 2D6 movement, no diagonals; primary after movement begins forfeits remainder, free actions exempt. Local combat includes room/corridor or mutual clear attack range. Armour/accessory changes safe only; weapon/shield configuration one combat action. All heroes can carry any item, class restrictions on use only. Adjacent transfers combat primary, safe free, capacity validated first.
- Enemies individually alert via doorway LOS in Q1–6, room-wide Q7–12; hidden active enemies pursue last known location, search if lost; no opening doors. Allies/monsters may pass own side. Fixed DM roster, nearest reachable visible target, random ties, proximity order, searching last. All alerted enemies count for escape.
- Dwarf/Wizard disarm 100%/75%; failure triggers trap, ends turn, remains armed. Fixed unavoidable damage 1–3 provisional. Enemies trigger traps too; reveal only if witnessed. Search clear discovered rooms/corridors, one reveal/category/round, no loot/secrets/chests in single-square connectors. Known trap warning. Mandatory routes/locks solvable by any surviving hero.
- Shared essential keys/artefacts, separate inventory, no capacity/death loss. Backpack 12/16/20/24, stacks 3. Fallen physical possessions recoverable, unrecovered lost on success; permanent progression retained, resurrect with missing starter gear. Heal capped, no revive, max HP changes do not heal. +1 max HP after Q4/Q8. One accessory.
- Quest-start snapshot restored on failure/restart/abandon, no farming. Save RNG, stable autosaves after hero turn/DM/Guild transactions/completion, manual stable only, resume board. One campaign, triple confirm replacement. Fixed canonical names, no multiplayer assignment, no Mind, one difficulty, optional tutorial. All four start each quest.
- Twelve individual modular boards (supersedes master board), linear unlock, no replay, all mandatory objectives and alerted enemies defeated, discovered exit adjacent deliberate confirmation, all survivors escape together. Guild accessible after finale. Bosses one special ability reusing mechanics, fixed encounter stats, no adaptive scaling. Narrator 3D menu/intros/closings/finale, voice-only dungeon lines, final scene auto once with replay.
- Shared quest rewards, specialist resale 50% rounded down, buyback until quest entry, refresh only successful completion, discovery OR progression unlock, no durability. Atomic capacity-checked purchase/equip. All learned spells available, limited uses spent on commit, replenish between successful quests, duration completed DM phases, distinct effects stack identical refresh.
- Full visual scope retained; four-day target not guaranteed. Individual prices/stats/loot/boss abilities delegated for balancing.


## r.37 correction
Starter gear: Barbarian and Elf basic swords, Dwarf basic axe, no starter shields. Safe pressure plate inspection is free; lever activation is a primary action. Splash artwork deferred to final visual styling.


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
- The existing story narration precedes the first main menu. Later quest briefings retain the existing flow.
- Menu pauses frame updates and dungeon ambience and blocks turn input. It may be opened only when a current action, attack, movement, trap, roll, narrator or transition has finished.
- Three manual slots plus one automatic checkpoint, stored on the current browser origin. Manual slot overwrite and replacement of the active campaign on load require confirmation. Existing slots survive New Campaign; new campaign clears current campaign and autosave only.
- A safe checkpoint stores quest/entry identity, active actor, exact turn and remaining movement/action state, hero/enemy statuses and positions, explored cells and rooms, doors, discovered objectives, traps, chest state and inventory, spell uses, played narration and history. Existing quest-era inventory saves cannot supply lost exact combat state retroactively.
- Quest-clear stats are written when the reward transaction completes; percentage denominators are the recorded encounters and chests of completed quests plus current recorded quest, not unseen future content. Older saves with no archive display a missing-historical-data notice.
- Keep the tested 5,000 gold on legacy test saves. A fresh campaign must earn gold normally; no new 5,000 gold grant.
- All required five anchors of Quest 12 must be destroyed before final defeat, then gather surviving heroes and escape; award the completion reward once. Only then set completedQuest=12 and activeQuest=0 and enter campaign-finale.html. Play existing campaign_finale narration with Malachar cinematic and existing victory score; on completion offer Return to menu (Raven’s Hollow), preserving party inventory and progress. The finale itself is implemented but Q12 completion trigger is pending.
- Texture continuity: one consistent room wall/ceiling masonry selection; deliberately different materials (wood, metal, columns, insets and plinths) retain their styles. Map-specific palettes are assigned per room, not randomly per tile.



## Version 0.8.0.2r.63.23 — Quest 4 campaign integration (development, 23 December 2026)

The approved Campaign Bible V2.1 remains the authority for later chapters. This update is a source checkpoint, not a validated release of all twelve quests. Older dated entries below are historical: where superseded by a later rule or the approved Bible, the newer rule governs. The approved Q1–3 campaign and user-approved animations are not redesigned in this build.

### Implemented in source
- Quest 4, The Forbidden Knowledge, starts in the Vault of Forbidden Knowledge after the Guild Hall records Quest 3 complete. The previous expedition carries gold, equipment, backpacks and learned spells, while the new dungeon uses its own entry and save identity.
- The approved 889-tile, 15-room irregular vault layout uses solid furniture, room-specific texture palettes, secret walls and locked gates, varied ceiling heights and furnishings. There are 13 enemy actors, six caches and two traps.
- Use normal grid traversal, action economy, dice and combat. The bronze, silver and obsidian keys are protected objectives. Recover the Grimoire of Thaddeus and destroy all three Arcane Seals before the Sentinel gate opens; all living heroes may interact with seals. The enemy encounter contains the Sentinel and two guards. Defeat all alerted enemies before escaping.
- The Sentinel uses 11 HP, 4 attack, 3 defence, 2 movement; fragments use 4/3/3/2; cultists 2/2/1/3 and a 3-square magical attack requiring line of sight. Enemy actors take one turn only. Cultists currently reuse the Gravebound appearance and an adapted attack gesture with projectile effects; dedicated casting visuals remain pending.
- Search for the hidden merchant and optional treasure rooms; the current secret merchant offers a provisional small selection, not the final catalogue or animated dialogue.
- Gather all survivors within two orthogonal squares of the descent in the exit room. A clear route to the descent must exist; survivors move one at a time, then descend. The +400 completion award is committed once after the cinematic. Failed save or blocked route does not advance the campaign. Truthseeker is recorded as learned; its functional spell effect awaits the next quest runtime.
- Individual quest ambient, boss and victory audio cues are assigned; the boss theme is gated by discovery and introduction, and stops once the encounter is cleared. Existing Guild Hall music is independent.
- Progress in the Guild shows the +1 maximum HP milestone after Q4 (and the approved +1 after Q8); next quest runtime must enforce these maxima and restoration rules.
- Raven's Eye is a protected unique find, using the ancient-eye model; its reroll effect and full ring/amulet separation remain pending.
- Shared menu has autosave plus three local manual slots, active quest identity, progress, display/audio settings and original gilded styling. Slots are not cloud saves. The finale page exists, but Q12 is not yet implemented or connected to it.

### Validation and pending work
Automated tests pass for actual host startup with mocked graphics and actors, geometry and gate state, key interaction and safe save/restore; isolated objective progression, escape prerequisites and reward idempotence; Guild Hall entry and save envelope; actual Sentinel rig retargeting (walk, rising strike and death). Full WebGL, phone layout, audio and visual combat/grounding are **not yet verified**. Quests 5–12, their authored mechanics and the final full playthrough remain outstanding. Q4 first hero ability activation and other later item effects must be audited against Bible V2.1 before release. Do not use unvalidated chapters when producing the final public player manual.

# V63.24 controlling supplement — 23 December 2026
This is an integration checkpoint, not production approval. V63.23 remains preserved. The campaign graph now has runtime chapters 1–8; 9–12 remain unimplemented in this checkpoint.

| Quest | Title / location | Rooms | Traversable map cells (before furnishings) | Enemies | Completion gold |
|---|---|---:|---:|---:|---:|
| 5 | The Broken Forge / Emberheart Foundry | 15 | 1197 | 18 | 475 |
| 6 | Beneath the Black Water / Blackwater Cisterns | 16 | 1364 | 17 | 550 |
| 7 | The Warlord’s Stronghold / Skullreach | 16 | 1446 | 18 | 625 |
| 8 | The Fallen Sanctuary / Sanctuary of the First Light | 18 | 1739 | 20 | 700 |

Authored orthogonal room graphs with non-central entrances, rectangular chambers, dead ends and loops. Room-consistent material palettes and varied ceilings, furnishing collision and hidden gates. Q5 hammer and shard; Q6 keys, drain and shard; Q7 spoils and scroll; Q8 four shrine interactions and shard. Mandatory objectives are never contingent on a random clue. Boss gate requirements are checked before opening; defeat boss and guards, eliminate alerted enemies, complete objectives and gather living heroes at exit. Cache rewards are held by the existing chest inventory system. Quest transition carries gold, bags, equipment and learned spells, then starts rested; +1 max HP tier retained. Completion gold is idempotent. Save snapshots include discovered keys, objective state, doors, boss phase and telegraphs. Q8 records a new HP tier for the following Guild view.

Boss mechanics: Q5 marks adjacent squares on second boss turn then resolves on third, replacing ordinary attack; Q6 marks a target pool and resolves on following boss turn, replacing ordinary attack; Q7 half-health phase changes attack/defence and axe; Q8 shrine-linked shield drops after fourth shrine. Marked hazards cause one point on resolution if a hero remains. Frozen boss skips turn. The exact animations, death reactions, balance, and phone performance need live testing. Boss graphics currently reuse existing rigs (Orc or Gravebound) for the Forgemaster, Wraith and Saint pending purpose-built approved models. Throgar uses an Orc. No new licences assumed, no unapproved armour files included.

Known gaps: full advanced ability use and Soulcall revival, unique accessory and armour effects, Forgemaster's Plate guaranteed reward (currently optional cache), separately collectable sacred relic models, and bespoke late boss art are still pending. Q7 ability and Q8 Soulcall records are progression data, not a claim the mechanics are available. Campaign Bible V2.1 remains the source of intended rules. No final release or production playthrough claimed. Existing approved earlier gameplay, controls, UI and audio remain inherited; not regress-tested on a physical device in this checkpoint.

# V63.25 controlling revision — the full campaign route
23 December 2026. Supersedes the V63.24 statement that Q9–12 are unavailable. All twelve quests now have connected runtime entry, exit and progression. This is an integration checkpoint, not a release certification.

| Quest | Title / location | Rooms | Grid cells before furnishings | Enemies (maximum) | Completion gold |
|---|---|---:|---:|---:|---:|
| 9 | Where the Earth Breaks / Shattered Depths | 19 | 1846 | 19 | 800 |
| 10 | The Kingdom Below / Court of Fallen Kings | 19 | 1966 | 20 | 900 |
| 11 | The Last Seal / Obsidian Gate | 20 | 2027 | 22 (20 initial, 2 potential summons) | 1000 |
| 12 | The Hollow King / Heart of Oblivion | 21 | 2286 | 21 | 1500 |

All use orthogonal room graphs, uneven room sizes, noncentral entrances, branches, loops, dead ends, furnishing collision, themed consistent room surfaces, optional secret caches and locked progression. Q9 and Q11 have secret merchants. Q9–12 begin with hero max life 10/9/8/6 (Barbarian/Dwarf/Elf/Wizard). The existing turn, roll, movement, action, spells, traps, inventory and merchant mechanics remain in force. Guild progression begins the next quest rested and carries acquired gold/equipment/spells. No automatic grant of missing mandatory relics. 

- Q9: Quarry Key and Gatekeeper’s Keystone before Firstborn’s chamber; recover Shard of Eternity, defeat required enemies and escape. Firstborn at half life loses one defence die; next boss turn marks tiles within two orthogonal steps, resolution on following boss turn deals 1 HP to heroes still standing there.
- Q10: Royal Seals of Blood, Honour and Dominion gate Valdran. At half health Valdran discards the shield and changes to attack 6, defence 3. Clear encounter and escape.
- Q11: Obsidian Key gates the chamber. Three rites are mandatory for completion; while intact Mordrath has defence 6, after the last rite defence 3. At half health switches to ranged phase and summons up to two cultists at unoccupied boss-room positions, once only. All summoned enemies must be defeated if present.
- Q12: Entry needs Deathshard (Q3), Unbroken Shard (Q5), Shard of Sorrow (Q6), Shard of Faith (Q8), Shard of Eternity (Q9). Every anchor checks its own carried fragment; missing fragments prevent quest entry, anchor activation and invalid save restoration. Five anchors must be broken before the final chamber opens. Aldric cannot take damage while anchors remain. At half health attack 6, defence 3. Every third boss-turn cycle marks the two-square area and resolves next boss turn for 1 HP to heroes still on marked squares. Frozen enemies lose their turn, including hazard actions. Defeat Aldric and encounter, gather living heroes at the final exit. The final escape uses an outward route rather than a hatch descent.
- Boss and ambient music: unique existing cinematic ambient/boss/victory arrangement per chapter. Boss music begins after reveal narration; ends when all encounter enemies are gone. Victory track transitions back to ambient. Guild and epilogue use distinct tracks. 
- Completion: reward is credited once; the last summary opens the Malachar epilogue, with existing recorded narration, narrator camera scene and return-to-menu option. The read alternative preserves access when audio cannot play. The epilogue is replayable from the completed menu. The final completion flag, surviving party, anchor IDs and available recorded statistics persist. No quest 13. Older campaigns without archived statistics show only recorded quest totals, not fabricated totals.

Validation and limitations: route, locks, cache interaction, save/load state, reward idempotence and code-level boss phase tests passed. Routes are tested with enemies assumed defeated, and host geometry runs on CPU with mocked GPU, GLTF, DOM and audio. Real animation, touchscreen, FPS, actual asset placement, all combat and complete gameplay balancing remain to be verified. Firstborn/Aldric candidate rigs retargeted 22/21 tracks respectively in three tested clips, but their licence terms are not recorded and models are excluded; existing Sentinel/Malrik rigs are fallbacks. Valdran and Mordrath reuse existing rigs. The approved earlier chapters remain inherited, not re-playtested. Advanced hero abilities / Soulcall, several article models, accessories and remaining item effects are not fully implemented. Soulweaver offensive spell effect and Kingsbane bonus against Aldric have been added to the late shared host; bespoke visuals and live verification pending. Campaign Bible V2.1 is still the intended design, not proof all mechanics are live. Do not label this production-ready.

# V63.26 — shared menu and Guild Hall audio correction
The menu is a compact safe-area-aware centered overlay. Settings use two sections (Display and Audio), side by side in landscape. Progress is separated into Overview, Party (one hero at a time), Discoveries (six per page) and Quest log. Save/load preserves the same snapshot schema, slots and confirmations; no campaign reset or progression changes. Dialogs retain accessible keyboard focus and a usable fallback for exceptionally small viewports or unusually long item lists. Tutorial panels unchanged. The previously generated Raven's Hollow instrumental was recovered and encoded as a 78-second crossfaded loop. It starts upon Guild Hall arrival when allowed, retries on user input after autoplay blocking, follows the existing Music & ambience setting, ducks under merchant speech, and pauses when leaving or hiding the page. No new gameplay mechanics in this build.

Validation: shared menu state and save slot tests, audio lifecycle tests (mocked Audio), inline syntax, and Guild entry tests passed. Visual Playwright layout test included but not runnable locally because Chromium executable is absent; real iPhone Safari/Chrome visual fit and playback require confirmation. Existing previous-build limitations still apply.

# V63.27 controlling revision — Release candidate
23 December 2026. This section supersedes earlier implementation-status claims about ability records and Soulcall. The intended canonical rules in Campaign Bible V2.1 remain controlling; the live implementation is now:
- Q4 onward: Berserker Strike +2 attack dice (cap 8), Stoneguard primary action +2 defence through enemy phase, Fleetfoot after move roll before first step +3 movement, Arcane Focus +1 offensive spell die. Q8 onward: Unyielding automatic first enemy melee hit of at least 2 damage reduces it by 2; Hammerfall ignores one successful enemy shield and prevents movement during the next enemy phase on damage; Precision Strike +1 after positive melee damage; Spell Recall restores one spent Frostbind, Lifeweave or Ward of Light charge using the primary action. Ability usage and armed state are in live saves. Unyielding and Hammerfall interactions with special hazard actions require device testing.
- Q9 onward, if learned via Q8: Soulcall one use per quest; legal fallen ally on empty accessible death tile in range 2 and clear LOS, half max HP rounded upward, no action until next round. The corpse's possessions are not automatically returned.
- Fallen heroes drop physical non-starter possessions and backpack contents. Shared quest objects/gold remain safe. Adjacent living hero can recover in Inventory or through Interact where no enemy interaction takes priority, using available bag slots/stacks. Recovery in combat costs the current primary action; otherwise free. On successful escape unrecovered items are discarded, fallen/revived heroes receive missing starter gear for the next expedition. Defeat retries immutable starting state (manual slots preserved). Test recovery from multiple deaths and Soulcall on device.
- Intro and closing narration for every chapter, campaign welcome before Q1, existing story cue register and scores carried in the update. Distant screams rotate quietly during exploration, generally within two active minutes; no competing narration or boss soundtrack.
- Production game hides development controls and redirects standalone labs, preserving runtime asset paths. Normal economy tier restrictions apply, no test stock grant. Old test saves retain existing currency. Missing decorative chest animation/merchant preview is no longer a hard gate.
- Verification: static and mocked runtime tests are not physical-device sign-off. Bespoke late models, some unique equipment and late spell effects, optional campaign-wide side arcs and complete combat/animation regression remain outstanding.

## V63.28 — equipment, spell and asset integration
The common campaign-balance module applies the Bible V2.1 accessory rules for Undying, Moss Agate, Seven Colours, Sunward, Silver Diamond, Amethyst Signet, Heart of the Mountain, Arcane Talisman and Elowen's Promise. Shadowweave has a 20% evade chance; Shield of Ashenreach's full-block chance is checked before fatal protection. Positive melee damage can receive Sunward and Gauntlets bonuses. Oathbreaker ignores one defence; Silverbane uses 25% critical chance. Windstriders adds two squares on a 25% movement roll. Mantle extends limited spell charges by one except Soulcall and Wrath. Guard Sallet adds one defence die and occupies a separate helmet slot for physical heroes, not Wizard. Max-health bonuses do not heal on equip; health is clamped on inventory persistence. Potion healing includes Moss Agate and respects current maximum. Elowen's Promise is a once-per-quest self heal via Abilities on later quests. Fatal protection here applies to ordinary enemy attack resolution; other sources require dedicated regression testing. New item use/fortune/defence flags persist in live save.
New spell actions: Purging Flame (2 dice, +1 against undead), Stormweave (3 dice, 1 die against up to two adjacent discovered legal secondary enemies), Shadowstep (up to 3 legal discovered steps, no occupied/trap/blocked cells), Fortune's Whisper (reroll up to two missed dice on next timely attack), Truthseeker from Q4 (existing eligible hidden gate/trap, no use if invalid), Wrath of the Ancients (5 dice, 2 secondary dice). Secondary spells exclude story bosses to preserve phases. Soulcall remains the Q8 reward and Q9+ revive; Q11 completion awards Wrath if not learned. New effects use existing visual/audio cues; individual clip/FX polish is not signed off. Merchant offers follow the provisional chapter gates/prices in the Bible. New item previews are not equivalent to fitted animated wearables. New Q6 and selected Q10/Q12 models share the existing actor runtime and retain encounter stats and routes. Gate decoration does not change logical locks. The full campaign remains a release candidate requiring live mobile validation; optional side arcs and remaining item-specific effects/visuals are not claimed complete.

## V63.29 — licensed gateway dressing and equipment previews
The user confirmed asset licences on 23 December 2026. Blue-and-bronze sculpted boss gates dress Quest 4 and Quests 6, 8, 9, 11 and 12; weathered brown gates dress Quests 5, 7 and 10. All boss entrances, including both entrances where present, retain the original logical locks, tile collision and gate-lift timing. Ordinary gates, secret wall appearance, map geometry and already approved Q1–3 environments are unchanged. A themed masonry header fills the space above the fitted gate on successful asset load; the original functional gate remains if the model fails. Source attribution is recorded separately.

Armour, robes, helmets, gauntlets, rings and other wearable upgrades are deliberately **preview-only** for the 3D presentation: they display in the merchant and inventory, and their equipped stat/ability effects apply. They must not be mounted to active hero rigs. Existing weapon/shield visuals are unchanged. Nordic War Helm (Uncommon, Barbarian/Dwarf, +1 defence die, Hadrik 125g starting Q3), Azure Helm (Rare, Barbarian/Dwarf/Elf, +1 defence die, once per quest reduces positive incoming spell damage by 1, Gilded Stranger 260g starting Q4) and Knight’s Visor (Epic, Barbarian/Dwarf, +1 defence die, once per quest reduces positive incoming melee damage by 1, Hadrik 420g starting Q7) are live catalogue/preview entries. They occupy the existing separate helmet slot. The Azure and Visor flags are independent and persisted with other per-quest item uses. If another mitigation prevents all damage, the helmet charge is retained. Wizard cannot equip these helmets. Forgemaster’s Plate now has its dedicated preview (+2 defence dice, Barbarian/Dwarf, existing reward unchanged). No new fitted wearable meshes.
Static and mocked route/host tests Q4–12, equipment purchase/compatibility and mitigation tests passed. Device appearance, fitted gateway lighting and actual mobile combat remain unverified. Existing save format is unchanged. This overlay requires V63.28 and retains existing HTML build labels; the common balance library records release 63.29.

## V63.30 — board ceiling and large dice pool correction
Quest 4 and all later quest room builders now batch roof meshes separately from walls/floor and retain references to the actual attached roof batches; board mode hides only ceiling geometry, first-person mode restores it, and existing fog, room visibility, routes and fixtures are preserved. The shared 3D dice overlay obtains the requested pool count directly instead of relying on a six-option select that rejected seven/eight; it retains the existing physical dice animation and predetermined combat faces. The normal campaign combat cap remains eight; support for a larger incoming pool up to twelve is defensive compatibility, not a gameplay buff. Zero combat dice finish immediately. Attack resolution, probabilities, defence, gear bonuses and save schema unchanged. Stormcleaver is canonically an Epic two-handed weapon (+4 attack dice; seven for the Barbarian before other bonuses); a shield should be stowed on equipping a two-handed weapon. Verify the reported shield state on device. The current changes do not modify existing equipment slots or saved inventory.
Validation: CPU geometry/route tests Q4–12 verify attached and hidden roofs, restored roofs and visible masonry; the actual overlay message handler/launch was exercised with mocked physics and graphics for 1–8 dice, 9/12 and movement/zero. Physical mobile rendering and timing still require confirmation. The V63.30 overlay requires V63.29; original HUD HTML labels and dice URL retained to keep the patch small.

## V63.31 — board utilities, corner geometry and inventory stability
- The Room names control remains on the board-view utility row; it temporarily shows names of revealed rooms (three seconds), without revealing unexplored rooms. First-person controls are unchanged.
- Quest 4–12 perpendicular wall-base trims are split at intersecting corners to eliminate coplanar surfaces; walkable squares, door logic, room layouts and ceiling switching remain unchanged.
- Item previews in every quest are confined to their designated viewport, do not intercept touches, reuse a single preview renderer per quest, and clean up when replaced or closed. A preview failure must not prevent item management. Gravecleaver and Stormcleaver are correctly described as two-handed swords, not axes; combat stats and equipment rules are unchanged.
- Automated geometry, route, save round-trip, preview lifecycle and syntax checks passed. Real-device verification of the reported corner flicker and inventory lock remains required. Compatible with V63.30 saves.

## V63.32 — enemy death contacts and moving highlights
- Every campaign combat runtime performs an exact final world-space contact pass on the visible deformed body surface of a dying enemy after rig-specific corrections. The
  lowest body point is placed on the local floor, independent of enemy scale or pose. Weapon grip corrections run separately; a penetrating weapon is corrected without lifting the whole corpse.
- Calibrated enemy retargeting uses the original death clip's joint directions to reduce incorrect fall orientation. Existing hero moves, skeleton-specific adjustments, damage, grid occupancy and defeat rules are retained.
- Combat and board marker centres follow the visual actor's foot midpoint (visual pivot or model root fallback); rings stay flat on the floor and retain existing fog and visibility rules. Target indicators follow the selected character, not a stale tile.
- Applies to melee, magical, trap and restored enemy death poses in all twelve quests. The change is visual only and requires no saved-game migration.
- Verified 104 sampled floor/marker cases against real Sentinel, Fragment, Blackwater Wraith and Ashen Revenant skinned geometry, including synthetic falls and available native animations; all four runtime source paths, script syntax and Quest 4–12 mocked host boot/save regressions passed. The full retargeted animation library and real mobile rendering still require playthrough confirmation.


## V63.33 — room-local interactions, QA route selection and combat presentation (23 December 2026)

- Combat locks chest opening, searching and non-combat equipment changes in the relevant room only; combat in another room does not prohibit a hero's otherwise legal action. Connecting passages no longer count as one dungeon-wide room. Dormant, inactive enemies do not impose the room-clear restriction. Normal adjacency, lock/key, trap, primary action and end-of-turn rules remain. Escape requirements are unchanged.
- Quest 4–12 furnished scroll tables have optional Read scroll interactions. Stand beside a table in a clear room on an available hero turn; reading is free, does not grant loot or fulfil required objectives, and adds the text to that quest's journal. Main quest journal items retain existing action/collection rules.
- Temporary Quest selector permits a fresh isolated test of quests 1–12. Quest 1 is a fresh start; later quests copy the last recorded campaign loadout and gold where available, with earlier mandatory Crown fragments populated and starter spells available. The test session uses separate tab-local storage for all local save operations, including manual slots. Return to campaign discards QA data and resumes the original saved page. Remove selector before release. No actual quest completion or rewards are granted to the real campaign.
- Guild Hall Begin Quest button is a compact gold primary action.
- Wizard projectile outcome presentation: attack success connects; a defended attack disperses on contact; a zero-success miss passes laterally beside the enemy and dissipates approximately two tiles (four metres) beyond the target, or earlier when encountering solid terrain. Existing dice, damage, spells, and turn rules are unchanged.
- Living enemy reaction animation is grounded using existing sole/ankle contact logic after mixer poses; prior enemy death and highlight contact rules retained. Automated tests verify wiring and rule paths; visual device testing is still required.

## V63.36 — interaction camera, floor contact and furnished dungeon pass (24 December 2026)

- Before disarming a floor trap, including while standing on the marked square, the first-person camera looks down and holds the view; existing Dwarf examination and Wizard casting cinematic then play. Chest-trap disarming now uses the same inspection. Busy state and existing disarm rates, damage, primary-action use and sounds are unchanged.
- All Quest 4–12 concealed gate reveals request the active hero's camera before the opening sound/motion. A short turn/board-to-first-person transition precedes the original timed wall animation, and interactions stay locked until the animation and viewing period end. This applies to the shared search/reveal path, including Truthseeker. Earlier quests retain their existing fireplace/slab/hatch inspection and animation. Secret doors are not traversable until the motion completes; discoveries, routes, spell charges and required objectives are unchanged.
- The Dwarf's attack contact samples the full deformed body in addition to foot references, including the lower strike. All enemy death paths re-ground the final pose after the last pose change and pending-death transition. Sentinel and Fragment final horizontal poses additionally seek a modest roll/pitch that brings torso armour nearer the support plane, without allowing the mesh to penetrate. Living Sentinel contacts use actual foot geometry. Gear contact remains separate and markers remain projected onto the floor. Gravecleaver is oriented handle-first with a 16% hilt grip offset, using the longsword visual profile for all eligible wielders. Stats are unchanged.
- Quest 4–12 chests use the previously approved animated chest model from Chest Lab V1, supplied locally in this update. Each chest has an independent pose driven by its own saved open state and shared cached geometry. The existing fallback is retained only if asset loading fails. Rewards, locks, traps and loot persistence unchanged.
- Every new Quest 4–12 torch is mounted against a real exterior wall face (including corridors). Placement favours nearby chests, journals/scroll tables and discreet nearby secret approaches, but is not a reliable secret indicator. No mount on open passage edges, portal flanks or wall-niche tiles. The supplied torch model is mobile-reduced; point lighting and existing flicker remain. Decorative empty armour uses the supplied petrified knight statue with a metallic material treatment, on the existing plinth; no wearable mesh is fitted to playable heroes and no equipment statistics are changed.
- Automated regression: all nine later quest route and mocked-host boot/save checks, isolated quest selector, room-local rule and projectile tests, 104 sampled real skinned body/marker contact cases, actual supplied GLB geometry and chest lid animation, all later quest wall-face placements and delayed gate cue/collision checks passed. Real-device pose quality, mobile performance, appearance and end-to-end playthrough still require confirmation. No save schema change; install over V63.33.


## V63.35 — Campaign-wide death contact and dice warmup
- All heroes and enemies use the shared death contact solver for combat, fatal traps and restored corpses, including final pose checks. Existing animation choices, limb corrections and combat rules remain unchanged.
- The lowest deformed body surface is the ground support: feet during upright stance, then limbs/body as the fall reaches the floor. Final horizontal bodies receive limited support-plane adjustment; no arbitrary height clamp. Native weapon/book skin weights and detachable held equipment are treated independently; equipment must not lift the body. A grip-preserving rotation is attempted first, with equipment-only correction if required. No board tile or logical movement changes.
- Missing compatible death animations use an available death clip first, then a procedural fall only if none exists. Revivals reset corpse pitch/roll.
- The quest startup splash warms the dice overlay, movement/combat face textures and renderer. The same hidden overlay is reused for later rolls, with existing dice outcomes, audio and success display unchanged. A bounded failure path preserves the existing logical roll fallback.
- Validation: actual geometry from Sentinel, Sentinel Fragment, Blackwater Wraith and Ashen Revenant; synthetic Wizard-like skinned staff contact; all host entrypoints and dice request counts. Wizard's original Draco-compressed native animation could not be decoded in this offline execution environment; physical mobile review remains required.


## V63.36 — Actual decorative suits of armour
All armour-display slots use the supplied knight statue's optimized mesh directly, with its source base-colour artwork baked into vertex colours. The actual 26,000-triangle geometry is embedded in a reusable module. It has no asynchronous GLB, texture-image decode or separate furnishing file dependency. No block mannequin remains in the armour branch, even if every external model loader fails. Original stone plinths, tile placement, rotations, collision and quest progression remain unchanged. This is decorative armour only, not equipment worn by the heroes. Tested all armour slots in Quests 4–12 (Q4: 11, Q7: 14, Q10: 18, Q12: 4). The precise cause of the deployed GLB load failure is unknown; this removes that dependency. Original normal-map detail is not included in the embedded lightweight mesh.

## V63.37 — campaign environmental furnishing pass (24 December 2026)

- Quests 1–3 keep their established layout. Quests 4–12 have one room each with a wall-mounted door-knocker row: 5–8 maximum, centres 2.5 m above the floor and 4 m apart along a continuous wall. Actual counts: Q4 5, Q5 6, Q6 5, Q7 5, Q8 5, Q9 5, Q10 6, Q11 5, Q12 7. These are scenery, not interactions. Torch placements exclude their wall faces.
- Existing secret gates in Q4, Q7 and Q10 carry fitted fireplaces and backing masonry; both move together using the existing downward secret-gate animation and grinding cue. No new secrets, altered locks or changed reward conditions.
- Individually separated and scaled stone statues use existing furnishing footprints and available room height. Lion statues, hanging cages, a workbench, broken pillars, a cracked mirror, church pews, barrels and some lanterns replace or enhance reserved décor slots. Tables in dining/guard/kitchen/quarters use the prior supplied tavern table with goblet and candle holder. The newest supplied dining scene needs an unavailable Draco decoder and is retained as source, not shipped as a nonloading model.
- Smaller ceremonial thrones, at most one per quest: Q7, Q8, Q10. The large throne is exclusive to Q12; its 2x2 solid footprint is at (42,1), (43,1), (42,2), (43,2) in the final chamber. Existing routes and all objective/cache/exit tests passed after this collision change. Other new floor furnishings substitute existing solid tiles; wall decorations and lanterns do not create new blocked routes.
- Model files are locally packaged; geometry was checked for finite dimensions with the existing glTF parser. Mobile textures reduced in size. Existing animated functional chests remain unchanged, as do armour preview rules. Do not interpret unused chest, stair, shackle, architectural ceiling or other unintegrated assets as implemented. No actual iPhone render/playthrough was performed.
- Q7 and Q10 use a supplied portcullis at selected existing key-operated gates; gate readiness and retracting animation are unchanged.

## V63.38 — boss visual diversity (24 December 2026)
- Q5 Damned Forgemaster uses the supplied rigged Stone Guardian, warm forge-darkened material, 2.35 m target model height, and the existing Warhammer equipment definition. It uses the calibrated reversed-Mixamo biped retarget, gear grip, floor-contact and highlight paths. Its former Orc model is a load/rig-validation fallback. The encounter's variant, HP, attack/defence dice, movement, terrain, phase rules, rewards and weapon definition are unchanged.
- Q9 Firstborn of Stone and Q12 Aldric the Hollow now have their previously configured dedicated optimized GLBs included in the distribution. Retain existing one-square footprint, equipment, boss rules and fallback models.
- No changes to normal enemies or to Q1–4, Q6–8, Q10–11 boss rules. Golden Warrior (native melee animations) is a promising candidate for a later named knight boss, subject to compressed asset decode, gear, shield-phase and grounding validation. Unrigged models are not substituted for combat-ready characters.
- Verification: actual skinned meshes loaded with texture images omitted for headless validation; 15 required skeletal mapping checks per rig, 26 simulated fall/contact samples per model, ring and isolated gear contact checks. Q5–12 objective/route/restore checks pass. Full combat playback, final appearance, native texture decoding and weapon grip on physical mobile devices remain unverified.

## V63.39 — Lord Valdran's dedicated knight (25 December 2026)
- Quest 10 Lord Valdran uses the supplied Pedro Bento Knight as his unique visual model, with a 2.10 m standing target height measured in the evaluated idle pose, not his compressed bind pose. The original Malrik rig remains a load/validation fallback. Native sword idle, in-place walk, two attacks, block, two hit reactions and two in-place death animations replace generic retargeted motions for this knight. The model retains 70 bones and 53,762 triangles, reduced to about 11 MB with compressed textures and only nine necessary clips.
- His original encounter definition stays intact (18 HP, 5 attack, 4 defence, 3 movement, sword, undead; phase two 6 attack and 3 defence with shield discarded). The shield remains separate runtime equipment; it disappears when the existing phase is triggered and remains removed after restoring a phase-two save. No additional rewards, enemies or changes to campaign objectives.
- Use the shared foot-weight contact path in standing movement and combat and shared deformed-body and independent gear grounding on death, with projected foot ring. Headless actual native motion check: nine clips at 13 samples each, including 26 death poses, plus ring/gear and Q5–12 route and restore checks. Texture decode, sword/shield hand alignment, full in-game combat and mobile performance still require visual playtesting.
- Supplied stylized Orc meshes were too heavy and unrigged; Executioner rig has missing referenced textures; two idle FBX assets have source/provenance indications of pre-existing game assets and are held back pending confirmation. No unverified replacement or placeholder added.

## V63.40 — new inventory and dungeon assets (25 December 2026)
- Three supplied medieval keys (classic brass, bronze padlock and ornate gold skeleton key) are split into individual models and assigned stably to existing key locations across Q4–12. The visible pedestal and pickup preview use the same asset. The car key and hex tool are excluded. No key IDs, gate requirements, costs, locations or rewards change.
- The Ring of the Undying uses the supplied ruby ring, reduced from 1,967,932 to 26,000 triangles. Windstriders use the supplied footwear geometry with an original dark leather material because source textures are missing. Both are inventory and merchant previews only; neither is attached to playable character models. Their existing effects remain unchanged: once-per-quest survival at 1 HP and 25% chance of two additional movement squares, respectively. Equipment never changes character clothing or armour mesh.
- Q8 Shrine of Faith's existing hidden passage (gate17, 57,23) uses the supplied sacrificial altar as its facade, standing against the closed moving masonry. The entire assembly retracts downward using the existing secret door animation, grinding audio and search trigger; all route, lock, discovery and reward logic is unchanged. The altar is scaled uniformly within the gate's width/depth clearance.
- Q11 hidden crypt, existing sarcophagus at (4,34): supplied unrigged ghost appears as a translucent hovering apparition. It is visual atmosphere only, not an enemy, interaction, objective or loot source; existing sarcophagus collision is retained. No new combat logic.
- Pharaoh asset held pending provenance (internal rig name alu_magraton_body.nx3); monster has 63 bones, textures supplied, no animations and a nonstandard digitigrade rig needing dedicated combat/contact validation. Neither is shipped as an enemy. No arbitrary replacement of model assets or enemy rules.
- Automated real geometry load (texture image decoding stubbed), all Q4–12 key placements, gate clearance and apparition hook, and Q5–12 campaign objective/route/restore checks passed. Physical mobile appearance and performance still require verification.

## V63.41 — campaign completion mechanics and Mordrath (25 December 2026)
This entry supersedes earlier contradictory development notes. V63.41 is an incremental release candidate over V63.40, not a standalone game or final sign-off.
- Q11 Mordrath the Soulbinder has a dedicated supplied Shadowkin Mage GLB (16,026 triangles before export, CC-style humanoid rig, approximately 3.5 MB optimised model, 1024px maximum intended texture dimensions). Saint of Ashes retains Gravebound. Mordrath uses the existing sword, grid footprint, 17 HP, 5 attack, 6 protected defence, 3 movement, ritual reduction, ranged/summon phase and victory logic. Character Creator semantic mapping, shared retarget and independent gear/body grounding are configured; original Gravebound load fallback remains. Two additional candidates were not included: Blue Sentinel provenance uncertain; Reaper non-biped/provenance uncertain.
- Equipment now has independent ring and amulet slots across the five production hosts (Q1, Q2, Q3, Q4, shared Q5–12) and guild. Ordinary equipment compatibility, two-handed restrictions, capacity, equipped stats, preview-only armour/clothing and same-room combat rules remain. Legacy single accessory is migrated by item identity on startup, checkpoint restore and guild transactions. A legacy ward charge is mapped to the previously equipped item. Ring and amulet max-HP benefits stack; Seven Colours and Arcane Talisman have independent once-per-quest mitigation charges, preserving unused charges if damage is already zero. Item descriptions are displayed in inventory.
- Raven's Eye: because the current room-search system is deterministic rather than a probabilistic optional-secret roll, its original failed-search reroll is implemented as a once-per-quest refund of an unsuccessful legal room-search action and remaining movement. No reveal without an existing eligible discovery, no automatic success, no combat/locked-door bypass. The charge is persisted. A different random-search mechanic would require a separate gameplay decision.
- Earthsplitter: positive melee damage has 25% chance to stagger a living enemy (no movement in its next DM phase, may still attack from legal reach); saved with actor state. Legendary weapon bonuses for Earthsplitter/Oathbreaker/Silverbane/Kingsbane/Gravecleaver corrected to +4 attack dice; Stormcleaver remains +4. Soulweaver is +1 offensive spell die, not the generic legendary +4. Brotherhood's Shield can absorb 1 damage from a positive hit against an adjacent living ally on a 25% successful roll, once per round per wearer; no recursion, at most one shield per hit. Ring of Undying survival protection applies to floor/chest trap damage as well as ordinary hits and applicable boss hazards.
- Forgemaster's Plate is awarded at successful Q5 completion even if the optional cache was missed. If already held from an older save, no duplicate; if both eligible heroes' bags are full it is reserved and automatically delivered when a Barbarian/Dwarf backpack has space in the guild. Gold reward unchanged. The previous optional cache retains its gold but no longer supplies a second plate in fresh Q5 runs.
- Automated checks: actual new GLB rig mapping and finite bounds, 26 synthetic skinned death/floor samples and marker centre; Q5–12 route, lock, objective, cache, escape and reward-once tests; serial mocked production host boot and save/phase checks Q5–12; Q4 flow, guild score, save envelope, item migration/stacking, reward reservation and 131 script syntax checks. The shared runtime's actual original FBX action packs are not in this incremental source workspace, so full real-clip retarget and sword grip/mobile validation remain necessary.
- Audio/reference audit: all 24 quest introduction and completion story files present, all 170 story-index entries present; 12 boss and 12 victory tracks, 11 later ambience tracks and Guild Hall music present. Q1 ambience and 376 non-story voice-index entries (ambient/equipment/merchant) are not in the local overlay source; earlier complete deployment must retain inherited assets. This is not a claim that those deployed files are missing or that every spoken cue is audibly verified. Preserve earlier asset folders when uploading the overlay.
- Testing quest selector retained deliberately until the full playthrough is signed off. Optional cross-campaign secret side arcs remain optional/deferred, not a campaign completion prerequisite. Final release cleanup and consolidated illustrated manual still await sign-off.

## V63.42 — Full-screen player handbook and print edition (25 December 2026)
- Shared campaign Menu → Settings → Player guide launches a same-origin full-screen handbook inside the existing paused menu, with a linked contents index, previous/next navigation and Main menu return. Opening the guide neither changes quest state nor performs additional save writes; returning to the main menu leaves gameplay paused until Resume.
- The player-facing guide is distinct from this comprehensive rulebook. It covers the introductory turn, controls, heroes, combat dice, spells, movement, traps, searching, equipment, progression, guild, saving, permadeath, quest completion and spoiler-light enemy archetypes. The print edition is 20 logical A5 landscape pages. The in-game guide and print edition are derived from the same manuscript; no gameplay balance or rules are changed.
- Art uses existing approved hero portraits and Raven's Hollow splash art plus newly commissioned concept-style enemy illustrations. They are archetypes rather than exact renders of every rig or named boss.
- Static assets, all menu links, scripted return-to-menu and responsive CSS audited; JavaScript mock DOM tests pass. Actual iOS/Android viewport testing and full campaign playthrough remain pending. This is a source overlay for V63.41; existing assets and save data must be retained.

## V63.43 — Quest 4 deployment repair
No gameplay rules changed. All Quest 4 source dependencies are included in the repair overlay and use a consistent V63.43 URL cache key. On module load failure the boot screen reports missing/unreachable modules, HTTP status or invalid script MIME type. The original Quest 4 lab-named directory is production-critical. The existing save keys, entry IDs and quest data are unchanged. Local ES module graph import, Quest 4 runtime and DOM/GPU/animation-mocked production host checks pass; the live deployed site and mobile browser have not been verified.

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
