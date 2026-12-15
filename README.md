# 0.8.0.2n — spellbook test build
Replace index.html and hero-runtime-hud-v13.js in integration/. Existing dice-overlay.html unchanged.
Starting spells: Runeblast unlimited, 1 die, range 3; Frostbind twice, 2 dice, range 2, damage freezes movement for next enemy phase (AI pending); Lifeweave twice, +3 HP capped, self or living ally, range 3. Straight-line centre distance, diagonal casting allowed; conservative corner blocking; discovered targets only. One action, existing movement rules. Owned spell list in session state; campaign save and acquisitions pending. Target selection uses a list with coordinates, not board outlines yet. Frostbind and Lifeweave use native clips and calibrated anchors/colors but adapted Runeblast particle renderer, not exact lab effects. Healing camera requires visual testing.

0.8.0.2n.1: replace index.html only if v13 runtime already installed.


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

0.8.0.2o.3: replace index.html only. Runtime v15 unchanged. Numbered enemy turn diagnostics; device test required.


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


## 0.8.0.2r — treasure test instructions
Launch in landscape. Wait for assets. Use Test > Visit [chest] to place the current hero beside a fixture. Use Test > Clear enemies in current room if necessary. Chests > Open plays the lid animation; Collect takes the displayed reward, Next reward cycles uncollected items, Close leaves remaining loot. Revisit adjacent opened chest to collect later. Inventory shows party gold, active hero slots, test equipment, potions and adjacent eligible transfer buttons. Use potion to heal up to 3 HP; equip in a cleared room; discard requires confirmation. Test equipment does not change combat yet. Use Search in cursed chest room to discover trap, then Dwarf/Wizard Chests > Disarm. Refresh action via Test after search if needed. Bat chest starts locked; test key initially owned. Test panel also resets treasure state, adds gold, heals living heroes and clears active backpack. These are temporary developer shortcuts, not release gameplay. Treasure state persists separately on this device; normal dungeon progress is not saved by this feature. Reset treasure state for a fresh run. Test on iPhone and report model orientation, animation, UI, item collection, class restrictions and reload behaviour. No final release claims.
