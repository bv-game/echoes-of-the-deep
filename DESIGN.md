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
