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
