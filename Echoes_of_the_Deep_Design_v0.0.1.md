# Echoes of the Deep — Master design record
Version 0.0.1 | 7 December 2026 | Concept stage; no playable build yet

## Approved direction
Original medieval dark fantasy; mobile landscape browser game, GitHub Pages repository bv-game/echoes-of-the-deep. Four original fantasy heroes (barbarian, dwarf, elf, wizard); no family photographs or likenesses. Personalisation through names, appearance options, equipment, crest and cosmetic dice. Solo and local pass-and-play. Persistent campaign, guild hall, shops and trophies planned.

## Visual direction
Realistic torchlit stone, warm amber and supernatural blue, ornate bronze/gold interface. Main menu artwork: four heroes facing viewer in battle-ready poses, viewed over a large enemy's shoulder. Gameplay HUD: hero portraits, health/mind, round and active hero, map, inventory, heroes, movement dice, attack, search, magic, item, end turn. No permanent logo or chapter title. Chapter intro overlay for 10 seconds then fade; early dismissal proposed. Tactical board: overhead physical-looking miniature terrain, grid, green reachable squares, gold route, hidden unexplored rooms. Both views share world state and geometry. Concept art is a target, not implemented graphics.

## Rules baseline
Entirely turn-based. Four heroes act before dungeon master monsters. Two D6 movement dice; orthogonal grid movement; one primary action per turn, before or after movement. Friendly squares traversable but not valid destinations; enemies block movement. Doors reveal rooms; searches consume actions; ranged attacks need line of sight. Starting attack/defence/health/mind: barbarian 3/2/8/2; dwarf 2/2/7/3; elf 2/2/6/4; wizard 1/2/4/6. Combat dice: three skulls, two hero shields, one monster shield per die; attack skulls minus appropriate defence shields determine damage. Numbered dice only for movement. Values subject to playtesting.

## Cinematics
Select target on board; roll attack dice in cinematic close-up; roll defence; play first-person attack or defence animation reflecting resolved outcome; return to board. Multiple animations by class, weapon and outcome; miss, block, hit, defeat. Full cinematic default, quick and board-only options proposed; skip without changing result. Board destination selection triggers first-person walking animation; manual first-person movement also supported.

## Proposed, not approved
Hero revival/death rules, shared gold, difficulty levels, experience, random loot, undo restrictions, save format, exact quest layouts, spell lists and equipment economy. Confirm or revise during prototype development. Three.js proposed; performance and graphical fidelity require device testing.

## Roadmap
0.1: three-room dungeon, corridor, doors, first-person movement, overhead board, pathfinding and movement dice. 0.2: refine visuals and mobile controls. 0.3: four heroes and turn engine. 0.4: monsters, combat dice and cinematic prototype. 0.5: treasure, traps, furniture and inventory. 0.6: complete quest. 0.7: persistent campaign and village. 1.0: tested campaign and polish. Roadmap is provisional.

## Version and recovery policy
Keep each playable release as a separate complete ZIP source snapshot with version number, changelog, asset manifest, and save schema. Retain GitHub commits/tags and independent copies. Keep latest master design plus dated revisions. Never assume conversation recall is complete; consult these records. No files uploaded to GitHub by assistant yet.

## Decision log
D001: Echoes of the Deep title selected. D002: four-hero turn-based party. D003: dual first-person and top-down views. D004: original fantasy portraits only; family likenesses rejected. D005: no persistent logo/chapter title; 10-second chapter intro. D006: physical miniature tabletop board style. D007: separate dice and first-person attack cinematics, then return to board. D008: retain separately versioned source builds and design records.

## Known issues
No executable build or device performance tests yet. GitHub Pages activation not verified. Mockup dice/paths are illustrative and do not override rules. Asset register and rules handbook to be expanded as actual assets and mechanics are implemented.
