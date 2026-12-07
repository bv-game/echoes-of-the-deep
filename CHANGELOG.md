# v0.1.1 — Tactical Movement
Custom adjacent-square routes, quick shortest-route preview, undo/clear, explicit walk confirmation, animated turns, remaining movement retained after a route, end movement and placeholder primary action. Action after movement forfeits remaining points; action before movement permits movement. One hero only; no combat, enemies, traps or discovery interruptions yet. Closed doors block routes. Three.js CDN dependency unchanged. Syntax checked; device testing pending. No save schema or external art assets yet.

## v0.1.2
Landscape board layout: separate side controls and bottom status; board camera fits available viewport, brighter board, corrected pointer coordinates. Device testing pending.

## v0.1.3
- Fixed 40×30 master grid with 30 chambers; initial six-room sector rendered and accessible.
- Board zoom and centre controls; adjacent closed doors can be opened from board.
- Confirmed board routes return to board with unused movement retained.
- Syntax checked; browser/device testing pending. Four heroes and combat not implemented.

## v0.1.4
- Slower walking (750 ms per square) and turns (320 ms).
- Visible build identifier and cache-busted module URL.
- Hero-centred tactical camera on entry and after route; brighter board and dedicated control column.
- Device verification pending.

## v0.1.5
- Continuous straight-run movement, eased starts/stops, eased corner turns, subtle gait bob/sway/roll, animated board transitions and faded HUD. 1150 ms per square. Device testing pending.

## v0.1.6
Slower cinematic route movement: 1.9s per tile plus run easing, 2.1/2.2s transitions, longer turns, anticipation and settling, rhythmic sway. Syntax checked; device testing pending.

## v0.1.7
Expanded fixed 80x60 grid (40 rooms), six-room test sector, blocking props and prototype tile sight/discovery. Cinematic timing retained. Syntax checked; browser testing pending.

## v0.2.0
Four provisional procedural hero miniatures, distinct camera heights and gait profiles, optional player names, freely selected once-per-round turns, independent positions and stats, allied pass-through but no shared destination. No enemy phase yet. Syntax checked; mobile testing pending.


## v0.2.1 — Board navigation
Drag to pan, pinch to zoom, tap to plan; route edge tracking and portrait full-width board. Preserve route during navigation. Device testing pending.


## v0.2.2 — Ally passing
Allies temporarily sidestep and turn as the moving camera curves past; logical squares and movement costs remain unchanged. Shoulder contact and skeletal stepping deferred until rigged models. Undo and clear remain available on occupied route endpoints.

## v0.2.3
Hero-specific tactical rings, active double-ring pulse, matching buttons; remove name-entry DOM after start and refresh layout on viewport/orientation changes. Mobile verification pending.


## v0.2.4 — Dungeon atmosphere
Reveal floor from visual cell during walking; sparse wall fixtures, corner fires and suspended lights with procedural flame flicker; taller walls in first person, shortened in board view; lower ambient light. No actual ceiling mesh yet. Mobile visual testing pending.


## v0.2.5 — Direction-aware ally passing
Choose passing side from upcoming 90-degree turn or adjacent clearance for straight movement. Preserve camera offset and ally sidestep across the turn, then ease both back during departure. Tactical squares and movement cost unchanged. Shoulder contact requires articulated models; not implemented. Syntax checked; device clearance and visual transitions pending.


## v0.2.6 — Unified dungeon palette
- Shared warm ambient palette, reduced board ambient intensity, stone-grey wall top material.
- Frame-time smoothing of wall height, fog and ambient intensity between perspectives. Existing visibility and movement rules retained.
- Gameplay buttons use touch-action: manipulation to suppress browser double-tap zoom; board retains custom pinch and drag.
- Mobile visual and gesture testing pending.

## v0.2.7
Responsive party HUD, compact status, menu with three-stage restart and cancellable three-second hold, fixed-height wall cutaway. Prototype restart reloads page; campaign persistence not implemented. Device testing pending.

## v0.2.8
- Compact HUD and narrower board controls. Manual view switching now animates camera and viewport in both directions; walking transitions interpolate viewport bounds. HUD hidden until transition ends. Device testing pending.


## v0.2.9 — Stable rendering transitions
Keep one full-screen WebGL drawing buffer; interpolate the GPU viewport and camera projection without reallocating the canvas on animation frames. Map touch coordinates to the logical board viewport. Preserve existing movement timings, compact HUD and visibility. Syntax/archive checked; mobile rendering unverified.


## v0.2.10 experimental
Full viewport rendering in both views, compact floating translucent controls and peripheral vignette. Standalone home-screen manifest and provisional icons; no service worker/offline caching. Existing mechanics retained. Device testing pending; revert to v0.2.9 if needed.
