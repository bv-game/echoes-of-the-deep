# Echoes of the Deep — Quest 4 environment and route lab (r63.13)

**Isolated test only.** This is not the campaign build and does not read or write campaign progress. It does not replace the approved Quest 1–3 files.

## Install and test
Extract this ZIP at the existing repository root, preserving the `integration-0.8.0.2r/quest4-lab/` directory. Commit that new directory only. Open `https://bv-game.github.io/integration-0.8.0.2r/quest4-lab/` if the repository is hosted at the account's root; if a project path is used, append the same directory to the normal game URL. The page needs an HTTP(S) server to load its bundled ES modules and model. No additional external libraries are required.

Use the forward/back arrows and turn buttons, or switch to Board view and tap a tile to follow a route. Interact from the side of a closed gate or feature. Gold gates are locked doors; purple gates are hidden passages. The board is an unrestricted test map, not the final fog of war. Music is opt-in and previews the existing Q4 ambient, boss and victory tracks.

## Test objectives
- Bronze Archive Key must be obtainable in the Hall of Broken Scripts.
- All three routes into the archive need that key.
- Recover the Grimoire of Thaddeus; collect the silver and obsidian keys.
- Deactivate three Arcane Seals. Either route into the Eastern Sanctum must require the silver key.
- The approach to the Sentinel needs the obsidian key and grimoire.
- Test boss defeat is a manual marker, not functional combat. It is only enabled by the complete objectives.
- The exit gate requires the defeated marker, and the escape interaction checks the required objectives again.
- Explore both secret branches, the optional dead end and treasure placements.

## Scope and assets
505 mapped tiles; 15 chambers; 18 connections; four independent loops. Chamfered grand hall, high-vaulted Sentinel room, library, observatory, armoury, trapped cache, secret study and optional merchant alcove. Furniture and stone surfacing are preliminary procedural geometry for layout testing, not the final game furnishings. The existing rigged Arcane Sentinel candidate model (idle, walk, run) appears at the boss position; no attack, defence, or death retargeting has been approved. The lab includes the existing Q4 soundtrack and does not alter the existing guild or quest files.

## Integration still required
Transfer the data-driven map and objective state into the approved gameplay engine; existing turn order, dice, combat, inventory, narration, actual 3D loot, merchant transactions, secret-wall animation, lighting, fog-of-war, party escape animation, reward of 400 gold, quest completion stats, save/load and progression from/to Raven’s Hollow. Seal interaction can be performed by any hero, per campaign bible; +1 Sentinel defence while any seal remains. Retest on iPhone landscape and verify GPU performance, grips and animation grounding before approving gameplay. No additional voice lines or new quest assets are assumed approved.

## Automated checks
`node test-routes.mjs` — passed: map count, key ordering and anti-bypass, all seals, boss and exit dependencies, and accessibility of every feature and room with furnishings reserved. `node --check lab.mjs` — passed. Browser launch unavailable in execution environment (Chromium binary absent); rendering, actual animation playback and mobile layout are unverified.
