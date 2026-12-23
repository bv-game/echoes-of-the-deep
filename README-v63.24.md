# Echoes of the Deep — 0.8.0.2r.63.24
Consolidated Quest 5–8 integration checkpoint, extending v63.23. Keep earlier separately versioned backups. This is an overlay for the existing GitHub game asset tree, not standalone full asset delivery. Preserve existing assets and existing campaign saves. Overlay integration-0.8.0.2r and merchant-lab-v3 at their existing locations. DEVELOPMENT and DOCUMENTATION are reference material, not required by the browser.

Continue with the existing main menu/Guild Hall; Quest 5 becomes available after completing Quest 4. Quest 9 is not yet enabled. Refer to the living rulebook and manual for current limitations.

Validation: automated Node tests exercise the chapter host startup (mocked DOM/GPU/GLTF/animation), frame, enemy roster, save restore, quest routes/locks/secret panels/treasures/exit and idempotent rewards (enemies assumed defeated for route tests), Guild entry and save envelope, and HTML entry guards. Full WebGL, audio playback, live combat, touch layout, new boss rigs and campaign balancing have not been physically playtested. No production claim.

Tests:
- node DEVELOPMENT/test-depths-flow.cjs
- node integration-0.8.0.2r/campaign-depths/test-depths-routes.mjs
- node integration-0.8.0.2r/campaign-depths/test-depths-host.mjs 5 (repeat 6,7,8)

Generator scripts are historical reproducibility aids requiring previous checkpoint inputs; final patched sources are authoritative.
