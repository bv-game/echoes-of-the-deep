# Echoes of the Deep · 0.8.0.2r.63.23
Development checkpoint – Quest 4 campaign host and consolidated menu. 23 December 2026.

## Status
This is NOT the finished campaign or a public release. Preserve the working GitHub deployment and existing saves. The archive is an overlay against the existing Echoes repository with prior Quest 1–3 game assets and approved audio already installed. It bundles the full updated Guild Hall document (no delta needed), campaign menu/finale, Q1–3 pages from 63.21, Q4 page and new runtime, approved vault models and textures supplied by existing shared directories, Q4 music, source modules, tests, and living documentation. It does not contain all earlier repository assets (heroes, textures, SFX/voice files, models, etc.). No reset necessary.

## Verify locally
From archive root:
- node DEVELOPMENT/test-campaign-saves.cjs
- node DEVELOPMENT/test-q4-flow.cjs
- node integration-0.8.0.2r/quest4-lab/test-vault-quest-runtime.mjs
- node integration-0.8.0.2r/quest4-lab/test-q4-host.mjs

The host test uses actual Three.js CPU geometry and the production HTML module, mocking DOM, WebGL, audio and actor rendering. It is not an end-to-end device test. The separate rig test ran actual Sentinel GLB skin and three approved FBX clips in the development workspace; all three retargeted 22 animation tracks with finite values. Visual correctness remains unverified.

## Next consolidated work
1. Validate Q4 in a real browser and finish its outstanding item/hero effects and asset/voice audits; no public install yet.
2. Extract configurable shared quest host from Q4 without replacing the previously approved Q1–3 pages. Implement authored Q5–8 maps with distinct routes, themed furnishings, mandatory objectives, boss phases and reward/gear tiers. Preserve mandatory objectives under party attrition. Add the Q4 HP milestone and Truthseeker at the appropriate point.
3. Implement Q9–12 (five anchors, relics, specific bosses, full campaign finale, return to menu), then complete cross-quest regression and a genuine device playthrough.
4. Finish the comprehensive reference rulebook and polished official player manual only against verified implemented behaviour.

See DOCUMENTATION for the current rules, player manual and original campaign bible.
