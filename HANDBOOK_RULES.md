# Echoes of the Deep — living handbook rules register
Baseline: v0.6.2 | 8 December 2026 | Development reference, not final player manual.
Sources: v0.6.2 game.js, DESIGN.md, CHANGELOG.md, campaign configuration and agreed design discussions. Current rules below are source-reviewed in part; device verification remains necessary. Planned features are explicitly separated. Supersede outdated rules rather than silently merging them. Keep a copy with each release.

## 1. Party and turns
Four heroes; solo or local shared-device play. Optional player names. Base stats (attack/defence/HP/mind): Barbarian 3/2/8/2; Dwarf 2/2/7/3; Elf 2/2/6/4; Wizard 1/2/4/6. Dynamic order, each living hero once per round, then Dungeon Master enemy phase. Fallen heroes cannot act. Select an unused hero before committing movement/action. One primary action per turn; acting before movement allows subsequent movement; acting after moving forfeits remaining movement. Free turning and door opening. End turn ends remaining opportunities. Busy animations and unresolved rolls block other actions.

## 2. Movement and views
Roll two numbered six-sided dice for movement. Orthogonal steps cost one point; no diagonals, walls, closed doors or enemies. Allies may be passed but not occupied as destination. Board: drag pan, pinch/zoom controls, centre, custom route or shortest path, undo, clear, confirm; green reachable, gold planned. Route can revisit squares; unused points retained on arrival or legitimate interruption. Discoveries, traps and obstructions may interrupt. Stop ends movement. First-person walk and turn controls; manual view switching; route animation descends to first person and returns to board. Hero-specific gait is cosmetic. Unexplored areas and undiscovered enemies hidden. Visible enemy movement should centre and track enemy. Status auto fades, can restore; activity history, gold and movement allowance. Pause menu, version, objectives.

## 3. Action eligibility matrix
All means all four living heroes on their active turn. Primary means unused action required; after moving, primary action ends remaining movement. No movement roll required for primary actions.

| Action | Heroes | Cost | Conditions / result |
|---|---|---|---|
| Search treasure | All | Primary | Inside room, no visible living enemies in room; gold once per room, quest items may be found |
| Search traps | All | Primary | Same room restrictions; reveals undiscovered traps |
| Search secrets | All | Primary | Same restrictions; reveals secret caches, doors, concealed exit |
| Disarm trap | Dwarf, Wizard | Primary | Discovered active trap, orthogonally adjacent, no visible enemies in current room; Dwarf 100%, Wizard 75%; failure triggers trap |
| Cross trap | All | Movement | Can deliberately risk active trap; prototype damage up to 1 HP, nonfatal; spent trap safe |
| Open chest | All | Primary | Adjacent, discovered, unopened; enemies do not block; gold shared, item to hero |
| Collect secret cache | All | Primary | On or adjacent to discovered unclaimed cache; clear visible enemies first |
| Open normal/secret door | All | No primary or movement cost | Adjacent, discovered if secret, closed, lock requirement satisfied; reveals area |
| Inspect object / enemy / objectives | All | Free | Contextual inspection, no reward without action |
| Furniture interaction | All | Primary | Visible object within one square, inside room, no visible enemies in room, unused object |
| Melee attack | All | Primary | Adjacent enemy; weapon determines dice |
| Cast spell | Elf, Wizard | Primary + one cast | Eligible target within 5 squares and line of sight |
| Use potion | All | Free, one per turn | Own potion; healing only if injured; strength before primary action |
| Class ability | All | Free, once per quest | Before primary action; class-specific bonus |
| Equip / remove armour | All | Free | Active living hero before movement and primary action; compatible item in own pack |
| Transfer backpack item | All | Free | Same timing; adjacent living recipient |
| Escape | Any survivor | Quest completion | Objectives done, all discovered enemies defeated, exit found, at least one living hero on exit |

Explore menu in both views consolidates search, adjacent disarm and furniture. Search reasons: busy/choosing/dead/done, action used, outside room, visible enemies in room. Disarm reasons include wrong class, inactive trap, distance, action and room threat. Red active, green disarmed, grey triggered. Wizard disarm does not consume spell. Secret cache golden marker; collect separately. Furniture examples: bookcase clue, weapon rack longsword, sarcophagus 35 gold, statue inscription, manually operated pressure plate unlocks passage. No repeated rewards. Door locks: key, rune/magic, mechanism, story restriction; shared quest items, no need to transfer. Essential routes must be solvable with one survivor; alternate route or accessible key, never lock required key behind own door. Spell-based seals and automatic plates planned, not current.

## 4. Combat, magic and supplies
Attack skulls minus appropriate shields; dice faces 3 skulls, 2 hero shields, 1 monster shield. Manual hero attack and defence rolls, enemy rolls automatic. Current enemies goblin, orc, skeleton; visible enemies pursue and attack adjacent heroes in DM phase. Frost skips next enemy turn if survives. Critical and defeat animations are prototypes; corpses persist. Current melee adjacency only; weapon-specific range, diagonal attacks and Move & Attack planned. Wizard starts Fireball twice (2 damage), Frost twice (1 damage and freeze), Healing twice (up to 3 HP); Elf Frost twice and Healing once. Healing targets living injured heroes, damage targets visible living enemies; line of sight and range 5. Barbarian/Dwarf no normal spells. Healing potion restores up to 2 HP; strength adds 2 attack dice to next attack this round. One potion per turn, free. Once-per-quest abilities: Barbarian Mighty Strike +2 attack dice; Dwarf Iron Resolve +2 defence; Elf Precision Strike +1 attack; Wizard Arcane Shield +2 defence. Bonuses apply to next relevant roll this round. Full status effects, mind mechanics, weighted luck and expanded spell schools planned.

## 5. Equipment catalogue (current source)
B Barbarian, D Dwarf, E Elf, W Wizard. Seven slots: main hand, offhand, head, body, hands, feet, accessory. Shared gold, individual backpacks. Replacing equipment returns old item to pack; two-handed axe removes shield automatically; shield cannot be equipped with axe. Defence bonuses additive to base defence. Inspect other packs; transfer only under conditions above.

| Item | Classes | Effect | Rarity |
|---|---|---|---|
| Broadsword | B | 3 attack | Common |
| Short sword | D,E | 2 attack | Common |
| Staff | W | 1 attack | Common |
| Iron longsword | B,D,E | 3 attack | Uncommon |
| Battle axe | B,D | 4 attack, two-handed | Uncommon |
| Iron shield | B,D,E | +1 defence | Common |
| Iron helmet | B,D,E | +1 defence | Common |
| Chain armour | B,D | +2 defence | Uncommon |
| Leather gloves | All | 0 defence | Common |
| Leather boots | All | 0 defence | Common |
| Ward amulet | All | +1 defence | Uncommon |
| Healing/strength potion | All | See above | Common |

## 6. Guild, saves and quest lifecycle
Guild menu before quest; select merchant and recipient. Blacksmith, armoury, apothecary, arcane merchant, healer, sell. Shared gold; purchases go to selected living hero; insufficient funds block purchase; sell priced backpack items at half price rounded down. Heal living injured heroes free, resurrect fallen for 250 gold (prototype). Starting test allowance 600. Local save, stable-state autosave and manual save, Continue Game, save and return to menu, restart with confirmation restores prequest snapshot. Save includes heroes, equipment, gold, doors, enemies, exploration, traps, secrets, furniture, quest items and exit discovery. No save during active animations/rolls. Clearing browser storage can lose save. One local profile currently; export/import and independent multiple campaign saves planned.
The First Trial: defeat all three enemies, open first chest, discover trapdoor via secret search, one living hero reaches exit, no discovered living enemies. All living heroes escape together, cinematic then 100 gold reward, stats, surviving heroes restored, fallen require guild resurrection. Total defeat restart; no rewards from abandoned attempt. Optional exploration before escape; future quests need not require undiscovered enemies. Test quest repeatable; not final campaign.

## 7. Future handbook coverage checklist (approved/planned, not current functionality)
- Campaign: continuous 12 quests, escalating complexity, final multi-phase boss; future 8–15 quest campaigns, data-only import, standalone/continuation, campaign selection, replay, New Game Plus, Ironman, master board designed after quests, quest-specific access and exits, optional objectives, journal, clues, alternate routes, secret ending and fragments.
- Combat: Move & Attack, ranged/diagonal weapon rules, LOS, criticals, boss phases, enemy AI, variants, environmental attacks, difficulty and calibrated player luck, mind and statuses, death/recovery, resurrection items, spell schools, Fortune's Blessing, artefacts, consumables, combinations, class abilities and progression.
- Exploration: multiple trap types and specialist affinities, secret mechanisms, puzzles, furniture, breakable containers, NPCs, wandering merchants, locked doors, spell seals, automatic pressure plates, escape types, accessibility validation.
- Equipment: full catalogue with prices, stats, classes, rarity, range, slots, upgrades, enchantments, curses, inventory capacity, storage, transfers, fallen gear, selling, cosmetic equipment, visible models.
- Guild: 3D merchants, training, wardrobe, trophies, healing/resurrection, quest selection, storage, changing player assignment and cosmetics between quests.
- Interface: all controls in both views, contextual reasons, thumb reach, left-handed mode, camera modes, speed/skip, graphics/audio/accessibility, subtitles, gore, help, pause, menu, installation and troubleshooting.
- Presentation: narrator, music, ambience, character appearances/colours/emblems, dice cosmetics, achievements and trophy animations, bestiary, equipment encyclopaedia, tutorial and contextual guidance, save profiles/export/import/migration.

## 8. Maintenance and verification
For each new release: inventory all new/changed UI controls, actions, eligibility predicates, costs, ranges, probabilities, target restrictions, outcomes, persistence and exceptions; record source location and test cases; mark implemented vs approved/planned vs device-tested. Review every old rule affected by change. Preserve versioned register with source archives. Final handbook must include complete action-by-class matrix, timing examples, blocked-action troubleshooting, glossary, searchable contents and spoiler-safe treatment of secrets. This baseline is not an exhaustive line-by-line audit; exact merchant prices, every UI gesture, enemy stats, save edge cases and all future features require further source review and playtesting before final publication. Current v0.6.2 device testing pending.


## v0.6.2.1 — Exploration test edition
- Separate test save namespace; previous save retained. Four entrance traps and one neighbouring trap. Furniture in entrance chamber; bookcase (2,1), rack (4,1), sarcophagus (4,8), statue (8,2), plate (4,9).
- Walking across disarmed traps adds a downward camera glance without changing movement cost.
- Secret discoveries, quest items and furniture results use persistent closeable notices; full details recorded in History.
- Pending: specialist disarm animations lasting 5–8 seconds, expanded important-event notifications. Device testing pending.


## v0.6.2.2 — Exploration refinements (device testing pending)
- One random undiscovered result per search category per primary action; repeat on later eligible turns. Treasure includes one coin reward or one quest item. No remaining count shown.
- Triggered traps stay active until disarmed by Dwarf (100%) or Wizard (75%); any hero may cross, triggering damage and forced turn end. Leaving a trap does not trigger it. Disarmed traps safe. Prototype generic camera recoil/flash; distinct trap models and longer specialist animations planned.
- Door geometry prepared before opening; discovery remains separate. Furniture top details and visibility improved. Dark persistent discovery dialog. Existing test save retained; restart to retest.
- Final campaign normally at most one secret per room; exceptions for larger chambers. Full source/device regression pending.


## v0.6.3
Prototype Move & Attack via enemy inspection, using selected adjacent route or shortest explored route; interruptions cancel follow-up. Known trap crossing warning and avoidance (Barbarian 50%, Dwarf 2/3, Elf 5/6, Wizard 50%); unknown traps trigger. Corner markers on restored/revealed traps. Dark dialogs, brick wall material, three procedural attack motions, pause performance readout. Diagonal ranges, detailed defence/spell variants and articulated models pending. Browser testing pending. Campaign target 12 linked quests, future expansions 8–15.


## v0.6.3.1 — implemented, device testing pending
Permanent plate: any living hero stepping onto it activates once, unlocks mechanism, no primary action or extra movement. Inspection is informational. Notice pauses movement; route resumes unless interrupted by other events.


## v0.6.3.2 — Trap rules (supersedes earlier avoidance rules)
Known active traps: warn before route; cancel preserves route and action. Dwarf 100%, Wizard 75% disarm with unused primary action; no additional movement cost, remaining route may continue in first person. Further active traps, non-specialists, used action or concealed traps trigger on entry, lose 1 HP and end turn. Successful disarm is permanent and saved. Manual disarm uses the same procedural 5-second camera and light sequence; manual failure damages from adjacent square. Movement failure enters trap square (existing ally collision safeguard applies). No safe-crossing probability remains. Existing visual materials retained. Implemented in source; device testing pending.


## v0.6.3.3 — exploration refinement
Implemented, device testing pending: Walk & Open Door at a planned adjacent destination (choose door if multiple), no movement/action cost, continuous first-person turn/open/reveal before board return; interrupted routes do not open doors. Manual successful disarm preserves remaining movement; failed disarm ends turn. Movement/combat dice and disarm checks recorded in status/history. Escape confirmation once per attempt, continue exploring or reopen via Objectives/Escape dungeon when eligible. Active saved quest main menu retains Continue, New Game (confirmation), and read-only Guild Hall; no purchases/healing while quest saved. Existing save key retained. Furniture remains the existing one-use adjacent primary-action prototype, pressure plates automatic; advanced furniture animations and content deferred.

## v0.6.3.4 — implemented in source, device verification pending
- Discovered living enemies act each DM phase, select shortest reachable path to any living hero, obey movement allowance and closed doors/obstacles; if unreachable remain in place. Undiscovered enemies dormant. Board retains discovered enemies on explored cells; first-person sight remains local.
- Pressure plate activates once when entered, no action or extra movement; restored occupied or activated plate reconciles mechanism item. Tap to plan normally, no Explore action. Permanent unlock, not a hold-down switch.
- Walk & Open Chest / Walk & Interact: any living active hero with unused primary action, route ends orthogonally adjacent to discovered unopened chest or visible unused furniture. Furniture requires no discovered threat in destination room. Multiple targets selectable. Trap/discovery interruption cancels follow-up; revalidate on arrival. Chest/furniture uses primary action and forfeits remaining movement after walking. Manual interactions remain. Chest orientation faces final square. No automatic hidden-cache collection; explicit collection costs primary action, configured reward once.
- Normal healing capped at maximum HP (8/7/6/4 initially); one potion per turn, no primary action. Above-cap potion use blocked. Rare max HP upgrades and temporary buffers planned only.
- Known limitations: procedural animation, no advanced patrols, no fallen-hero gear recovery, no rollback-proof random search, no full browser regression yet.


## v0.6.3.5 — Guild recovery
Implemented, live testing pending: Healer’s Sanctuary opens by default when heroes are fallen; select a fallen hero and confirm resurrection for 150 shared gold, full HP/mind and starting spells, retained equipment. Transactions require no active quest and successful save; insufficient gold disables resurrection. Purchases and sales save immediately with rollback on failure. Dungeon entry requires a living hero. Quest completion summary uses separate lines and removes Close. Future campaign pricing: quests 1–4 150, 5–8 175, 9–12 200; only 150 implemented in prototype. Resurrection uses confirmation and text feedback; magical cinematic remains planned. Landscape-first unchanged.

## v0.7.0 — Combat foundations
Implemented in source; live testing pending. Dagger 1 adjacent; staff 1 diagonal; short sword 2 adjacent; spear 2 diagonal; broadsword 3 adjacent; iron longsword 3 diagonal; battle axe 4 adjacent two-handed; bow 2 range 1–5; crossbow 3 range 2–6. Ranges use Manhattan distance for ranged; diagonal melee requires clear corners. Ranged line checks living allies, other enemies and obstacles. Move & Attack uses the same range predicate as direct attacks. New weapons sold at blacksmith (50/150/200/350 gold respectively dagger/spear/bow/crossbow); class restrictions in catalogue. Equipped weapon geometry updates on miniature and combat sequence. Models procedural; ranged animation preliminary, no projectile flight or persistent first-person hands yet. Existing dice odds unchanged. Dwarf/Wizard can disarm known active trap on own square with unused action, preserving movement on success; failure ends turn. Existing saves retained.
Tests: own-square disarm, diagonal staff/longsword vs short sword, ranged limits and blocked shots, move and attack from valid range, equip and save/reload, shield restriction, ordinary combat, doors/traps/escape/guild regression. Syntax check only; live device validation pending.

## v0.7.1 — Narrator foundation
Implemented: animated SVG elder, main menu styling, skippable quest briefing and outcome-dependent closing, pressure plate voice cue, optional device speech and persistent subtitles during scenes. No combat or merchant changes in this build. Live testing pending.


## v0.7.2 — Recorded narration and atmosphere
Implemented: separate campaign story and quest briefing, recorded MP3 playback with replay/skip, survivor-specific outcomes and defeat, selected contextual discovery/combat/loot/plate cues, 22-second ordinary commentary cooldown, independent persistent voice/music/ambience levels and ducking. Audio starts after interaction; procedural original oscillator music and randomized stereo drip/rustle effects are provisional, not recorded Foley. All 31 clips packaged; unused clips reserved. Clip boundaries and spoken wording require listening QA. No gameplay costs or animation timing changes intended. Previous saves retained. Static syntax and archive checks only; device testing pending.

## v0.7.2.1 — Elder cinematic prototype
Full viewport illustrated SVG chamber, independent head and staff gestures, candle flicker, speech-state motion, approximate word-proportional subtitle timing, replay/pause/skip, persistent voice mute and master mute for existing audio buses. No lip sync or rigged 3D; timing and iPhone playback require testing. Gameplay rules unchanged.


## v0.7.2.2
Implemented: slow stooped Elder posture, small independent head/grip/breath movements; speech activity estimated from audio silence detection. Subtitle cues use measured speech intervals and short chunks, not verified word alignment. Cinematics close two seconds after audio ends; replay/pause cancel pending close; skip closes immediately. Existing audio and save schema unchanged. Test on iPhone: all six speeches, pause/replay near ending, mute, skip, automatic destination, subtitle timing, reduced motion, gameplay/save regression. Device testing pending.


## v0.7.2.3 — Narrator refinement
Continuous frame-based gesture easing with speech onset and settling envelopes; no switching animation durations. Reduced-motion respected. Campaign intro cues provisionally adjusted against existing detected speech intervals, not word-aligned or listening-verified. Other cues unchanged. Test late intro subtitles, natural sentence endings, pause/replay/mute/skip, auto return, quest intro/outcomes, saved progress and combat regression on iPhone.


## v0.7.3 — Guild inspection
Inspection is free, including during an active saved quest. Purchase requires living compatible selected hero, sufficient shared gold and unlocked guild. Confirm adds to backpack, not equipped. Existing sell/heal rules unchanged.


## v0.7.3.1 — Weapon inspection controls
Weapon inspection only: horizontal drag rotates, vertical drag pans, pinch zooms (0.75–2.8×); two-finger vertical movement also pans. Manual interaction stops auto-rotation until Reset view or reopening. Reset restores initial framing, rotation and zoom. No gameplay cost or save changes. Narration unchanged. Implemented; device testing pending.


## v0.7.3.2 — Player ownership
Hero panels display the saved player name separately from class; selecting a living eligible hero displays a nonblocking 2.2-second turn announcement after camera transition. Duplicate names are allowed; blank names fall back to class. No save schema or turn rules changed. Live device verification pending.


## v0.7.3.3
Player assignments editable in pause and Guild, blank uses class, duplicates allowed, cancel leaves unchanged, save failure rolls back; existing active save and restart snapshot ownership updated. Enemy defence prompt identifies owner. Barbarian melee first-person shoulder/elbow/wrist prototype with three gesture variants; ranged and other heroes unchanged. Full body, defence, injury and death articulation deferred. Syntax checked; device testing pending.


## v0.7.4 — Barbarian visibility and arena
Arena accessible from entrance menu, any player, no gold, action, movement or quest effects. Select one of three strikes and hit/critical/blocked/miss; repeat freely. Close disabled during playback. Outcomes are visual tests, not dice rolls.


## v0.7.4.1 — isolated animation laboratory
Full-body procedural jointed attacker and shield target, grid, side/three-quarter/reverse camera, normal/half/quarter speed, optional stylised blood particles on hit/critical only. No campaign writes or changes to dungeon animation rig. Prototype poses, not collision-verified. Test portrait/landscape framing, all attacks/outcomes, shield reaction, particles toggle, speed, camera, close/reopen, saved campaign and dungeon combat regression. Syntax checked; device testing pending.

## v0.7.4.2 — Laboratory scene correction
Updated module cache key (previous HTML still requested v0.7.4), scoped canvas positioning, orthographic full-body framing and perpendicular weapon grip. Laboratory only; campaign rules unchanged. Visual verification pending on iPhone.


## v0.7.4.3
Laboratory prototype: shared weapon grip targets, analytic elbow solver, longsword two-handed equipment restriction, first-person camera, selectable shield/sword/staff defence and partial block outcome. Not visually validated; clipping, reach, staff geometry and contact timing require testing. Dungeon animation integration deferred. Narration unchanged.


## v0.7.4.4
Laboratory only: forward blade orientation constraint, iterative shared grip reach projection, first-person camera moved forward and shoulder markers hidden, slower wind-up and accelerating strike, impact at 55% of playback. No campaign or narration changes. Prototype constraints are not full collision detection. Pending visual testing: both swords, all three strikes, both grips, first-person and external cameras, blocked/partial/hit/miss/critical, slow motion, return to menu and campaign regression.


## v0.7.4.5 — laboratory motion and audio
Prototype: distinct overhead, sweep and rising grip poses, torso lean/twist, leg articulation, faster weapon-specific timing (1.8s broadsword / 2.2s longsword), attack-specific particle height, one-shot swing/contact tones; ambient/music buses muted while arena open and restored on close. No campaign combat changes. Pending visual testing: all attacks and outcomes in both camera modes, grip and clipping, foot sliding, actual contact alignment, silence between tests, audio restoration, save and gameplay regression. Contact is authored, not collision-solved; no full physics or planted-foot IK.


## v0.7.4.6
Laboratory only: layered procedural humanoid meshes, facial features, leather and metal equipment, rounded shield, rising strike intermediate looping pose. Campaign and narration unchanged. Visual validation pending. Test rising preparation, grip, clipping, all camera angles, defence outcomes, audio silence and campaign regression.


## v0.7.4.7
Laboratory only: wider sweep, guard-directed blade orientation and rebound, directional defender recoil including blocked outcomes, staff geometry and shield/armour details. Outcome remains predetermined; guard alignment is approximate, not a collision solver. Existing narration and campaign unchanged. Syntax checked; visual approval pending.


## v0.7.4.8 — Dynamic laboratory motion
Laboratory only: separate pelvis and torso, two-bone leg IK with forward knee bend, wider lateral sweep and sidestep, cubic pose interpolation, bevelled blade and additional anatomy/armour geometry. Existing attack durations, outcomes and audio retained. Procedural approximation; foot planting during root translation and exact collision not guaranteed. Syntax/ZIP checks only; visual approval pending.


## v0.7.4.9 — Laboratory choreography
Laboratory only: wider lunge and lateral sweep, temporary foot lift, larger defender displacement and attack-specific shield angle/height. Return to starting positions at cycle end. Dice and campaign unchanged. Procedural contact remains approximate; visual testing pending. Narration unchanged.

## v0.7.4.10
Laboratory only: revised lateral windup and diagonal rising poses; delayed forward lunge, distinct grip constraints retained. Broader human chest, exposed muscle shapes, hair, shorter (83% scale) green orc, reduced metal chest armour, procedural skin/leather grain, dungeon hemisphere and warm point lights. References: https://posearc.art/en/post/2076/conan-themed-barbarian-warrior-muscle-and-weapon-sketch-reference and https://www.mangaestudio.com/wp-content/uploads/2025/01/Beginners-Guide-to-Fantasy-Drawing-MisaArt-2024_compressed.pdf#page=164 (visual inspiration only; no copied assets). Contact remains approximate; no gameplay rules changed. Visual verification pending.


## v0.7.4.11 — Arena initialization hotfix
Define the missing leather texture locally before character material construction; release texture maps on arena close. Disable playback if initialization fails. No intended changes to combat choreography, narration or campaign saves. Pending browser/device verification: open arena, see both characters, play each weapon and outcome, close and reopen, check campaign resume.


## v0.7.4.12 — sweep refinement
Laboratory only: dedicated continuous lateral blade arc, distinct grip reach for one/two hands, delayed forward movement, blend back to guard. Prior hideTex local declaration retained. Attack controls locked during playback. Overhead/rising trajectories unchanged. Visual contact remains approximate. Research reference: https://swordfight.uk/the-six-cuts/ and https://www.hema101.com/post/meyer-s-longsword-101-chapters-1-4 (visual choreography inspiration). Test both weapons, hit/block/miss/partial, all views, repeated opening, textures, campaign regression. Not browser verified.

## v0.7.5.0 — Local Mixamo motion experiment
Local FBX selection in arena; original skinned model and separate motion clip, matching bone tracks, provisional two-hand sword alignment. No FBX redistribution or campaign changes. Test loading both files, replay, speed, cameras, procedural fallback and saved progress. Browser rendering and contact alignment not verified.


## v0.7.5.1 paired block experiment
Local FBX skin and attack plus optional Sword And Shield Block file; second reference rig scaled to 83%, provisional shield attachment, block starts at configurable percentage of attack (default 25%). No campaign or narration changes. Test both rigs, shield orientation, timing, repeat, half speed, close/reopen and campaign regression. Syntax checked; visual approval pending. No FBX distributed.


## v0.7.5.2 — Local animation library
ZIP import, IndexedDB persistence, clip selection, saved pairing recall with nonconsecutive random selection, defender speed and separation controls. Approved baseline Great Sword Slash / Shield block at 50%, speed 1, separation 2.1. No FBX distributed. Campaign and narration unchanged. Test ZIP import, reload persistence, baseline, both shield variants, timing, speed, spacing, save/recall, procedural return and campaign resume. Single-handed grip, idle blending, fatal pose persistence and scrub controls deferred. Browser test pending.


## v0.7.5.3 — pairing review and export
Existing echoes-pairings localStorage and animation IndexedDB keys unchanged. Saved pairings list supports replay (load preview), edit, confirmed deletion, random recall and JSON export with text fallback. Export contains filenames and timing/speed/separation only; no FBX. Advanced/manual import controls collapsed. No motion or campaign/narration changes. Implemented; syntax checked, iPhone verification pending. Test: existing saved count, export contents, replay/edit/delete (use disposable pairing), random recall, ZIP persistence, baseline 50%, campaign resume.


## v0.7.5.4 — Pairing save verification
Preserve existing storage key and schema. Accept manual filenames as fallback; verify storage readback and show explicit success count or error at save. No combat or narration changes. Test save, count, reopen saved list, export, reload persistence and campaign regression. Device verification pending; prior unsaved calibrations cannot be reconstructed. Manual-file pairings require matching library files for recall.


## v0.7.5.5 — Shield alignment and approved timing baseline
Ten timing presets seeded once without overwriting existing local edits. Nine from exported JSON plus original 50% baseline. Outcome and weapon tags provisional; no campaign changes. Shield uses world-space facing toward attacker and approximate torso clearance, not blade tracking or arm IK. Original sword motion unchanged. Test all three views, mirrored blocks, grip clearance, saved pairings/export, repeat attacks and campaign regression. Idle blending, single-handed grip, automatic outcome selection and full collision remain pending. Narration unchanged.


## v0.7.5.6 — Quest skeletal bridge
Local library reused for adjacent sword combat in both directions. Dice and HP unchanged. Approved compatible pairings preferred; uncalibrated fallback clips for gaps; unsupported weapons or unavailable assets retain legacy motion. Temporary external camera, reference models, provisional one-hand grip and shield alignment; no persistent skeletal corpse or offline engine caching. Test hero and enemy attacks, hit/block/miss/fatal, unsupported weapons, absent library, camera restoration, turn progression and saved campaign. Syntax checked; device testing pending.


## v0.7.5.7 — Quest animation diagnostics
Visible imported clip names or exact fallback reason; raised external camera; enemy height uses enemy membership; shield check uses equipment name. No dice or saved pairing changes. Syntax checked; device test pending. Test sword hero and enemy turns, screenshot notice, verify dice and save regression.


## v0.7.5.8 — Shared animation library
Main menu ZIP import, incremental merge, binary header and required filename checks, Blob storage with File reconstruction, transaction read-back size verification, persistence request and startup restore awaited by quest combat. No gameplay or narration changes. No FBX distributed. Runtime iOS testing pending.


## v0.7.5.9
Dice outcomes unchanged. Standard imported attacks and defence use first person; critical or lethal attacks use external camera. Legacy fallback unchanged.


## v0.7.6.0 — Character validation milestone
Separate character lab with private ZIP import, IndexedDB readback, provisional material mapping, native Goblin clip playback and 0.2-second crossfades. Warrior retargeting, geometry reduction, persistent dungeon actors, root correction and equipment attachment pending. No campaign or narration changes. Test both packs, textures, rotation, Goblin idle/attack/hit/death, restore after restart, and existing quest combat regression. Browser visual testing pending.


## v0.7.6.1 — Experimental character lab
Right-hand melee, left-hand shield convention approved; mirroring and grip calibration pending. Experimental Warrior rotation retargeting from local Mixamo library, Goblin clip selector, idle recovery, duel preview and pinch zoom. Test both saved packs, idle/attack/hit/death, three additional Goblin attacks, duel timing, grip and clipping, reload, campaign regression. No dungeon or narration changes. Visual approval pending.


## v0.7.6.2 — Calibration checkpoint
Pack identity inferred from model presence and distinctive archive paths; wrong saved slots rejected, correct reimport repairs slot. Warrior starts in reference pose; upper-body-only default excludes pelvis and legs, optional full-body pelvis-locked mode. Weapons hidden pending grip calibration; duel disabled pending approval. Goblin native clips unchanged. No gameplay or narration changes. Syntax/archive validation only; visual calibration unverified. Test wrong-slot import, restore both, Warrior reference pose then idle upper-body and full-body separately, Goblin idle/attack/death, existing campaign.


## v0.7.6.3
Lab only: Warrior native idle and reference pose; attack/hit/death unavailable until compatible clips validated. Equipment hidden; no gameplay costs or changes.


## v0.7.6.4 — Warrior native action test
Five local Warrior-specific clips: idle loops; cross-body attack, block and impact play once then fade to idle; death holds. Horizontal hips translation fixed to initial clip values. Experimental rigid sword/right hand and shield/left forearm attachment, local offset/rotation calibration. No automatic collision correction or duel/dungeon integration. Goblin native playback retained. Narration unchanged. Test import, idle, attack, block, impact, death, grip controls and persistence, stationary feet, Goblin and campaign regression. Syntax/archive checks only; visual approval pending.


## v0.7.6.5 — Equipment calibration
Implemented provisional geometry-bound sword grip and shield rear-face anchors, left hand attachment, independent saved calibration, pause, 30 fps frame step, quarter speed and zoom. Bounds-based grip estimates require visual correction; no automatic collision solver or arm IK implemented. Test all five clips at quarter speed, check palm contact and clipping, save and restore offsets, Goblin and dungeon regression. Prior version retained.


## v0.7.6.6
Experimental local grip defaults: sword Z +5°, shield X +25°; new storage key preserves previous calibration. Numeric adjustment and JSON export, four camera presets, current-pose sampled bounding-box overlap diagnostic (not exact collision), optional unmatched clothing visibility diagnostic. Native clips unchanged. Finger/arm correction and full-cycle collision testing pending. Verify grip, presets, export, clothing toggle, all five clips and Goblin regression on device. Narration unchanged.


## v0.7.6.7 — Grip inspection
Hand focus pauses playback; camera presets and zoom work in focus. Translucent equipment and three estimated grip-axis markers assist manual calibration. Sword alignment optionally estimates axis and midpoint from index/little finger bases; manual depth and roll correction required. Existing save/export retained. Finger pose override, exact shield handle detection, clothing fix and collision correction not implemented. Test focus, transparency, markers, bone inspection, estimated alignment, fine adjustments, save/export and all existing clips; visual validation pending. Narration unchanged.


## v0.7.6.8 — palm depth and mobile calibration
Preserve native clips and existing saved grip settings. Auto-align retains finger-base axis and adds an experimental 8 mm offset toward the projected proximal finger direction; quick deeper/out buttons adjust by 2 mm without changing rotation. Sticky preview and calibration controls directly below camera controls. Save explicitly. Direction and clearance require visual validation; no collision or finger pose correction. Test auto-align, both nudge directions, sticky preview on iPhone, save/restore, all five clips, Goblin and dungeon regression.


## v0.7.6.9 — Locked sword / shield calibration
User approved sword grip from exported JSON: [-0.04, -0.04553869698440093, -0.013043154516533931, 51.84289262455311, 19.43790854791116, 38.82372966759558]. Locked default overrides previous local sword settings. Shield remains provisional; finger-base pivot estimate preserves rotation, not actual handle detection. Shield depth and 2-degree local-axis rotation buttons; local save readback and visible confirmation. Existing packs and clips unchanged. Visual testing pending; collision clearance and clothing unresolved.


## v0.7.6.10
Lab only: shield left/right 2 mm at current pose, no rotation changes; save explicitly; export current settings or copy JSON. Sword remains locked.


## v0.7.7.0 — Duel foundation
- Approved Warrior sword and shield defaults imported at full precision from user JSON; saved local offsets reset to approved defaults on page load.
- Local Warrior/Goblin duel enabled, selectable attacker and defender reaction, adjustable contact delay (45% provisional), pause-aware animation timing and experimental Warrior eye-level camera.
- Alternate helmet/armour visibility filter broadened; clothing overlap not verified or resolved.
- No automatic full-cycle collision scan, arm correction or dungeon integration. Existing single-pose bounding-box diagnostic is approximate.
- Test both packs, approved grips, both attack directions, impact/block/death, pause/quarter speed, camera and dungeon regression. Visual tests pending.


## v0.7.7.1 — Duel reach calibration
User confirmed 14/15 prior checks; dungeon regression outstanding. Approved Warrior grips unchanged. Provisional procedural Goblin sword on right hand bone, adjustable angle and offset; actual grip and reach unverified. Separation 0.65–3 m, approach 0–1 m capped for clearance, eased out and back over attack duration (not footstep IK). Timing defaults Warrior block/impact/death 1/45/5%, Goblin 60/60/65%. Pairings saved locally and exported JSON; no gameplay rule or narration changes. Test both packs, sword attachment and grip, each reaction and delay, separation, approach, pause/frame step, camera orbit, save/export, death hold and dungeon regression. No automatic collision guarantee.


## v0.7.7.2 — Goblin Mixamo lab
Private character-specific model and clips, native pack fallback, provisional sword tilt and optional shield. Dungeon integration deferred until character library approved. Syntax/ZIP checks only; visual playback, grip clearance, walking choreography and texture matching require testing.


## v0.7.7.3 — Goblin grip controls
Dedicated Goblin hand-local XYZ (2 mm) and rotation (2 degree) controls, finger-base estimate, hand camera, independent local save/readback and JSON export. Left Mixamo hand prefix normalized. Warrior profiles unchanged. Implemented; syntax checked, visual/iPhone testing pending. Test both slots independently, save/reload/export, duel and Warrior regression. Collision and natural grip not approved.


### v0.7.7.4
Goblin shield visually accepted by user; sword orientation and controls not accepted. Added explicitly sword-only upward/outward alignment, 180-degree flip and 45-degree diagnostic rotation, with selected-slot labels and feedback. Existing shield and Warrior profiles preserved. Pending iPhone visual test; finger bases unavailable in reported pose. No gameplay or narration changes.


## v0.7.7.5 — Goblin sequence
Lab only: independent starting/attack separation up to 4.5m, in-place backward walk, anticipation, engine-controlled strike travel, reaction delay, recovery idle and backward return. Full profiles saved to existing pairing export. Existing grips retained. Travel and walking speed provisional; no dungeon clearance integration. Test on device: select attack, retreat, contact, landing, recovery, pause/frame step, export; test shorter attacks with equal separation and zero travel. Syntax checked; visual approval pending.


## v0.7.7.6 — Goblin grip persistence
Active-character quick save/export routing; explicit Goblin JSON export/copy/import; local and last pairing recovery previews; autosave on explicit edits. Warrior defaults unchanged. Recovery depends on existing browser storage; no approved Goblin values supplied. Combat sequence unchanged. Test recovery, inspect before saving, verify JSON character Goblin and version 0.7.7.6, reload and compare both grips, reject Warrior JSON, verify Warrior and combat regression. Implemented; browser testing and approval pending.


## v0.7.7.7
Approved Goblin grip baseline: `{"sword": [0.004, 0.1360000000000001, 0.022000000000000006, 11.790838815285142, 11.719708898907488, -70.45092241044392], "shield": [0, 0, 0.04, 0, 0, 0]}`. Existing valid local custom settings retained. Full sequence uses independent attack/reaction/delay selectors, visible validation errors; individual previews resume paused playback. Test both characters, all four attacks, impact/block/death, backward preparation/recovery, grip persistence. Runtime visual approval pending.


## v0.7.7.8 — Goblin profile and death camera
Screenshot-derived presets: {"goblin-overhead-sword-strike": {"hit": [4.7, 32, 0.9, 2.4], "block": [4.7, 35, 1, 2.4], "death": [3.5, 21, 0.8, 2.4]}, "goblin-overhead-sword-strike-2": {"hit": [3.5, 35, 1, 2.4], "block": [4.7, 44, 1, 2.4]}, "goblin-horizontal-sword-slash": {"hit": [3, 30, 1, 1.9], "block": [3, 21, 0.8, 1.9]}, "goblin-rising-sword-strike": {"hit": [2.4, 30, 1, 1.3]}} (distance m, delay %, walk m/s, engine travel m). Idle .35s. Horizontal 3m and rising 2.4m fixed in sequence UI; travel 1.9m/1.3m provisional, not approved. Other distances up to 5.5m. Forward in-place recovery when landing short, backward when overshooting home. First-person Warrior death cuts to elevated external camera to avoid body intersection; visual verification pending. Test all eight profiles, short travel/contact, both recovery directions, death pose and camera, grip persistence. Dungeon integration and collision checks deferred. Narration unchanged.


## v0.7.7.9
Lab only: preparation/recovery walk is cinematic, no tactical cost. Distance and delay adjustable; short attack defaults remain 3m/2.4m. Equipment remains accessible in collapsed panel.


## v0.7.7.10 — Recovery continuity
Goblin Mixamo horizontal hip translation normalized to common bind position across imported clips and embedded idle; carrier retains strike endpoint through recovery idle. Recovery minimum 0.65s for nonzero travel; status reports distance and duration. Screenshot provisional presets: overhead impact 4.3m/32%, block 4.7m/30%, death 3.5m/21% travel 1.8m; overhead 2 impact 4m/45% travel 1.5m. Existing grip values unchanged. Visual approval pending; test both recovery directions, slow motion, repeat and death camera. Narration unchanged.


## v0.7.7.11 — Goblin recovery continuity
User observed retreat → idle → attack → backward snap → forward walk. Lab now compensates clip-local horizontal pelvis displacement against the carrier, samples mixer before sequence transition, and ensures commanded attack travel reaches slightly past home (subject to minimum defender clearance). Effective travel is shown in the input. Existing grip and reaction presets retained. Pending device visual verification; no dungeon integration or approval. Test overhead impact/block, replay, short attacks, quarter speed and death camera; verify no snap and backward recovery.


## v0.7.7.12 — Contact travel calibration
User confirmed overhead recovery no longer snaps in v0.7.7.11; other attacks not yet approved. Default starting gap 1.3m. Total travel now explicit, not silently increased. Contact travel percentage splits total displacement at reaction delay; remaining travel occurs during follow-through. Default 90% provisional. Saved profiles include contactTravel. Existing pelvis anchor, recovery, equipment and reaction presets retained. Landing clearance minimum 0.35m. Test overhead at 4.3m, 32% delay, 3.35m total, 90% contact; compare 80/95%, verify contact, crouch, backward recovery and export. No new narration or dungeon integration. Visual testing pending.


## v0.7.7.13
Built-in Goblin calibration profiles in Character Lab; see ANIMATION_REGISTER.md. No dungeon or narration changes.


## v0.7.7.14 — Goblin final amendment / Warrior calibration
User-approved screenshot: horizontal sword slash versus Warrior block: starting gap 1.3m, launch 2.8m, delay 13%, travel 1.4m, contact travel 90%. Retain prior backward speed 0.8m/s and pause 0.35s; other 11 presets unchanged. Next test existing Warrior individual exchanges (block, impact, death), not yet calibrated. No dungeon or narration changes. Verify preset on device and test reverse exchanges.


### v0.7.7.15 — Warrior calibration
Dedicated Warrior attack/reaction panel, provisional 1.3m separation, 30% delay, .25m travel, 90% at contact. Goblin profiles retained including amended horizontal block. Warrior recovery is interpolated pending walking clips; Goblin eye-level experimental. Test all three reactions, camera, return and Goblin regression on iPhone; not yet approved.


## v0.7.7.16 — Warrior batch calibration
Existing Goblin profiles unchanged. User-approved Warrior cross-body attack: separation 1.3m, travel 0.20m, 100% at contact; block delay 30%, impact/death 40%. Expanded private pack contains 22 animation files. New sword/shield attacks use reference-based estimates, not geometry-based automatic calibration. Approve & Next saves completed exchange and starts next. Backward in-place recovery used when available. Two-handed attacks excluded from shield batch. Dodge and alternate deaths retained for later integration. Runtime playback not verified; test load, approved presets, recovery, batch progression, export and Goblin regression on device. No narration changes.
