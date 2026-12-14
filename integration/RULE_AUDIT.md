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
