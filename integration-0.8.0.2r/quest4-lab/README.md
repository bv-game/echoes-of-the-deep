# Echoes of the Deep — Quest 4 asymmetric furnished lab r63.16

**Isolated environment test, not campaign gameplay.** Install over r63.15 at the repository root. Replace the files in this ZIP at integration-0.8.0.2r/quest4-lab/, but KEEP the existing assets/, music/, three/ and asset-manifests/ folders. No need to re-upload models. Launch the same lab link, optionally with ?v=63.16 to bypass cache. No campaign saves are read or changed.

## Changes
- 825 total mapped cells (previously 773), 15 chambers, 18 connections. Main ceremonial spaces remain grand; irregular perimeter alcoves and stepped walls elsewhere. Every connection offset or bent where appropriate; 18 ordered passage paths and explicit straight gate locations. No accidental door bypasses. All furniture and discovery placement authored, not randomized on every load.
- 74 fixture/clearance squares. Archives use shelves and reading tables, armoury uses an asymmetrical armour display, smaller corners hold treasures and keys. The larger fireplace maintains adjacent clearance tiles; ceremonial pillars and arch ribs are retained.
- Secret door is flush masonry without visible metal fittings; reveals by lowering into the floor in this lab, preserving neighbouring furniture. Interaction is the lab's existing adjacent Search wall prompt, not a final in-campaign search mechanic.
- Full map remains available for debugging; Explore map toggle hides unseen rooms/passages, undiscovered features and untriggered secret gates. Board routes in this mode are restricted to discovered tiles. First-person movement reveals new areas.
- Previous duplicate arch decoration call during board redraw removed (prevents repeated geometry accumulation). Classic bundle, fallback board and loading diagnostics preserved.

## Validation
Node route tests verify 825 cells, reachable all 736 unblocked cells after unlocks, 18 features, 15 rooms, all locked gates, both secret branches, no unintended adjacency, valid straight gate axes, and full monotonic progression with legal gate openings. Bundle syntax and VM fallback board start, movement and map mode switch passed. Actual WebGL rendering, secret animation appearance and iPhone performance remain to be checked on device. Combat, real rewards, shops, campaign transfer and save handling remain outside this isolated lab. 
