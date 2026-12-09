# Echoes of the Deep — Master design record
Version 0.0.2 | 7 December 2026 | Tactical movement prototype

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

## Revision 0.0.2 — supersedes earlier status notes
D009: Four colours per class; three distinct appearances, one default and two unlocked via chapter victories or rare chests. Cosmetic emblems; persistent appearance unlocks proposed. No family likenesses. Equipment and colours must be reflected across all views including character screen. Seven equipment slots and six rarity tiers proposed. Shared treasury and individual inventories proposed.
D010: Orthogonal custom routes may revisit squares, one point per step. Quick shortest route optional; preview, undo, clear and confirm. Confirming a route retains unused movement; explicit end movement or primary action after moving forfeits it. Primary action before movement permits movement afterwards. Free turning. Pause for discoveries, traps and obstructions when implemented.
Build v0.1.0: user confirmed smooth movement on iPhone. Build v0.1.1: custom routing and placeholder action implemented; syntax checked, mobile test pending. No monsters, combat or discovery interruptions yet. Original build retained. GitHub upload by user reported for design and first build.

Landscape is primary. Board controls must never overlap selectable tiles.

## Approved design baseline (Parts 1–35)
Permanent 40×30 board, 30 chambers proposed; 30 quests in six chapters, fixed architecture with quest-specific access and contents. Four heroes (Barbarian 3/2/8/2, Dwarf 2/2/7/3, Elf 2/2/6/4, Wizard 1/2/4/6 attack/defence/HP/mind). Dynamic hero order each round, each acts once, then DM. Solo or local pass-and-play only. Custom and shortest routes, 2d6 movement, orthogonal, remaining movement retained after route, one primary action, action after movement ends movement. Combat skull/shield dice, modest hero luck target 57.5% on Hero difficulty, calibration pending. Cinematic first-person movement/combat, critical slow motion, optional gore, board-only mode. Magic schools, limited prepared casts, status effects, Fortune's Blessing, traps, secret passages, treasure, guaranteed equipment opportunity per quest. Seven equipment slots, shared gold, individual inventory, free transfers at guild, class restrictions, no durability. Three appearances per class plus colours/emblems, cosmetic only, applied between quests. Guild interactive 3D merchants, training, healer paid resurrection, trophy room, wardrobe. Fallen heroes removed from rotation; all dead resets quest attempt without extra penalty. Three local campaign profiles, stable-state autosaves/manual saves, no selectable checkpoints, prequest restart, deterministic random state, export/import, offline goal. Six chapters Awakening, Beneath the Kingdom, Hollow Depths, Fallen Citadel, Shadow Realm, Echoes of the Deep; narrator guilty guardian with hidden twist, 30–60s quest intros and completion narration, secret ending, twelve Fragments of Eternity. Replay completed quests, New Game Plus, optional Ironman. 80–100 proposed achievements, bronze/silver/gold/obsidian, permanent cosmetic rewards, individual trophy animations. Landscape thumb-first adaptive controls, left-handed mode, readable text, colour-independent cues, reduced motion, graphics/audio settings. Realistic modular 3D, original/free licensed assets, directional ambience including rats, creaks, screams and rustling; occasional hero dialogue. Built-in handbook, optional training and contextual help, bestiary and equipment encyclopaedia. Partial enemy scaling, economy and loot probabilities provisional. Approved optional features: playtime, wandering merchants, friendly NPCs, breakable containers, alternative boss encounters, unlockable menu environments, victory poses, side quests, secret post-campaign boss, screenshot camera, credits, soundtrack menu. Customisable hero names separate from player names; legitimate line of sight with ambushes. Name retained. Routine technical decisions delegated, major changes consult user. No paid services, ads, IAP or online multiplayer. Preserve each source version, changelog, tests and design record. This is a condensed baseline, not a complete transcript of all 35 parts. Implementation remains early prototype.

## v0.1.4 feedback
Slower movement and brighter hero-centred board, visible version identifier; verify deployed HTML and JS together.

### Cinematic movement refinement (v0.1.5)
Continuous movement across straight runs, gentle walking sway, gradual starts and stops, smooth camera descent/ascent; preserve grid movement accounting.

## Cinematic movement refinement
Immersion over speed; deliberate walking, anticipation, corner turns and settling. Faster modes remain planned.

## Dungeon expansion
Approved slower cinematic baseline v0.1.6. Larger rooms, concealment behind obstacles, progressive discovery. v0.1.7 uses 8x9 rooms as provisional layout; variable shapes, enemies, traps and discovery interruptions remain pending.

## Approved exploration baseline / v0.2.0
Preserve v0.1.7 dungeon and cinematic pace. Distinct hero gait and camera heights are cosmetic, not movement allowance changes. Concealed optional rewards reward exploration. Four heroes use dynamic selection, one turn each per round. Dwarf base defence remains 2 per original approved stats. Enemy phase, combat and final models pending.


## v0.2.1 — Board navigation
Drag to pan, pinch to zoom, tap to plan; route edge tracking and portrait full-width board. Preserve route during navigation. Device testing pending.


## v0.2.2 — Ally passing
Allies temporarily sidestep and turn as the moving camera curves past; logical squares and movement costs remain unchanged. Shoulder contact and skeletal stepping deferred until rigged models. Undo and clear remain available on occupied route endpoints.

### Tactical identification and setup
Fixed crimson, amber, emerald and sapphire rings identify heroes independently of cosmetic colours. Active hero has pulsing double ring; completed turns dim. Rings are board-only. Name entry must fully disappear before gameplay; viewport changes trigger layout refresh.


## v0.2.4 — Dungeon atmosphere
Reveal floor from visual cell during walking; sparse wall fixtures, corner fires and suspended lights with procedural flame flicker; taller walls in first person, shortened in board view; lower ambient light. No actual ceiling mesh yet. Mobile visual testing pending.


## v0.2.5 — Direction-aware ally passing
Choose passing side from upcoming 90-degree turn or adjacent clearance for straight movement. Preserve camera offset and ally sidestep across the turn, then ease both back during departure. Tactical squares and movement cost unchanged. Shoulder contact requires articulated models; not implemented. Syntax checked; device clearance and visual transitions pending.


## v0.2.6 — Unified dungeon palette
- Shared warm ambient palette, reduced board ambient intensity, stone-grey wall top material.
- Frame-time smoothing of wall height, fog and ambient intensity between perspectives. Existing visibility and movement rules retained.
- Gameplay buttons use touch-action: manipulation to suppress browser double-tap zoom; board retains custom pinch and drag.
- Mobile visual and gesture testing pending.

## v0.2.7 interface decisions
Keep tactical board unobstructed, matching hero colours, HP and mind indicators, planned/free movement counts. Restart only via pause menu, warning, final confirmation and three-second hold. Upper wall geometry fades without scaling; lower stone-grey cutaway remains. Future campaign restart restores pre-quest snapshot; prototype reload only.

### v0.2.8 interface refinement
Keep HUD hidden during view transitions; interpolate viewport bounds with camera motion. Compact controls with portrait touch targets retained.


## v0.2.9 — Stable rendering transitions
Keep one full-screen WebGL drawing buffer; interpolate the GPU viewport and camera projection without reallocating the canvas on animation frames. Map touch coordinates to the logical board viewport. Preserve existing movement timings, compact HUD and visibility. Syntax/archive checked; mobile rendering unverified.


## v0.2.10 experimental
Full viewport rendering in both views, compact floating translucent controls and peripheral vignette. Standalone home-screen manifest and provisional icons; no service worker/offline caching. Existing mechanics retained. Device testing pending; revert to v0.2.9 if needed.

## v0.3.0 — First Blood
Initial stationary goblin at (6,4), line-of-sight discovery, blocked enemy tile, movement interruption at safe square, adjacent melee, standard six-face dice, prototype camera lunge and death. Enemy AI, weighted luck, articulated attacks and full combat dice UI deferred.

### v0.3.1 refinement
Hero selection is reversible before movement or action; dice results are retained, route previews are discarded. Floor visibility samples multiple points and intermediate walking positions; enemy concealment retains its separate sight check.

## v0.3.2 — Cinematic dice
Manual attack roll prompt after camera approach; animated CSS 3D dice for movement, attack and automatic defence; fixed outcomes, highlighted successes, outcome-dependent camera reaction. Existing unweighted rules retained. No physics, articulated weapons or audio yet. Device testing pending.

### v0.3.3 movement regression fix
Continuous straight runs are mandatory even before enemies are discovered. Discovery interrupts at a legal stopping square; remaining movement is retained.


## v0.3.4 — Dungeon Master
After all living heroes finish, a discovered visible goblin can pursue a visible hero up to six squares, then attack if adjacent. Hero defence is manually rolled. Fallen heroes cannot act or block movement. Extended attack anticipation and defeat animation; procedural models remain placeholders. No changes to walking code. Syntax checked; device testing pending.


## v0.3.5
Multiple enemy instances: goblin, orc, skeleton; individual stats and sequential DM turns; persistent defeated models; extended procedural combat beats; stable upper-wall depth-write setting. Models remain provisional recoloured geometry. Adjacent attack selects first available enemy. Mobile transition and gameplay tests pending.

## v0.3.6 decisions
Activity history records completed movement, attacks, damage, defeats, doors and search; undiscovered enemy activity is excluded. History resets with quest. Multiple adjacent enemies require explicit target selection. Preserve approved walking and dice systems.

## v0.4.0 implementation decisions
Prototype treasure is fixed to three chest locations; room searches grant modest deterministic gold once per room per attempt. Chests remain physical obstacles after opening. Loot belongs to the collecting hero; gold is shared. Items are recorded but not usable until inventory/equipment systems arrive. No new save system in this release. Existing movement and combat code retained.


## v0.4.1 — Refinements
- Chest front faces interacting hero on all four sides; orientation persists.
- Upper walls use depth-writing alpha-hash cutaway instead of transparent sorting; tiny seam separates coincident faces.
- Status bar constrained outside navigation column; version in pause menu; singular movement grammar.
- No new gameplay mechanics. Mobile visual verification pending.


## v0.4.2
Activity notifications show for four seconds after cinematics, fade for one second, then collapse. Prototype trap searches and movement-triggered nonfatal traps; secret cache search and collection. Actual secret passages, disarming and lethal trap handling deferred.


## v0.4.2.1 — Deployment hotfix
Version labels and JavaScript cache key aligned; .nojekyll added for static hosting. Gameplay unchanged. GitHub deployment failure cause not verified.


## v0.4.3
Full status panel auto-hides after four seconds plus one-second fade; manual Status toggle and compact board movement counter. Disabled footer actions hidden. Adjacent discovered traps can be disarmed as a primary action; Dwarf guaranteed, others provisional 67% success; failure triggers nonfatal damage. Moved first trap off occupied chest tile. Physical secret passages deferred. Mobile testing pending.

## v0.4.4
Contextual board inspection for traps, chests, enemies and doors; explicit action restrictions; diamond trap marker; concealed stone connection between existing rooms, revealed by secret search and opened with camera transition and rising stone animation. Trap trigger/disarm cinematics deferred. Static syntax checks only; mobile testing pending.

### v0.4.5 prototype decisions
Hidden cache collection separate from search. Initial limited spell casts, fixed damage and healing; full spell schools, frost status, balancing and articulated effects deferred.


## v0.4.6
Starter healing and strength potion per hero for testing; one potion per turn, free action. Once-per-quest class abilities, temporary attack/defence bonuses, Frost skips next visible enemy turn. Camera and walking unchanged. Poison/burn deferred. Browser testing pending.

## Campaign expansion and equipment foundation
Campaigns will eventually use validated data-only manifests, maps, quests and assets, catalogue discovery and optional import; standalone or continuation saves. Original campaign remains the focus. v0.5.0 introduces a data-only in-code item catalogue, one weapon slot, class restrictions and adjacent backpack transfers before movement/action. Range, armour, fallen equipment recovery and external campaign loading deferred.

## Updated campaign scope
One continuous 12-quest story with escalating complexity and epic finale; future expansions 8–15 quests. Design master map after quest designs. Keep test features in starting room where possible. v0.5.1 adds equipment slots and provisional defence bonuses; test items start in backpacks.


## v0.5.2 — Guild prototype
Pre-quest merchant interface, shared 600 test gold, purchases, backpack sales at half price, healer service logic. No return from dungeon, persistence, or 3D guild yet. Original campaign 12 quests; future expansion packs 8–15.

### Persistence v0.5.3
Original campaign uses a versioned localStorage snapshot; pre-quest state is retained separately for restart. Stable saves exclude active animations. Future campaign IDs and migration remain to be implemented.

## Campaign revision v0.5.4
Original continuous 12 quests; expansions 8–15. Final master layout follows quest design. JSON board supports irregular tile layouts; current prototype uses rectangular room metadata. Campaign selection, import and objective enforcement remain future work.

## v0.6.0 — The First Trial
Development quest: defeat all three existing enemies and open first chest; explicit completion grants 100 gold, retains gear, restores surviving heroes, resets dungeon and saves completion count. Defeat offers restart. Existing campaign JSON and layout unchanged; objectives currently hardcoded. One repeatable test quest, not final campaign.

### Interaction refinement v0.6.0.1
Chest access is class-independent and does not require clearing enemies; consumes primary action. Doors animate from board or first person without movement cost. Visible enemy turns centre and follow the enemy. Only new discoveries and actual traps interrupt planned walking.


## v0.6.0.2 — Escape
Concealed prototype trapdoor at (2,5), discovered by secret search; saved and reset with quest. Primary objectives, no discovered living enemies, and a surviving hero on exit required. All survivors escape via prototype third-person animation; rewards committed afterward. Existing test objective still requires all three enemies. Future quest exits may be data-defined.

## v0.6.1
Essential locked routes require accessible keys or alternate routes; magical seals must have a survivor-compatible solution. Quest items are shared and reset on quest restart. Search is independent of nearby object actions.


## v0.6.1.1 — Search visibility hotfix
Dedicated persistent header Search room control in both views. Blocked searches explain the reason in the dialog; no movement prerequisite. Existing action and room-threat restrictions retained.

## v0.6.2
Explore consolidates room searches, adjacent trap disarming and furniture. Dwarf 100%, Wizard 75%; other heroes cannot disarm. Prototype furniture and manually operated pressure plate unlock a nonessential passage. Furniture use and trap outcomes persist. Full furniture cinematics and automatic pressure plate triggers deferred.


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
v0.6.3.1 uses shared procedural material maps; future photo maps can replace them. Permanent pressure plates activate on entry without action cost.


## v0.6.3.2 — Trap rules (supersedes earlier avoidance rules)
Known active traps: warn before route; cancel preserves route and action. Dwarf 100%, Wizard 75% disarm with unused primary action; no additional movement cost, remaining route may continue in first person. Further active traps, non-specialists, used action or concealed traps trigger on entry, lose 1 HP and end turn. Successful disarm is permanent and saved. Manual disarm uses the same procedural 5-second camera and light sequence; manual failure damages from adjacent square. Movement failure enters trap square (existing ally collision safeguard applies). No safe-crossing probability remains. Existing visual materials retained. Implemented in source; device testing pending.


## v0.6.3.3 — exploration refinement
Implemented, device testing pending: Walk & Open Door at a planned adjacent destination (choose door if multiple), no movement/action cost, continuous first-person turn/open/reveal before board return; interrupted routes do not open doors. Manual successful disarm preserves remaining movement; failed disarm ends turn. Movement/combat dice and disarm checks recorded in status/history. Escape confirmation once per attempt, continue exploring or reopen via Objectives/Escape dungeon when eligible. Active saved quest main menu retains Continue, New Game (confirmation), and read-only Guild Hall; no purchases/healing while quest saved. Existing save key retained. Furniture remains the existing one-use adjacent primary-action prototype, pressure plates automatic; advanced furniture animations and content deferred.

## v0.6.3.4 — integrity decisions
Discovered enemies remain active after hero death, pursue nearest reachable living hero via explored passable squares, cannot cross closed doors. Tactical board shows discovered enemies in explored squares; first-person occlusion retained. Permanent pressure plate activation reconciled on restore and stable update, no action cost. Walk & Interact uses final adjacent square, chest faces that square before descent; furniture uses existing primary-action rewards with procedural glance, no extra board transition. Secret caches require deliberate collection. Health capped at maxHP; future rare permanent/temporary upgrades planned, not implemented. Advanced AI patrols, articulated object motions, weapon ranges and RNG rollback protection remain planned.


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
Shared weapon model thumbnails and separate 3D inspection, comparison and explicit purchase confirmation. Department colour treatments provisional; detailed environments deferred.


## v0.7.3.1 — Weapon inspection controls
Weapon inspection only: horizontal drag rotates, vertical drag pans, pinch zooms (0.75–2.8×); two-finger vertical movement also pans. Manual interaction stops auto-rotation until Reset view or reopening. Reset restores initial framing, rotation and zoom. No gameplay cost or save changes. Narration unchanged. Implemented; device testing pending.


## v0.7.3.2 — Player ownership
Hero panels display the saved player name separately from class; selecting a living eligible hero displays a nonblocking 2.2-second turn announcement after camera transition. Duplicate names are allowed; blank names fall back to class. No save schema or turn rules changed. Live device verification pending.


## v0.7.3.3
Player assignments editable in pause and Guild, blank uses class, duplicates allowed, cancel leaves unchanged, save failure rolls back; existing active save and restart snapshot ownership updated. Enemy defence prompt identifies owner. Barbarian melee first-person shoulder/elbow/wrist prototype with three gesture variants; ranged and other heroes unchanged. Full body, defence, injury and death articulation deferred. Syntax checked; device testing pending.


## v0.7.4 — Barbarian visibility and arena
Shared camera-space procedural arm rig with larger keyframed movements; isolated main-menu arena. Full body, idle exploration rig and imported models deferred.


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
Normal imported combat uses the active hero head-relative first-person camera; all-skull criticals and lethal strikes use external cinematic view. Horizontal hip drift is compensated for surviving actors; tactical coordinates unchanged.


## v0.7.6.0 — Character validation milestone
Separate character lab with private ZIP import, IndexedDB readback, provisional material mapping, native Goblin clip playback and 0.2-second crossfades. Warrior retargeting, geometry reduction, persistent dungeon actors, root correction and equipment attachment pending. No campaign or narration changes. Test both packs, textures, rotation, Goblin idle/attack/hit/death, restore after restart, and existing quest combat regression. Browser visual testing pending.


## v0.7.6.1 — Experimental character lab
Right-hand melee, left-hand shield convention approved; mirroring and grip calibration pending. Experimental Warrior rotation retargeting from local Mixamo library, Goblin clip selector, idle recovery, duel preview and pinch zoom. Test both saved packs, idle/attack/hit/death, three additional Goblin attacks, duel timing, grip and clipping, reload, campaign regression. No dungeon or narration changes. Visual approval pending.


## v0.7.6.2 — Calibration checkpoint
Pack identity inferred from model presence and distinctive archive paths; wrong saved slots rejected, correct reimport repairs slot. Warrior starts in reference pose; upper-body-only default excludes pelvis and legs, optional full-body pelvis-locked mode. Weapons hidden pending grip calibration; duel disabled pending approval. Goblin native clips unchanged. No gameplay or narration changes. Syntax/archive validation only; visual calibration unverified. Test wrong-slot import, restore both, Warrior reference pose then idle upper-body and full-body separately, Goblin idle/attack/death, existing campaign.


## v0.7.6.3
Use native Mixamo-exported Warrior as experimental reference; no campaign integration.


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
Shield lateral nudges use model-local X converted to world direction then holder-parent local displacement at current pose. Existing grip storage retained.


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
Combat testing defaults to compact controls. Animation mixer targets inner FBX, while cinematic world movement targets outer carrier. Existing grip settings and presets retained.


## v0.7.7.10 — Recovery continuity
Goblin Mixamo horizontal hip translation normalized to common bind position across imported clips and embedded idle; carrier retains strike endpoint through recovery idle. Recovery minimum 0.65s for nonzero travel; status reports distance and duration. Screenshot provisional presets: overhead impact 4.3m/32%, block 4.7m/30%, death 3.5m/21% travel 1.8m; overhead 2 impact 4m/45% travel 1.5m. Existing grip values unchanged. Visual approval pending; test both recovery directions, slow motion, repeat and death camera. Narration unchanged.


## v0.7.7.11 — Goblin recovery continuity
User observed retreat → idle → attack → backward snap → forward walk. Lab now compensates clip-local horizontal pelvis displacement against the carrier, samples mixer before sequence transition, and ensures commanded attack travel reaches slightly past home (subject to minimum defender clearance). Effective travel is shown in the input. Existing grip and reaction presets retained. Pending device visual verification; no dungeon integration or approval. Test overhead impact/block, replay, short attacks, quarter speed and death camera; verify no snap and backward recovery.


## v0.7.7.12 — Contact travel calibration
User confirmed overhead recovery no longer snaps in v0.7.7.11; other attacks not yet approved. Default starting gap 1.3m. Total travel now explicit, not silently increased. Contact travel percentage splits total displacement at reaction delay; remaining travel occurs during follow-through. Default 90% provisional. Saved profiles include contactTravel. Existing pelvis anchor, recovery, equipment and reaction presets retained. Landing clearance minimum 0.35m. Test overhead at 4.3m, 32% delay, 3.35m total, 90% contact; compare 80/95%, verify contact, crouch, backward recovery and export. No new narration or dungeon integration. Visual testing pending.


## v0.7.7.13 — Goblin calibrated presets
All twelve user-tested screenshot profiles from v0.7.7.12 are built in; selecting attack/reaction restores exact visible values, starting separation 1.3m. Latest supplied screenshot wins. Hidden backward speed retained from previous matching preset (impact speed for previously missing reactions); idle pause .35s retained. These hidden values are not screenshot-verified. No changes to dungeon combat or narration.

| Attack | Reaction | Launch m | Delay % | Travel m | At contact % | Back speed m/s |
|---|---|---:|---:|---:|---:|---:|
| goblin-overhead-sword-strike | block | 4.7 | 30 | 3.75 | 85 | 1 |
| goblin-overhead-sword-strike | hit | 4.3 | 32 | 3.35 | 82 | 0.9 |
| goblin-overhead-sword-strike | death | 3.5 | 45 | 2.9 | 93 | 0.8 |
| goblin-overhead-sword-strike-2 | block | 4.4 | 39 | 3.6 | 69 | 1 |
| goblin-overhead-sword-strike-2 | hit | 4 | 45 | 3.05 | 90 | 1 |
| goblin-overhead-sword-strike-2 | death | 3.6 | 45 | 2.8 | 93 | 1 |
| goblin-horizontal-sword-slash | block | 3.4 | 21 | 1.9 | 97 | 0.8 |
| goblin-horizontal-sword-slash | hit | 3 | 30 | 2.05 | 90 | 1 |
| goblin-horizontal-sword-slash | death | 3 | 30 | 2.05 | 90 | 1 |
| goblin-rising-sword-strike | block | 2.6 | 30 | 1.45 | 90 | 1 |
| goblin-rising-sword-strike | hit | 2.4 | 30 | 1.45 | 78 | 1 |
| goblin-rising-sword-strike | death | 2.4 | 30 | 1.45 | 90 | 1 |


## v0.7.7.14 — Goblin final amendment / Warrior calibration
User-approved screenshot: horizontal sword slash versus Warrior block: starting gap 1.3m, launch 2.8m, delay 13%, travel 1.4m, contact travel 90%. Retain prior backward speed 0.8m/s and pause 0.35s; other 11 presets unchanged. Next test existing Warrior individual exchanges (block, impact, death), not yet calibrated. No dungeon or narration changes. Verify preset on device and test reverse exchanges.


### v0.7.7.15 — Warrior calibration
Dedicated Warrior attack/reaction panel, provisional 1.3m separation, 30% delay, .25m travel, 90% at contact. Goblin profiles retained including amended horizontal block. Warrior recovery is interpolated pending walking clips; Goblin eye-level experimental. Test all three reactions, camera, return and Goblin regression on iPhone; not yet approved.


## v0.7.7.16 — Warrior batch calibration
Existing Goblin profiles unchanged. User-approved Warrior cross-body attack: separation 1.3m, travel 0.20m, 100% at contact; block delay 30%, impact/death 40%. Expanded private pack contains 22 animation files. New sword/shield attacks use reference-based estimates, not geometry-based automatic calibration. Approve & Next saves completed exchange and starts next. Backward in-place recovery used when available. Two-handed attacks excluded from shield batch. Dodge and alternate deaths retained for later integration. Runtime playback not verified; test load, approved presets, recovery, batch progression, export and Goblin regression on device. No narration changes.
