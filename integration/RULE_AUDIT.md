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
