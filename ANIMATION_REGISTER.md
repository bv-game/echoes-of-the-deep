# Animation register — v0.6.3
Implemented prototype: three camera/weapon attack patterns (overhead, sweep, thrust), class-dependent duration, wind-up, strike, reaction, recovery; critical duration multiplier; no immediate repeat per hero. Simple procedural weapon, not articulated hands.
Targets: six standard attacks per hero; at least three variants for defence, spells, misses, injury and deaths; four fatal finishes per hero. Match weapon, space, target and dice outcome. Define trigger, purpose, pose, weight transfer, impact, recovery, camera, duration and audio cues for each.
Pending: mechanical dwarf and magical wizard disarm 5–8 seconds; trap-specific activation and safe-crossing choreography; persistent fallen models; articulated rigs; enemy, exploration, escape and guild variants. No paid assets used.


## v0.6.3.1 — implemented, device testing pending
Plate activation: depress plate, glance down 650ms, persistent notice, recover 450ms. Implemented procedural camera only; mechanical audio and articulated feet planned.


## v0.6.3.2 — Trap rules (supersedes earlier avoidance rules)
Known active traps: warn before route; cancel preserves route and action. Dwarf 100%, Wizard 75% disarm with unused primary action; no additional movement cost, remaining route may continue in first person. Further active traps, non-specialists, used action or concealed traps trigger on entry, lose 1 HP and end turn. Successful disarm is permanent and saved. Manual disarm uses the same procedural 5-second camera and light sequence; manual failure damages from adjacent square. Movement failure enters trap square (existing ally collision safeguard applies). No safe-crossing probability remains. Existing visual materials retained. Implemented in source; device testing pending.


## v0.6.3.3 — exploration refinement
Implemented, device testing pending: Walk & Open Door at a planned adjacent destination (choose door if multiple), no movement/action cost, continuous first-person turn/open/reveal before board return; interrupted routes do not open doors. Manual successful disarm preserves remaining movement; failed disarm ends turn. Movement/combat dice and disarm checks recorded in status/history. Escape confirmation once per attempt, continue exploring or reopen via Objectives/Escape dungeon when eligible. Active saved quest main menu retains Continue, New Game (confirmation), and read-only Guild Hall; no purchases/healing while quest saved. Existing save key retained. Furniture remains the existing one-use adjacent primary-action prototype, pressure plates automatic; advanced furniture animations and content deferred.

## v0.6.3.4
Walk & Open Chest: preorient to final adjacent tile, continuous walk, short facing transition, existing downward glance/lid/glow/reward, return board once. Walk & Interact furniture: short turn (~700ms), procedural inspection glance (~1s), existing persistent discovery dialog, return board. No articulated hand/object-specific motions yet. Pressure plate existing glance/notice retained; restored activation reconciles silently except new activation log. Enemy pursuit uses existing tracked movement and defence cinematics. Implemented in source; visual device testing pending.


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
Inspection auto rotates slowly; drag overrides rotation, pinch zooms. Shared procedural weapon geometry. No new combat animation.


## v0.7.3.1 — Weapon inspection controls
Weapon inspection only: horizontal drag rotates, vertical drag pans, pinch zooms (0.75–2.8×); two-finger vertical movement also pans. Manual interaction stops auto-rotation until Reset view or reopening. Reset restores initial framing, rotation and zoom. No gameplay cost or save changes. Narration unchanged. Implemented; device testing pending.


## v0.7.3.2 — Player ownership
Hero panels display the saved player name separately from class; selecting a living eligible hero displays a nonblocking 2.2-second turn announcement after camera transition. Duplicate names are allowed; blank names fall back to class. No save schema or turn rules changed. Live device verification pending.


## v0.7.3.3
Player assignments editable in pause and Guild, blank uses class, duplicates allowed, cancel leaves unchanged, save failure rolls back; existing active save and restart snapshot ownership updated. Enemy defence prompt identifies owner. Barbarian melee first-person shoulder/elbow/wrist prototype with three gesture variants; ranged and other heroes unchanged. Full body, defence, injury and death articulation deferred. Syntax checked; device testing pending.


## v0.7.4 — Barbarian visibility and arena
Implemented prototype: overhead, cross-body, rising; five eased key poses; 3.4s standard / 4.4s critical; shared quest and arena rig. Block/miss target reactions; full-body, defensive and injury animations pending. Device test pending.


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
Imported quest playback compensates horizontal hip translation for surviving actors. Fatal defender motion is not anchored. Successful imported death skips the legacy animated fall; static legacy corpse remains after playback. Head-relative FP is provisional; mesh clipping and seamless idle transitions not yet verified.


## v0.7.6.0 — Character validation milestone
Separate character lab with private ZIP import, IndexedDB readback, provisional material mapping, native Goblin clip playback and 0.2-second crossfades. Warrior retargeting, geometry reduction, persistent dungeon actors, root correction and equipment attachment pending. No campaign or narration changes. Test both packs, textures, rotation, Goblin idle/attack/hit/death, restore after restart, and existing quest combat regression. Browser visual testing pending.


## v0.7.6.1 — Experimental character lab
Right-hand melee, left-hand shield convention approved; mirroring and grip calibration pending. Experimental Warrior rotation retargeting from local Mixamo library, Goblin clip selector, idle recovery, duel preview and pinch zoom. Test both saved packs, idle/attack/hit/death, three additional Goblin attacks, duel timing, grip and clipping, reload, campaign regression. No dungeon or narration changes. Visual approval pending.


## v0.7.6.2 — Calibration checkpoint
Pack identity inferred from model presence and distinctive archive paths; wrong saved slots rejected, correct reimport repairs slot. Warrior starts in reference pose; upper-body-only default excludes pelvis and legs, optional full-body pelvis-locked mode. Weapons hidden pending grip calibration; duel disabled pending approval. Goblin native clips unchanged. No gameplay or narration changes. Syntax/archive validation only; visual calibration unverified. Test wrong-slot import, restore both, Warrior reference pose then idle upper-body and full-body separately, Goblin idle/attack/death, existing campaign.


## v0.7.6.3
Warrior Sword And Shield Idle native export: implemented playback, not visually validated. Existing retargeting disabled; Goblin unchanged. Weapon attachment and contact pending.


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
No clip changes. Lateral shield adjustment is a static hand-local offset computed at current pose, not dynamic collision correction.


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
Goblin recovery uses looping in-place forward/backward clip according to landing position; world carrier isolates translation from mixer. Visual approval pending.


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
