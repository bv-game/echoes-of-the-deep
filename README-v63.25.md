# Echoes of the Deep — 0.8.0.2r.63.25
Complete 12-quest campaign integration checkpoint. This is a cumulative source overlay onto the existing GitHub asset tree, not a standalone full game archive. Keep V63.24 and existing live files as separate backups. Merge the contents of integration-0.8.0.2r, merchant-lab-v3 and Echoes_Voice_Library_V1 into their existing root folders, preserving all other assets, including narrator-lab-v8. Do not delete the earlier quest assets. DEVELOPMENT and DOCUMENTATION are optional on GitHub. The included music and late story voice assets are reused from earlier approved project files.

Continue from the same URL or Guild Hall; do not reset your save. If caching shows an earlier version, reload the page with ?v=63.25. Quest 12 cannot start with an incomplete fragment ledger. The final completion summary leads to the voiced Malachar epilogue and menu. A replay option remains after completion. 

Validation:
- node DEVELOPMENT/test-depths-flow.cjs
- node integration-0.8.0.2r/campaign-depths/test-depths-routes.mjs
- node integration-0.8.0.2r/campaign-depths/test-depths-host.mjs 9 (repeat 5–12)
The host test mocks GPU, actors, audio and DOM; route test assumes enemy clearance. Real WebGL/mobile performance, live combat, art and all chapter transitions require physical-device testing. Unique boss meshes Firstborn and Aldric were not included because the workspace asset audit lacks licence confirmation; approved fallback rigs are used. Advanced hero abilities, Soulcall, special gear effects and visual polish remain outstanding. This is not a production-ready release. Historical generator scripts require original inputs; final files are authoritative.
